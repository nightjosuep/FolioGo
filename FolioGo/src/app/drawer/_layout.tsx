import { Drawer } from 'expo-router/drawer';
import { useTheme } from '@/hooks/use-theme';

export default function DrawerLayout() {
  const theme = useTheme();

  return (
    <Drawer
      screenOptions={{
        headerStyle: { backgroundColor: theme.background },
        headerTintColor: theme.text,
        drawerStyle: { backgroundColor: theme.background },
        drawerActiveTintColor: theme.text,
        drawerInactiveTintColor: theme.textSecondary,
      }}>
      <Drawer.Screen
        name="tabs"
        options={{
          title: 'FolioGo',
          drawerLabel: 'Hoy / Órdenes / Inventario',
        }}
      />
      <Drawer.Screen
        name="settings"
        options={{
          title: 'Ajustes',
          drawerLabel: 'Perfil y Ajustes',
        }}
      />
    </Drawer>
  );
}