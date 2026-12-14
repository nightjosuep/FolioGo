import type { AISuggestion, OrderFormValues } from '@/schemas/orderSchema';

export type { AISuggestion, OrderFormValues } from '@/schemas/orderSchema';

export type OrderStatus = 'Pendiente' | 'En proceso' | 'Listo';
export type SuggestionSource = 'gemini' | 'local';

export interface Order extends OrderFormValues {
  id: string;
  date: string;
  status: OrderStatus;
}

export interface Product {
  id: string;
  name: string;
  stock: number;
  dailyConsumption: number;
  leadTimeDays: number;
  suggestedOrder: number;
}

export interface InventoryProjection extends Product {
  daysRemaining: number;
  reorderThresholdDays: number;
  isCritical: boolean;
  suggestedRestockQuantity: number;
}

export interface RestockDraftItem {
  productId: string;
  name: string;
  currentStock: number;
  quantity: number;
  stockAfterRestock: number;
  daysRemaining: number;
  leadTimeDays: number;
}

export interface OrderSuggestion extends AISuggestion {
  source: SuggestionSource;
  fallbackReason?: string;
}
