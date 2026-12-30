import { View, Text, StyleSheet } from "react-native";

export default function OrderScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>🛒 Order Food</Text>
      <Text>Select your favorite food and order!</Text>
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