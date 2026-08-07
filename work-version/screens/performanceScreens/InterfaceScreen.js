import React from "react";
import { View, Text, Button } from "react-native";

export default function InterfaceScreen({memory, onNavigate }) {
  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 22, marginBottom: 20 }}>
        Main Interface
      </Text>

      <Button title="Go to Subscreen A" onPress={() => onNavigate("subA")} />

      <View style={{ height: 20 }} />

      <Button title="Go to Subscreen B" onPress={() => onNavigate("subB")} />

      <View style={{ marginTop: 40 }}>
        <Text style={{ fontSize: 16 }}>Performance UI goes here</Text>
      </View>
    </View>
  );
}