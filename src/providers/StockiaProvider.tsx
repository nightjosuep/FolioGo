import {
  createContext,
  useCallback,
  useMemo,
  useState,
  type PropsWithChildren,
} from 'react';

import { INITIAL_ORDERS, INITIAL_PRODUCTS } from '@/data/initialData';
import {
  applyRestockDraft,
  calculateInventoryProjections,
  createRestockDraft,
} from '@/services/inventoryService';
import { suggestOrder } from '@/services/geminiService';
import type {
  Order,
  OrderFormValues,
  OrderStatus,
  Product,
  RestockDraftItem,
} from '@/types/stockia';

export interface StockiaContextValue {
  businessName: string;
  orders: Order[];
  products: Product[];
  inventory: ReturnType<typeof calculateInventoryProjections>;
  restockDraft: RestockDraftItem[];
  restockApplied: boolean;
  setBusinessName: (name: string) => void;
  addOrder: (values: OrderFormValues) => void;
  advanceOrderStatus: (orderId: string) => void;
  applySuggestedRestock: () => void;
  requestOrderSuggestion: typeof suggestOrder;
}

export const StockiaContext = createContext<StockiaContextValue | null>(null);
const ORDER_STATUSES: OrderStatus[] = ['Pendiente', 'En proceso', 'Listo'];

export function StockiaProvider({ children }: PropsWithChildren) {
  const [businessName, setBusinessName] = useState('Mi taller');
  const [orders, setOrders] = useState(INITIAL_ORDERS);
  const [products, setProducts] = useState(INITIAL_PRODUCTS);
  const [restockApplied, setRestockApplied] = useState(false);

  const inventory = useMemo(
    () => calculateInventoryProjections(products),
    [products]
  );
  const restockDraft = useMemo(() => createRestockDraft(inventory), [inventory]);

  const addOrder = useCallback((values: OrderFormValues) => {
    const order: Order = {
      ...values,
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      date: new Date().toLocaleDateString('es-MX'),
      status: 'Pendiente',
    };
    setOrders((current) => [order, ...current]);
  }, []);

  const advanceOrderStatus = useCallback((orderId: string) => {
    setOrders((current) =>
      current.map((order) => {
        if (order.id !== orderId) return order;
        const statusIndex = ORDER_STATUSES.indexOf(order.status);
        return {
          ...order,
          status: ORDER_STATUSES[(statusIndex + 1) % ORDER_STATUSES.length],
        };
      })
    );
  }, []);

  const applySuggestedRestock = useCallback(() => {
    if (restockDraft.length === 0) return;
    setProducts((current) => applyRestockDraft(current, restockDraft));
    setRestockApplied(true);
  }, [restockDraft]);

  const requestOrderSuggestion = useCallback<typeof suggestOrder>(
    (description) => suggestOrder(description),
    []
  );

  const value = useMemo(
    () => ({
      businessName,
      orders,
      products,
      inventory,
      restockDraft,
      restockApplied,
      setBusinessName,
      addOrder,
      advanceOrderStatus,
      applySuggestedRestock,
      requestOrderSuggestion,
    }),
    [
      businessName,
      orders,
      products,
      inventory,
      restockDraft,
      restockApplied,
      addOrder,
      advanceOrderStatus,
      applySuggestedRestock,
      requestOrderSuggestion,
    ]
  );

  return <StockiaContext.Provider value={value}>{children}</StockiaContext.Provider>;
}
