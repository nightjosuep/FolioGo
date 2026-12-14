import type { Order, Product } from '@/types/stockia';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'product-1',
    name: 'Módulo de pantalla + adhesivo',
    stock: 4,
    dailyConsumption: 1.5,
    leadTimeDays: 3,
    suggestedOrder: 12,
  },
  {
    id: 'product-2',
    name: 'Batería de reemplazo',
    stock: 9,
    dailyConsumption: 1.2,
    leadTimeDays: 2,
    suggestedOrder: 15,
  },
  {
    id: 'product-3',
    name: 'Limpieza ultrasónica + conector',
    stock: 3,
    dailyConsumption: 0.4,
    leadTimeDays: 5,
    suggestedOrder: 6,
  },
  {
    id: 'product-4',
    name: 'Conector de carga',
    stock: 14,
    dailyConsumption: 0.5,
    leadTimeDays: 7,
    suggestedOrder: 10,
  },
];

export const INITIAL_ORDERS: Order[] = [
  {
    id: 'order-101',
    description: 'Equipo mojado y sin imagen',
    category: 'Placa / Humedad',
    suggestedPart: 'Limpieza ultrasónica + conector',
    estimatedDays: '3 días',
    date: 'Hoy',
    status: 'En proceso',
  },
  {
    id: 'order-102',
    description: 'Pantalla fracturada con táctil parcial',
    category: 'Pantalla / Display',
    suggestedPart: 'Módulo de pantalla + adhesivo',
    estimatedDays: '2 días',
    date: 'Hoy',
    status: 'Pendiente',
  },
  {
    id: 'order-103',
    description: 'Descarga rápida de batería',
    category: 'Energía / Batería',
    suggestedPart: 'Batería de reemplazo',
    estimatedDays: '1 día',
    date: 'Ayer',
    status: 'Listo',
  },
];
