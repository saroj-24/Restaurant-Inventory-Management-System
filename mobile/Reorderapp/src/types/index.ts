
export type StockStatus = 'in_stock' | 'low_stock' | 'out_of_stock';
export type Priority = 'high' | 'medium';

export interface InventoryItem {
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
  createdAt: string;
  updatedAt: string;
}

export interface ReorderSuggestion {
  item: InventoryItem;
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

export interface InventoryResponse {
  items: InventoryItem[];
}

export type RootStackParamList = {
  MainTabs: undefined;
  ItemDetails: {
    item: InventoryItem;
    suggestion?: ReorderSuggestion;
  };
};

export type BottomTabParamList = {
  Inventory: undefined;
  ReorderPlan: undefined;
};
