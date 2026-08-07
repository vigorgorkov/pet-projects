import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
// import your performance UI here
import PerformanceUI from "../performanceScreens/InterfaceScreen";

export default function InterfaceScreen({memory, selectedLanguage, onFinish }) {
  const tutorialMessages = [
    "This is your main interface.",
    "Here you see daily tasks.",
    "This button starts a session.",
    "This area shows your progress.",
    "You're ready to begin!",
  ];

  const [index, setIndex] = useState(0);

  const handleTap = () => {
    if (index < tutorialMessages.length - 1) {
      setIndex(index + 1);
    } else {
      // Final message closed → finish tutorial
      onFinish({
        tutorialNeeded: false,
        language: selectedLanguage
      });
    }
  };

  return (
    <View style={{ flex: 1 }}>
      {/* Render the real interface underneath (disabled prop assumed handled by PerformanceUI) */}
      <PerformanceUI disabled={true} />

      {/* FULLSCREEN overlay: dims the underlying UI AND captures touches */}
      <TouchableOpacity
        style={styles.overlay}
        onPress={handleTap}
        activeOpacity={0.9}
      >
        <View style={styles.bubble}>
          <Text style={styles.text}>{tutorialMessages[index]}</Text>
          <Text style={styles.tapHint}>({memory.dictionary.continueTapText})</Text>
        </View>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  // covers whole screen, dims background and centers the bubble
  overlay: {
    position: "absolute",
    top: 0, left: 0, right: 0, bottom: 0,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.40)", // <-- the shading
  },
  // message bubble on top of the shaded layer
  bubble: {
    backgroundColor: "rgba(0,0,0,0.7)",
    padding: 20,
    borderRadius: 10,
    maxWidth: "80%",
  },
  text: {
    color: "white",
    fontSize: 16,
    marginBottom: 10,
  },
  tapHint: {
    color: "#ccc",
    fontSize: 12,
    textAlign: "right",
  }
});