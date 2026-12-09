import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type PropsWithChildren,
} from "react";
import { initialOrders, initialProducts } from "../data/initialData";
import { getRestockDraft } from "../services/inventoryService";
import { suggestOrder } from "../services/geminiService";
import type {
  Order,
  OrderSuggestionResult,
  Product,
  RestockItem,
} from "../types/stockia";

type StockiaContextValue = {
  orders: Order[];
  products: Product[];
  suggest: (description: string) => Promise<OrderSuggestionResult>;
  createOrder: (description: string, suggestion: OrderSuggestionResult["suggestion"]) => void;
  advanceOrder: (id: string) => void;
  restockDraft: RestockItem[];
  approveRestock: () => void;
};

const StockiaContext = createContext<StockiaContextValue | null>(null);

export function StockiaProvider({ children }: PropsWithChildren) {
  const [orders, setOrders] = useState(initialOrders);
  const [products, setProducts] = useState(initialProducts);
  const suggest = suggestOrder;

  const createOrder = useCallback(
    (
      description: string,
      orderSuggestion: OrderSuggestionResult["suggestion"],
    ) => {
      setOrders((current) => {
        const latestNumber = current.reduce((latest, order) => {
          const number = Number(order.id.replace("ST-", ""));
          return Number.isFinite(number) ? Math.max(latest, number) : latest;
        }, 0);
        const newOrder: Order = {
          id: `ST-${latestNumber + 1}`,
          description: description.trim(),
          ...orderSuggestion,
          status: "En revisión",
          createdAt: "Ahora",
        };
        return [newOrder, ...current];
      });
    },
    [],
  );

  const advanceOrder = useCallback((id: string) => {
    setOrders((current) =>
      current.map((order) => {
        if (order.id !== id) return order;
        const status =
          order.status === "En revisión"
            ? "En proceso"
            : order.status === "En proceso"
              ? "Lista"
              : "Lista";
        return { ...order, status };
      }),
    );
  }, []);

  const restockDraft = useMemo(() => getRestockDraft(products), [products]);

  const approveRestock = useCallback(() => {
    setProducts((current) =>
      current.map((product) => {
        const item = restockDraft.find(
          (draftItem) => draftItem.product.id === product.id,
        );
        return item ? { ...product, stock: product.stock + item.quantity } : product;
      }),
    );
  }, [restockDraft]);

  const value = useMemo(
    () => ({
      orders,
      products,
      suggest,
      createOrder,
      advanceOrder,
      restockDraft,
      approveRestock,
    }),
    [
      orders,
      products,
      suggest,
      createOrder,
      advanceOrder,
      restockDraft,
      approveRestock,
    ],
  );

  return (
    <StockiaContext.Provider value={value}>{children}</StockiaContext.Provider>
  );
}

export function useStockia() {
  const context = useContext(StockiaContext);
  if (!context) {
    throw new Error("useStockia debe usarse dentro de StockiaProvider.");
  }
  return context;
}