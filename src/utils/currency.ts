export function currency(amount: number): string {
  return `$${new Intl.NumberFormat("es", { maximumFractionDigits: 0 }).format(amount)}`;
}