import { z } from 'zod';

export const ordenFormSchema = z.object({
  descripcion: z
    .string()
    .min(3, 'Escribe al menos 3 caracteres para identificar el trabajo'),
  categoria: z.string().min(2, 'La categoría es obligatoria'),
  repuesto: z.string().min(2, 'Indica el repuesto o insumo'),
  diasEstimados: z.string().min(1, 'Define un tiempo estimado'),
});

export type OrdenFormValues = z.infer<typeof ordenFormSchema>;

export const sugerenciaIASchema = z.object({
  categoria: z.string(),
  repuesto: z.string(),
  diasEstimados: z.string(),
});

export interface OrdenServicio extends OrdenFormValues {
  id: string;
  fechaRegistro: string;
}

export interface InsumoStock {
  id: string;
  nombre: string;
  stock: number;
  consumoDiario: number;
  pedidoSugerido: number;
}

export const INSUMOS_INICIALES: InsumoStock[] = [
  { id: '1', nombre: 'Módulo de pantalla + adhesivo', stock: 4, consumoDiario: 1.5, pedidoSugerido: 12 },
  { id: '2', nombre: 'Batería de reemplazo', stock: 9, consumoDiario: 1.2, pedidoSugerido: 15 },
  { id: '3', nombre: 'Limpieza ultrasónica + conector', stock: 3, consumoDiario: 0.4, pedidoSugerido: 6 },
  { id: '4', nombre: 'Conector de carga', stock: 14, consumoDiario: 0.5, pedidoSugerido: 10 },
];

export function inferirSugerenciaOrden(descripcion: string) {
  const texto = descripcion.toLowerCase();

  if (texto.includes('agua') || texto.includes('humedad') || texto.includes('mojado')) {
    return {
      categoria: 'Placa / Humedad',
      repuesto: 'Limpieza ultrasónica + conector',
      diasEstimados: '3 días',
    };
  }
  if (texto.includes('pantalla') || texto.includes('imagen') || texto.includes('vidrio')) {
    return {
      categoria: 'Pantalla / Display',
      repuesto: 'Módulo de pantalla + adhesivo',
      diasEstimados: '2 días',
    };
  }
  if (texto.includes('carga') || texto.includes('batería') || texto.includes('bateria')) {
    return {
      categoria: 'Energía / Batería',
      repuesto: 'Batería de reemplazo',
      diasEstimados: '1 día',
    };
  }

  return {
    categoria: 'Diagnóstico general',
    repuesto: 'Revisión de componentes',
    diasEstimados: '2 días',
  };
}

export function calcularInsumosOrdenados(insumos: InsumoStock[]) {
  return [...insumos]
    .map((item) => ({
      ...item,
      diasRestantes:
        item.consumoDiario > 0
          ? Math.max(1, Math.round(item.stock / item.consumoDiario))
          : 99,
    }))
    .sort((a, b) => a.diasRestantes - b.diasRestantes);
}

export function aplicarReposicionCriticos(insumos: InsumoStock[]): InsumoStock[] {
  return insumos.map((item) => {
    const dias =
      item.consumoDiario > 0 ? Math.round(item.stock / item.consumoDiario) : 99;
    return dias <= 5
      ? { ...item, stock: item.stock + item.pedidoSugerido }
      : item;
  });
}