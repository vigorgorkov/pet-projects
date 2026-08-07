import React from "react";
import { View, Text, ActivityIndicator } from "react-native";


export default function BlockageScreen() {
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <ActivityIndicator size="large" />
      <Text>Performing critical operation...</Text>
    </View>
  );
}