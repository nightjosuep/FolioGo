import type { OrderSuggestion } from "../types/stockia";

type Rule = {
  keywords: string[];
  suggestion: OrderSuggestion;
};

const localRules: Rule[] = [
  {
    keywords: ["pantalla", "imagen", "display", "vidrio", "cristal"],
    suggestion: {
      category: "Reparación",
      part: "Pantalla universal 6.1″",
      deliveryDays: 2,
    },
  },
  {
    keywords: ["mojad", "agua", "humedad", "mojó"],
    suggestion: {
      category: "Diagnóstico",
      part: "Adhesivo de montaje",
      deliveryDays: 3,
    },
  },
  {
    keywords: ["batería", "bateria", "descarga", "autonomía", "autonomia"],
    suggestion: {
      category: "Mantenimiento",
      part: "Batería tipo C",
      deliveryDays: 1,
    },
  },
  {
    keywords: ["carga", "cargador", "conector", "usb"],
    suggestion: {
      category: "Reparación",
      part: "Puerto de carga USB-C",
      deliveryDays: 3,
    },
  },
  {
    keywords: ["limpieza", "mantenimiento"],
    suggestion: {
      category: "Mantenimiento",
      part: "Adhesivo de montaje",
      deliveryDays: 1,
    },
  },
];

export function suggestLocally(description: string): OrderSuggestion {
  const normalized = description.toLocaleLowerCase("es");
  return (
    localRules.find((rule) =>
      rule.keywords.some((keyword) => normalized.includes(keyword)),
    )?.suggestion ?? {
      category: "Diagnóstico",
      part: "Revisión general",
      deliveryDays: 2,
    }
  );
}
