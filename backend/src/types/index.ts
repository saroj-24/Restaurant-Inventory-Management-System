export type StockStatus = 'in_stock' | 'low_stock' | 'out_of_stock';
export type Priority = 'high' | 'medium';

export interface IItemDocument {
    _id: string;
    name: string;
    quantity: number;
    unit: string;
    threshold: number;
    avgDailyUsage: number;
    image: string;
    description: string;
    category: string;
    status: StockStatus;
    createdAt: Date;
    updatedAt: Date;
}

export interface ReorderSuggestion {
    item: IItemDocument;
    suggestedQuantity: number;
    priority: Priority;
    reasons: string[];
    daysOfStockLeft: number;
    estimatedDaysAfterReorder: number;
}

export interface ReorderPlanResponse {
    suggestions: ReorderSuggestion[];
    aiInsight: string | null;
    generatedAt: string;
    allWellStocked: boolean;
}