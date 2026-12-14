// Layout de pestañas: organiza las secciones Hoy, Órdenes e Inventario.
import { Tabs } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import { useTheme } from '@/hooks/use-theme';

export default function TabsLayout() {
  const theme = useTheme();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: theme.text,
        tabBarInactiveTintColor: theme.textSecondary,
        tabBarStyle: { backgroundColor: theme.background },
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Hoy',
          tabBarIcon: ({ color }) => (
            <SymbolView
              tintColor={color}
              name={{ ios: 'plus.circle', android: 'add_circle', web: 'add_circle' }}
              size={22}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="orders"
        options={{
          title: 'Órdenes',
          tabBarIcon: ({ color }) => (
            <SymbolView
              tintColor={color}
              name={{ ios: 'list.bullet.rectangle', android: 'assignment', web: 'assignment' }}
              size={22}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="inventory"
        options={{
          title: 'Inventario',
          tabBarIcon: ({ color }) => (
            <SymbolView
              tintColor={color}
              name={{ ios: 'shippingbox', android: 'inventory_2', web: 'inventory_2' }}
              size={22}
            />
          ),
        }}
      />
    </Tabs>
  );
}