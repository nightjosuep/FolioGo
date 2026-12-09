# Stockia

Aplicación móvil para que talleres y pequeños negocios gestionen órdenes de servicio e inventario desde un solo lugar. La interfaz prioriza una operación rápida: Gemini propone los datos de una orden en segundo plano y las reglas locales mantienen disponible el flujo cuando no hay conexión.

## Funcionalidades

- **Hoy:** resumen del taller, órdenes recientes, alertas de stock y registro de órdenes mediante una descripción breve.
- **Autocompletado silencioso:** Gemini propone categoría, repuesto y tiempo estimado; el operador puede editar y confirmar. Las reglas locales funcionan como respaldo.
- **Órdenes:** listado filtrable y avance de estado desde revisión hasta lista para entregar.
- **Inventario:** productos ordenados por días estimados de cobertura y un borrador de compra calculado con consumo y plazo de reposición.
- **Reposición:** revisión y aprobación explícita del borrador antes de actualizar las cantidades de inventario.
- **Ajustes:** información del negocio y explicación de cómo se procesan las sugerencias.

## Estructura

```text
src/
├── app/                         # Rutas y composición de pantallas
│   ├── _layout.tsx              # Proveedor global de Stockia y navegación raíz
│   ├── api/suggest+api.ts       # Endpoint de servidor para Gemini
│   └── (tabs)/
│       ├── _layout.tsx          # Navegación inferior
│       ├── index.tsx             # Resumen y registro de órdenes
│       ├── orders.tsx            # Listado y estados de órdenes
│       ├── inventory.tsx         # Inventario y borrador de compra
│       └── settings.tsx          # Información y comportamiento local
├── components/
│   ├── common/                   # Header, botón y título de sección
│   ├── inventory/                # Tarjeta de inventario
│   ├── orders/                   # Formulario, sugerencia y tarjeta de orden
│   └── index.ts                  # Exportaciones comunes de componentes
├── constants/colors.ts           # Paleta compartida de la interfaz
├── data/initialData.ts           # Datos de demostración
├── hooks/
│   ├── useStockia.tsx            # Estado compartido y acciones de la app
│   └── useOrderEntry.ts          # Formulario y flujo de sugerencias
├── schemas/orderSchema.ts        # Validación de descripciones y sugerencias
├── services/
│   ├── geminiService.ts          # Solicitud al endpoint y fallback local
│   ├── localSuggestionService.ts # Reglas locales de sugerencia
│   └── inventoryService.ts       # Cobertura y borrador de reposición
├── styles/                       # Estilos globales y estilos por sección
├── nativewind-env.d.ts           # Tipos de NativeWind
├── types/stockia.ts              # Tipos de órdenes, productos y sugerencias
└── utils/currency.ts             # Formato de importes
```

Las pantallas de `app/` coordinan la navegación y componen elementos reutilizables; no contienen las definiciones de los componentes. Cada componente tiene su propio archivo dentro de `components/`, y el `index.ts` funciona como punto de exportación. Los hooks personalizados viven en `hooks/`; los colores, estilos, tipos, validaciones, datos y utilidades tienen carpetas separadas según su responsabilidad.

### Responsabilidad de los archivos

- `app/_layout.tsx` comparte el estado de Stockia y crea la navegación raíz; `app/index.tsx` dirige al grupo de pestañas.
- `app/(tabs)/_layout.tsx` configura las pestañas. Sus cuatro pantallas se encargan de mostrar el resumen, órdenes, inventario y ajustes.
- `components/common/` contiene el encabezado, botón de acción y título reutilizables. `components/orders/` contiene el campo de descripción, la vista previa de la sugerencia y la tarjeta de orden. `components/inventory/InventoryCard.tsx` presenta el nivel y los días de cobertura de un producto.
- `components/index.ts` centraliza las exportaciones de esos componentes para las pantallas.
- `hooks/useStockia.tsx` es el proveedor de estado compartido: crea y avanza órdenes y aprueba borradores de reposición. `hooks/useOrderEntry.ts` gestiona el formulario validado.
- `constants/colors.ts` define la paleta. `styles/` separa los estilos compartidos y los de cada sección. `src/styles/global.css` contiene las directivas de NativeWind.
- `data/initialData.ts` contiene los datos de demostración; `types/stockia.ts` define las entidades que usan las pantallas y servicios.
- `schemas/orderSchema.ts` valida formularios y respuestas. `services/geminiService.ts` consulta el endpoint y aplica el fallback local; `services/localSuggestionService.ts` contiene las reglas locales. `services/inventoryService.ts` calcula cobertura y cantidades de reposición.
- `app/api/suggest+api.ts` usa `@google/genai` desde el servidor; nunca incluye la clave de Gemini en el cliente móvil.
- `utils/currency.ts` da formato a los importes del borrador de compra.

Tomé como referencia la separación del proyecto [Calculadora_hermosa](https://github.com/nightjosuep/Calculadora_hermosa): su `useCalculator` concentra la lógica de estado, mientras que la pantalla compone componentes independientes y consume colores y estilos desde sus carpetas dedicadas. Stockia aplica esa misma separación a su lógica, pantallas y componentes, adaptada a sus propias funciones.

La aplicación está hecha con Expo, React Native, TypeScript y Expo Router. El formulario usa React Hook Form y Zod; NativeWind está configurado junto con los estilos globales. Los archivos de código se mantienen en un máximo de 128 líneas.

Los datos iniciales son de demostración y el estado vive en memoria; los cambios se reinician al volver a cargar la app.

## Desarrollo

```bash
pnpm install
pnpm start
pnpm lint
npx tsc --noEmit
```

Gemini se invoca desde una API Route de Expo Router (`src/app/api/suggest+api.ts`), no desde el cliente móvil, para que `GEMINI_API_KEY` no termine en el bundle. Para habilitarla, configura `GEMINI_API_KEY` y opcionalmente `GEMINI_MODEL` en el entorno del servidor. Para builds nativos, configura `EXPO_PUBLIC_STOCKIA_API_URL` con la URL desplegada del servidor. Si Gemini no está disponible o el endpoint no está configurado, la app informa que está usando las reglas locales de respaldo.
