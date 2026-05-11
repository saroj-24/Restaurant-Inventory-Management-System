import { GoogleGenerativeAI } from '@google/generative-ai';
import { ReorderSuggestion } from '../types';

export async function generateAIInsight(
    suggestions: ReorderSuggestion[]
): Promise<string | null> {
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey || apiKey === 'GEMINI_API_KEY') {
        console.log('[Gemini] No API key — skipping AI insight.');
        return null;
    }

    try {
        const genAI = new GoogleGenerativeAI(apiKey);
        const model = genAI.getGenerativeModel({
            model: 'gemini-2.5-flash',
        });

        const itemsSummary = suggestions
            .map(
                (s) =>
                    `${s.item.name}: ${s.item.quantity}${s.item.unit} remaining, ` +
                    `threshold: ${s.item.threshold}${s.item.unit}, ` +
                    `avg daily usage: ${s.item.avgDailyUsage}${s.item.unit}/day`
            )
            .join('\n');

        const prompt = `You are a restaurant inventory assistant. Based on the following low/out-of-stock items, provide ONE concise insight sentence (max 20 words) for the restaurant manager.

Items needing reorder:
${itemsSummary}

Respond with ONLY the insight sentence. No extra text.`;

        const result = await model.generateContent(prompt);
        const text = result.response.text().trim();

        if (text && text.length > 5 && text.length < 200) {
            return text;
        }
        return null;
    } catch (error) { console.error('[Gemini] Error:', error);
        return null;
    }
}