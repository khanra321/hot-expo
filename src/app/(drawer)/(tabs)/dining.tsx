import { View, Text } from "react-native";

export default function DiningScreen() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text style={{ fontSize: 24, fontWeight: "bold" }}>
        🍽️ Dining
      </Text>

      <Text>Explore nearby restaurants</Text>
    </View>
  );
}