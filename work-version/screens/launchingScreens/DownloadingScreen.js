import React from "react";
import { View, Text, StyleSheet, ActivityIndicator } from "react-native";

export default function DownloadingScreen({
  manifest,
  downloadProgress,
  downloadsComplete,
  }) 
  {
    if (!manifest) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" />
        <Text>Connecting the server...</Text>
      </View>
    );
    }

    return (
      <View style={styles.center}>
      <Text style={styles.title}>Downloading required files</Text>

      {manifest.files.map((f) => {
        const p = downloadProgress[f.id] || 0;
        return (
          <View key={f.id} style={{ width: "90%", marginVertical: 6 }}>
            <Text>{f.id} — {Math.round(p * 100)}%</Text>

            <View style={styles.progressBarOuter}>
              <View
                style={[
                  styles.progressBarInner,
                  { width: `${p * 100}%` }
                ]}
              />
            </View>
          </View>
        );
      })}

      <View style={{ height: 20 }} />

      {downloadsComplete ? (
        <Text>Finishing…</Text>
      ) : (
        <Text>Please wait…</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 20,
  },

  title: {
    fontSize: 20,
    fontWeight: "600",
    marginBottom: 16,
  },

  progressBarOuter: {
    width: "100%",
    height: 8,
    backgroundColor: "#ccc",
    borderRadius: 4,
    overflow: "hidden",
  },

  progressBarInner: {
    height: "100%",
    backgroundColor: "#4CAF50",
  },
});