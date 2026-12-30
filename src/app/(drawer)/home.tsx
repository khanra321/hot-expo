import { Stack } from "expo-router";
import { View, Text, StyleSheet } from "react-native";

export default function DrawerHome() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Welcome to Drawer Home
      </Text>
      <Stack>
        <Stack.Screen name="(tabs)"/>
      </Stack>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
  },
});