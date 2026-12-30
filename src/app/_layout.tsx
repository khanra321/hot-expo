import { Stack } from "expo-router";
import { useEffect, useState } from "react";
import { Platform } from "react-native";


export default function RootLayout() {
  const [mounted, setMounted] = useState(Platform.OS !== "web");

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null
  return (
    <Stack
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="(drawer)" />
    </Stack>
  );
}