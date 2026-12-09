import { Tabs } from "expo-router";
import { Text } from "react-native";
import { colors } from "../../constants/colors";

const tabIcons: Record<string, string> = {
  index: "⌂",
  orders: "▤",
  inventory: "◈",
  settings: "•••",
};

const tabLabels: Record<string, string> = {
  index: "Hoy",
  orders: "Órdenes",
  inventory: "Stock",
  settings: "Ajustes",
};

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.green,
        tabBarInactiveTintColor: colors.muted,
        tabBarLabel: tabLabels[route.name],
        tabBarIcon: ({ color }) => (
          <Text style={{ color, fontSize: 19, fontWeight: "700" }}>
            {tabIcons[route.name]}
          </Text>
        ),
        tabBarStyle: {
          height: 66,
          paddingTop: 7,
          paddingBottom: 8,
          backgroundColor: colors.surface,
          borderTopColor: colors.line,
        },
        tabBarLabelStyle: { fontSize: 10, fontWeight: "700" },
      })}
    >
      <Tabs.Screen name="index" />
      <Tabs.Screen name="orders" />
      <Tabs.Screen name="inventory" />
      <Tabs.Screen name="settings" />
    </Tabs>
  );
}
