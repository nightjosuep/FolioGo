import { z } from "zod";

export const orderDescriptionSchema = z
  .string()
  .trim()
  .min(5, "Añade un poco más de detalle (mínimo 5 caracteres).")
  .max(240, "La descripción debe tener 240 caracteres o menos.");

export const orderCategorySchema = z.enum([
  "Reparación",
  "Diagnóstico",
  "Mantenimiento",
  "Pedido",
]);

export const orderSuggestionSchema = z.object({
  category: orderCategorySchema,
  part: z.string().trim().min(2).max(80),
  deliveryDays: z.number().int().min(1).max(90),
});

export const orderFormSchema = z.object({
  description: orderDescriptionSchema,
  ...orderSuggestionSchema.shape,
});

export type OrderFormValues = z.infer<typeof orderFormSchema>;
