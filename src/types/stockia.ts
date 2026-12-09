export type OrderStatus = "En revisión" | "En proceso" | "Lista";

export type OrderCategory =
  | "Reparación"
  | "Diagnóstico"
  | "Mantenimiento"
  | "Pedido";

export type Product = {
  id: string;
  name: string;
  category: string;
  stock: number;
  unit: string;
  dailyUsage: number;
  leadTimeDays: number;
  cost: number;
};

export type Order = {
  id: string;
  description: string;
  category: OrderCategory;
  part: string;
  deliveryDays: number;
  status: OrderStatus;
  createdAt: string;
};

export type OrderSuggestion = Pick<
  Order,
  "category" | "part" | "deliveryDays"
>;

export type OrderSuggestionResult = {
  suggestion: OrderSuggestion;
  source: "gemini" | "local";
  fallbackReason?: string;
};

export type RestockItem = {
  product: Product;
  quantity: number;
  total: number;
};
