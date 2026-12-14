import { useContext } from 'react';

import { StockiaContext } from '@/providers/StockiaProvider';

export function useStockia() {
  const context = useContext(StockiaContext);
  if (!context) {
    throw new Error('useStockia debe usarse dentro de StockiaProvider.');
  }
  return context;
}
