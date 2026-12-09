import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, useWatch } from "react-hook-form";
import { orderFormSchema } from "../schemas/orderSchema";
import type { OrderFormValues } from "../schemas/orderSchema";
import { useStockia } from "./useStockia";
import type { OrderCategory, OrderSuggestionResult } from "../types/stockia";

export function useOrderEntry() {
  const { suggest, createOrder } = useStockia();
  const [result, setResult] = useState<OrderSuggestionResult | null>(null);
  const form = useForm<OrderFormValues>({
    resolver: zodResolver(orderFormSchema),
    defaultValues: {
      description: "",
      category: "Diagnóstico",
      part: "Revisión general",
      deliveryDays: 2,
    },
  });
  const category = useWatch({ control: form.control, name: "category" });

  const requestSuggestion = form.handleSubmit(async (values) => {
    const response = await suggest(values.description);
    setResult(response);
    form.setValue("category", response.suggestion.category);
    form.setValue("part", response.suggestion.part);
    form.setValue("deliveryDays", response.suggestion.deliveryDays);
  });

  const submitOrder = form.handleSubmit((values) => {
    createOrder(values.description, {
      category: values.category,
      part: values.part,
      deliveryDays: values.deliveryDays,
    });
    form.reset();
    setResult(null);
  });

  function updateDescription(value: string) {
    form.setValue("description", value, { shouldDirty: true });
    setResult(null);
  }

  return {
    control: form.control,
    errors: form.formState.errors,
    isSubmitting: form.formState.isSubmitting,
    category,
    result,
    requestSuggestion,
    submitOrder,
    updateDescription,
    setCategory: (category: OrderCategory) =>
      form.setValue("category", category, { shouldValidate: true }),
  };
}
