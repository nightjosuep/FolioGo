// Layout raíz: configura el tema, la pantalla de inicio y la navegación principal.
import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import { useColorScheme } from 'react-native';

import { StockiaProvider } from '@/providers/StockiaProvider';

void SplashScreen.preventAutoHideAsync().catch((error: unknown) => {
  console.warn('No se pudo mantener visible la pantalla de inicio.', error);
});

export default function RootLayout() {
  const colorScheme = useColorScheme();

  useEffect(() => {
    const timer = setTimeout(() => {
      void SplashScreen.hideAsync().catch((error: unknown) => {
        console.warn('No se pudo ocultar la pantalla de inicio.', error);
      });
    }, 300);
    return () => clearTimeout(timer);
  }, []);

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <StockiaProvider>
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="(drawer)" />
        </Stack>
      </StockiaProvider>
    </ThemeProvider>
  );
}