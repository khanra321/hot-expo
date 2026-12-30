import { Tabs } from "expo-router";
import Ionicons from "@expo/vector-icons/Ionicons";

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: "#3700ff",
        tabBarInactiveTintColor: "#777777",
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          href: null,
        }}
      />

      <Tabs.Screen
        name="order"
        options={{
          title: "Order",
          tabBarIcon: ({size}) => (
            <Ionicons
              name="cart-outline"
              size={size}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="dining"
        options={{
          title: "Dining",
          tabBarIcon: ({ size }) => (
            <Ionicons
              name="restaurant-outline"
              size={size}

            />
          ),
        }}
      />

      <Tabs.Screen
        name="history"
        options={{
          title: "History",
          tabBarIcon: ({size }) => (
            <Ionicons
              name="time-outline"
              size={size}
    
            />
          ),
        }}
      />
    </Tabs>
  );
}