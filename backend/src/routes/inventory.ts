import { Router, Request, Response } from 'express';
import { Item } from '../models/Item';
import { ReorderSuggestion, ReorderPlanResponse } from '../types';
import { generateAIInsight } from '../services/geminiService';

const router = Router();

function getBaseUrl(req: Request): string {
    return process.env.APP_BASE_URL || `${req.protocol}://${req.get('host')}`;
}

function withImageUrl<T extends { image?: string }>(item: T, baseUrl: string) {
    return {
        ...item,
        imageUrl: item.image
            ? `${baseUrl}/images/inventory/${item.image}.png`
            : null,
    };
}

router.post('/', async (req: Request, res: Response): Promise<void> => {
    try {
        console.log('\nPOST /api/inventory — body received:');
        console.log(JSON.stringify(req.body, null, 2));

        const item = new Item(req.body);
        const savedItem = await item.save();

        console.log('Item saved to DB:');
        console.log(JSON.stringify(savedItem.toObject(), null, 2));

        const baseUrl = getBaseUrl(req);
        res.status(201).json(withImageUrl(savedItem.toObject(), baseUrl));
    } catch (error) {
        console.error('Failed to create item:', error);
        res.status(500).json({ error: 'Failed to create item' });
    }
});

router.get('/', async (req: Request, res: Response): Promise<void> => {
    try {
        const items = await Item.find().sort({ name: 1 }).lean();
        const baseUrl = getBaseUrl(req);

        const itemsWithImages = items.map((item) => withImageUrl(item, baseUrl));

        console.log(`\nGET /api/inventory — returning ${items.length} items:`);
        itemsWithImages.forEach((item) => {
            console.log(`  → ${item.name} | ${item.status} | ${item.quantity} ${item.unit}`);
        });

        res.json({ items: itemsWithImages });
    } catch (error) {
        console.error('Failed to fetch items:', error);
        res.status(500).json({ error: 'Failed to fetch items' });
    }
});

router.get('/reorder-plan', async (req: Request, res: Response): Promise<void> => {
    try {
        console.log('\nGET /api/inventory/reorder-plan — generating plan...');

        const itemsNeedingReorder = await Item.find({
            status: { $in: ['low_stock', 'out_of_stock'] },
        })
            .sort({ status: 1, name: 1 })
            .lean();

        console.log(`  Found ${itemsNeedingReorder.length} items needing reorder`);

        if (itemsNeedingReorder.length === 0) {
            const response: ReorderPlanResponse = {
                suggestions: [],
                aiInsight: null,
                generatedAt: new Date().toISOString(),
                allWellStocked: true,
            };

            console.log('All items well stocked — no reorder needed');
            res.json(response);
            return;
        }

        const baseUrl = getBaseUrl(req);

        const suggestions: ReorderSuggestion[] = itemsNeedingReorder.map((item) => {
            const itemWithImage = withImageUrl(item, baseUrl);

            const daysOfStockLeft =
                item.avgDailyUsage > 0
                    ? Math.floor(item.quantity / item.avgDailyUsage)
                    : 0;

            const suggestedQuantity = Math.max(
                Math.ceil(item.avgDailyUsage * 8),
                item.threshold * 2,
            );

            const estimatedDaysAfterReorder =
                item.avgDailyUsage > 0
                    ? Math.floor(suggestedQuantity / item.avgDailyUsage)
                    : 0;

            const priority = item.status === 'out_of_stock' ? 'high' : 'medium';

            const reasons: string[] = [];
            if (item.status === 'out_of_stock') reasons.push('Currently out of stock');
            if (item.avgDailyUsage >= item.threshold * 0.3) reasons.push('High usage in recent days');
            reasons.push('Critical ingredient for popular menu items');

            console.log(`${item.name} → priority: ${priority}, suggest: ${suggestedQuantity} ${item.unit}`);

            return {
                item: itemWithImage as any,
                suggestedQuantity,
                priority,
                reasons,
                daysOfStockLeft,
                estimatedDaysAfterReorder,
            };
        });

        suggestions.sort((a, b) => {
            if (a.priority === 'high' && b.priority !== 'high') return -1;
            if (b.priority === 'high' && a.priority !== 'high') return 1;
            return 0;
        });

        const aiInsight = await generateAIInsight(suggestions);
        console.log(`AI Insight: ${aiInsight ?? 'none (no API key)'}`);

        const response: ReorderPlanResponse = {
            suggestions,
            aiInsight,
            generatedAt: new Date().toISOString(),
            allWellStocked: false,
        };

        console.log('Reorder plan generated successfully');
        res.json(response);
    } catch (error) {
        console.error('Failed to generate reorder plan:', error);
        res.status(500).json({ error: 'Failed to generate reorder plan' });
    }
});

router.patch('/:id/order', async (req: Request, res: Response): Promise<void> => {
    try {
        const { quantity } = req.body;

        if (!quantity || typeof quantity !== 'number' || quantity <= 0) {
            res.status(400).json({ error: 'Invalid quantity' });
            return;
        }

        const item = await Item.findById(req.params.id);

        if (!item) {
            res.status(404).json({ error: 'Item not found' });
            return;
        }

        item.quantity += quantity;

        if (item.quantity <= 0) {
            item.status = 'out_of_stock';
        } else if (item.quantity < item.threshold) {
            item.status = 'low_stock';
        } else {
            item.status = 'in_stock';
        }

        const updated = await item.save();

        console.log(
            `\nOrder added: ${item.name} +${quantity} → now ${item.quantity} ${item.unit} [${item.status}]`,
        );

        const baseUrl = getBaseUrl(req);
        res.json(withImageUrl(updated.toObject(), baseUrl));
    } catch (error) {
        console.error('Failed to update item:', error);
        res.status(500).json({ error: 'Failed to update item' });
    }
});

export default router;
