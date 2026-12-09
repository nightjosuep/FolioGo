import type { Product } from "../types/stockia";

export function getDaysRemaining(product: Product): number {
  if (product.dailyUsage <= 0) return Number.POSITIVE_INFINITY;
  return product.stock / product.dailyUsage;
}

export function getRestockDraft(products: Product[]) {
  return products
    .map((product) => {
      const coverageDays = Math.max(14, product.leadTimeDays + 7);
      const quantity = Math.max(
        0,
        Math.ceil(coverageDays * product.dailyUsage - product.stock),
      );
      return { product, quantity, total: quantity * product.cost };
    })
    .filter((item) => item.quantity > 0)
    .sort(
      (a, b) => getDaysRemaining(a.product) - getDaysRemaining(b.product),
    );
}
