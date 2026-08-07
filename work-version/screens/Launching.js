import React, { useEffect, useState } from "react";
import { View } from "react-native";
import LogoScreen from "./launchingScreens/LogoScreen";
import HeadphonesScreen from "./launchingScreens/HeadphonesScreen";
import DownloadingScreen from "./launchingScreens/DownloadingScreen";
import ReloadScreen from "./launchingScreens/ReloadScreen";

export default function Launching({modeMemory}) {
  const { manifest, downloadProgress, downloadsComplete } = modeMemory;

  const [screen, setScreen] = useState("logo");

  useEffect(() => {
    if (screen === "logo") {
      const t = setTimeout(() => setScreen("headphones"), 2000);
      return () => clearTimeout(t);
    }
    if (screen === "headphones") {
      const t = setTimeout(() => setScreen("downloading"), 2000);
      return () => clearTimeout(t);
    }
  }, [screen]);

  if (!modeMemory || !modeMemory.manifest) {
    return <LogoScreen />; // or some placeholder
  }

  if (screen === "logo") return <LogoScreen />;
  if (screen === "headphones") return <HeadphonesScreen />;

  // screen === "downloading"
  return (
      <DownloadingScreen
        manifest={modeMemory.manifest}
        downloadProgress={modeMemory.downloadProgress}
        downloadsComplete={modeMemory.downloadsComplete}
      />
  );
}