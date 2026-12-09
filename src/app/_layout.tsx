import "../styles/global.css";
import { Stack } from "expo-router";
import { StockiaProvider } from "../hooks/useStockia";

export default function RootLayout() {
  return (
    <StockiaProvider>
      <Stack screenOptions={{ headerShown: false }} />
    </StockiaProvider>
  );
}
