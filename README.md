# Stockia

Integrantes: Emily Balarezo y Josué Peralta

Aplicación móvil para gestionar órdenes de servicio e inventario en talleres y
microemprendimientos. Stockia usa **IA invisible**: completa datos de una orden
en segundo plano y prioriza insumos según consumo y plazo de reposición, sin
agregar una pantalla de chat.

## Funciones

- Autocompleta categoría, repuesto probable y tiempo estimado a partir de una
  descripción breve.
- Si Gemini no está configurado o no responde, usa reglas locales y permite
  seguir registrando órdenes.
- Ordena productos por días estimados hasta agotarse y los compara con su plazo
  de reposición.
- Prepara un borrador de compra para los productos críticos y permite aplicarlo
  al inventario.
- Mantiene las órdenes e inventario compartidos entre pantallas durante la
  sesión de la app.

## Tecnologías

- Expo SDK 58, React Native y TypeScript.
- Expo Router con grupos Drawer y Bottom Tabs.
- React Hook Form y Zod.
- React Context, `useState` y custom hooks para el estado compartido.
- React Native `StyleSheet` para los estilos.
- `@google/genai` y `dotenv` en un backend Node separado de la app móvil.
- Las reglas locales son el respaldo si el backend no responde.

## Estructura

```text
src/
├── app/
│   ├── _layout.tsx
│   └── (drawer)/
│       ├── _layout.tsx
│       ├── (tabs)/
│       │   ├── _layout.tsx
│       │   ├── index.tsx
│       │   ├── orders.tsx
│       │   └── inventory.tsx
│       └── settings.tsx
├── components/
│   ├── InventoryCard.tsx
│   ├── OrderCard.tsx
│   ├── OrderForm.tsx
│   └── ...
├── constants/
│   ├── Colors.ts
│   └── theme.ts
├── data/initialData.ts
├── hooks/useStockia.ts
├── providers/StockiaProvider.tsx
├── schemas/orderSchema.ts
├── services/
│   ├── geminiService.ts
│   └── inventoryService.ts
├── styles/global-styles.ts
└── types/stockia.ts
server/
└── index.mjs
```

## Gemini mediante backend

1. Revoca cualquier clave que se haya compartido en un chat o que haya estado
   dentro del bundle móvil y genera una nueva en Google AI Studio.
2. Copia `gemini.env.example` a `gemini.env` y guarda la clave solo en
   `gemini.env`; nunca pongas una clave real en la plantilla.
3. Configura `.env` desde `.env.example`. Contiene el puerto del backend y la URL
   pública que Expo necesita, pero no la clave de Gemini.
4. En una terminal, inicia el backend con `npm run backend`.
5. En otra terminal, inicia Expo con `npx expo start`.

La app solo conoce `EXPO_PUBLIC_STOCKIA_API_URL`, que es una URL pública; la clave
Gemini se lee exclusivamente en el servidor desde `gemini.env`. `.env` y
`gemini.env` están excluidos de Git.

Para un emulador Android, configura `EXPO_PUBLIC_STOCKIA_API_URL` como
`http://10.0.2.2:3001`. En un teléfono físico, usa la IP local de tu computadora
y deja `HOST=0.0.0.0`; ambos dispositivos deben estar en la misma red.

El backend limita el tamaño de las solicitudes, los orígenes web y las
solicitudes por IP. Estos controles no sustituyen autenticación ni cuotas de
producción: despliega detrás de un proveedor/backend con autenticación y límites
de uso antes de publicarlo en Internet. Si el backend no está disponible, Stockia
continúa con las reglas locales.

## Comandos

- `npx expo start` inicia el servidor de desarrollo.
- `npm run backend` inicia el backend privado de desarrollo.
- `npx expo lint` ejecuta ESLint.
- `npx tsc --noEmit` ejecuta el chequeo de TypeScript.
- `npx eas-cli build --platform android --profile preview` genera el APK de
  pruebas.
