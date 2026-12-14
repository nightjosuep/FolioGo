import type {
  InventoryProjection,
  Product,
  RestockDraftItem,
} from '@/types/stockia';

const SAFETY_STOCK_DAYS = 2;

export function calculateInventoryProjections(
  products: Product[]
): InventoryProjection[] {
  return products
    .map((product) => {
      const daysRemaining =
        product.dailyConsumption > 0
          ? product.stock / product.dailyConsumption
          : Number.POSITIVE_INFINITY;
      const reorderThresholdDays = product.leadTimeDays + SAFETY_STOCK_DAYS;
      const isCritical = daysRemaining <= reorderThresholdDays;
      const stockForLeadTime = Math.ceil(
        product.dailyConsumption * reorderThresholdDays
      );

      return {
        ...product,
        daysRemaining,
        reorderThresholdDays,
        isCritical,
        suggestedRestockQuantity: isCritical
          ? Math.max(product.suggestedOrder, stockForLeadTime - product.stock)
          : 0,
      };
    })
    .sort((a, b) => a.daysRemaining - b.daysRemaining);
}

export function createRestockDraft(
  products: InventoryProjection[]
): RestockDraftItem[] {
  return products
    .filter((product) => product.isCritical)
    .map((product) => ({
      productId: product.id,
      name: product.name,
      currentStock: product.stock,
      quantity: product.suggestedRestockQuantity,
      stockAfterRestock: product.stock + product.suggestedRestockQuantity,
      daysRemaining: product.daysRemaining,
      leadTimeDays: product.leadTimeDays,
    }));
}

export function applyRestockDraft(
  products: Product[],
  draft: RestockDraftItem[]
): Product[] {
  const quantitiesByProduct = new Map(
    draft.map((item) => [item.productId, item.quantity])
  );

  return products.map((product) => ({
    ...product,
    stock: product.stock + (quantitiesByProduct.get(product.id) ?? 0),
  }));
}
