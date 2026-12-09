# Stockia 📦⚡
Integrantes: Emily Balarezo y Josué Peralta
Aplicación móvil de gestión operativa, órdenes de servicio e inventario inteligente diseñada para talleres locales, comercios y microemprendimientos.

**Stockia** implementa el enfoque de **IA Invisible**: en lugar de interfaces conversacionales o botones de *"Preguntar a la IA"*, el sistema trabaja en segundo plano para autocompletar órdenes, estimar tiempos de entrega y priorizar el inventario según los días reales de duración de cada insumo.

---

## ✨ Características Principales

* **Autocompletado silencioso de órdenes:** Al ingresar una descripción breve del trabajo o pedido, el sistema infiere y rellena automáticamente la **categoría**, el **repuesto probable** y los **días estimados de entrega** directamente en el formulario.
* **Inventario ordenado por urgencia real:** Calcula los **días de vida restantes** de cada insumo según el ritmo real de consumo y ordena la lista priorizando los productos en riesgo de quiebre.
* **Borrador automático de reposición:** Agrupa los insumos críticos y genera una lista sugerida de compra lista para confirmar en un solo paso.
* **Respaldo sin conexión (Fallback):** Si no hay acceso a internet o falla la API, el sistema aplica reglas estadísticas locales para garantizar continuidad operativa.
* **Tema claro y oscuro:** Interfaz adaptable mediante NativeWind.

---

## 🛠️ Stack Tecnológico

* **Framework:** Expo + React Native + TypeScript
* **Navegación:** Expo Router (`Drawer` + `Bottom Tabs`)
* **Estilos:** NativeWind (Tailwind CSS para React Native)
* **Formularios y Validación:** React Hook Form + Zod
* **Gestión de Estado:** React `useState` + Custom Hooks
* **Inteligencia Artificial:** Google Gemini API (`@google/genai` vía Google AI Studio)
* **Compilación:** EAS Build (`preview` APK)

---

## 📁 Estructura del Proyecto (Horizontal Slicing)

```text
stockia/
├── app/
│   ├── _layout.tsx                  # Stack raíz (proveedor de tema y navegación general)
│   └── (drawer)/                    # Grupo Drawer (Menú lateral)
│       ├── _layout.tsx              # Configuración del Drawer (acceso a Tabs y Ajustes)
│       ├── (tabs)/                  # Grupo Tabs (Barra inferior)
│       │   ├── _layout.tsx          # Configuración de las pestañas inferiores
│       │   ├── index.tsx            # Pantalla 1: Hoy / Registrar orden (autocompletado IA)
│       │   ├── orders.tsx           # Pantalla 2: Órdenes (listado, estados y tiempos)
│       │   └── inventory.tsx        # Pantalla 3: Inventario (urgencia y pedido sugerido)
│       └── settings.tsx             # Pantalla 4: Perfil / Ajustes del negocio y respaldo IA
├── src/
│   ├── types/
│   │   └── stockia.ts               # Interfaces tipadas (Order, Product, AISuggestion, Props)
│   ├── schemas/
│   │   └── orderSchema.ts           # Esquemas de validación Zod para formularios y salida IA
│   ├── data/
│   │   └── initialData.ts           # Catálogo e historial inicial local de órdenes e insumos
│   ├── services/
│   │   └── geminiService.ts         # Conexión con @google/genai (AI Studio) + reglas fallback
│   ├── hooks/
│   │   └── useStockia.ts            # Custom hook con useState, React Hook Form + Zod e IA
│   └── components/
│       ├── ThemedView.tsx           # Contenedor adaptado a modo claro/oscuro (NativeWind)
│       ├── ThemedText.tsx           # Texto adaptado a modo claro/oscuro
│       ├── OrderForm.tsx            # Formulario con React Hook Form + Zod y campos pre-llenados
│       ├── OrderCard.tsx            # Tarjeta interactiva de orden con tiempo estimado
│       ├── InventoryCard.tsx        # Tarjeta de insumo ordenada por días restantes de stock
│       └── MenuItem.tsx             # Ítem reutilizable para menú lateral y ajustes
├── global.css                       # Directivas de Tailwind / NativeWind
├── tailwind.config.js               # Configuración de NativeWind (darkMode: "class")
└── eas.json                         # Configuración para generar el APK (perfil preview)