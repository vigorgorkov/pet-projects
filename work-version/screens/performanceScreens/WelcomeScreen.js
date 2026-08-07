import React from "react";
import { View, Text, Button } from "react-native";

export default function WelcomeScreen({memory, onContinue }) {
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text style={{ fontSize: 24, marginBottom: 20 }}>
        {memory.dictionary.greeting}
      </Text>
      <Text style={{ fontSize: 16, marginBottom: 40 }}>
        {memory.dictionary.dailyReward}
      </Text>
      <Button title={memory.dictionary.continueText} onPress={onContinue} />
    </View>
  );
}