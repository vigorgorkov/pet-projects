import React from "react";
import { View, Text, Button } from "react-native";

export default function TutorialGame({ memory, onContinue }) {
  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 18, marginBottom: 20 }}>
        {memory.dictionary.gamePlace}
      </Text>

      <Button title={memory.dictionary.continueText} onPress={onContinue} />
    </View>
  );
}