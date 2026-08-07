import React from "react";
import { View, Text, Button } from "react-native";

export default function SubscreenA({memory, onBack }) {
  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 20, marginBottom: 20 }}>
        Subscreen A
      </Text>

      <Text style={{ fontSize: 16, marginBottom: 30 }}>
        This is a placeholder.
      </Text>

      <Button title="Back to Interface" onPress={onBack} />
    </View>
  );
}