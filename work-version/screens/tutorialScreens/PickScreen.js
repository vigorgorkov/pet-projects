import React, { useState } from "react";
import { View, Text, Button } from "react-native";
import { Picker } from "@react-native-picker/picker";
import { SafeAreaView } from "react-native-safe-area-context";

export default function PickScreen({memory, onChoose }) {
  const [lang, setLang] = useState("English");

  return (
    <SafeAreaView
      style={{ flex: 1, padding: 20 }}
      edges={["top", "left", "right"]}
    >
      {/* Centered content */}
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Text style={{ fontSize: 20, marginBottom: 20, textAlign: "center" }}>
          {memory.dictionary.languageChoice}
        </Text>

        <View style={{ width: "100%" }}>
          <Picker
            selectedValue={lang}
            onValueChange={setLang}
            style={{
              height: 40,     // needed for iOS wheel
              width: "100%",
            }}
          >
            <Picker.Item label={memory.dictionary.languageEnglish} value="English" />
            <Picker.Item label={memory.dictionary.languageSpanish} value="Spanish" />
            <Picker.Item label={memory.dictionary.languageFrench} value="French" />
          </Picker>
        </View>
      </View>

      <View style={{ marginBottom: 20 }}>
        <Button title={memory.dictionary.continueText} onPress={() => onChoose(lang)} />
      </View>
    </SafeAreaView>
  );
}

