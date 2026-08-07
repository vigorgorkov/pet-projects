import React, { useState } from "react";
import WelcomeScreen from "./performanceScreens/WelcomeScreen";
import InterfaceScreen from "./performanceScreens/InterfaceScreen";
import SubscreenA from "./performanceScreens/SubscreenA";
import SubscreenB from "./performanceScreens/SubscreenB";

export default function Performance({ memory, dispatchEvent }) {
  const [process, setProcess] = useState("unoccupied");
  // possible processes are "unoccupied","downloading" and "uploading"
  const [screen, setScreen] = useState("welcome");


  if (screen === "welcome") {
    return (
      <WelcomeScreen
        memory = {memory}
        onContinue={() => setScreen("interface")}
      />
    );
  }

  if (screen === "interface") {
    return (
      <InterfaceScreen
        memory = {memory}
        onNavigate={(target) => setScreen(target)}
      />
    );
  }

  if (screen === "subA") {
    return (
      <SubscreenA
        memory = {memory}
        onBack={() => setScreen("interface")}
      />
    );
  }

  if (screen === "subB") {
    return (
      <SubscreenB
        memory = {memory}
        onBack={() => setScreen("interface")}
      />
    );
  }

  return null;
}