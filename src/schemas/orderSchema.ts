import { z } from 'zod';

export const orderSchema = z.object({
  description: z.string().trim().min(3, 'Escribe al menos 3 caracteres'),
  category: z.string().trim().min(2, 'La categoría es obligatoria'),
  suggestedPart: z.string().trim().min(2, 'Indica el repuesto o insumo'),
  estimatedDays: z.string().trim().min(1, 'Define un tiempo estimado'),
});

export const aiSuggestionSchema = z.object({
  category: z.string().trim().min(2),
  suggestedPart: z.string().trim().min(2),
  estimatedDays: z.string().trim().min(1),
});

export type OrderFormValues = z.infer<typeof orderSchema>;
export type AISuggestion = z.infer<typeof aiSuggestionSchema>;
