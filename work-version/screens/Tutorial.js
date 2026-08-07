import React, { useEffect, useState } from "react";
import { View } from "react-native";
import PickScreen from "./tutorialScreens/PickScreen";
import TutorialGame from "./tutorialScreens/TutorialGame";
import InterfaceScreen from "./tutorialScreens/InterfaceScreen";


export default function Tutorial({ memory, dispatchEvent }) {
  const [step, setStep] = useState("pick");  
  const [selectedLanguage, setSelectedLanguage] = useState(null);

  // step flow:
  // "pick" → "game" → "interface"

  if (step === "pick") {
    return (
      <PickScreen
        memory = {memory} 
        onChoose={(lang) => {
          setSelectedLanguage(lang);
          setStep("game");
        }}
      />
    );
  }

  if (step === "game") {
    return (
      <TutorialGame
        memory = {memory} 
        onContinue={() => setStep("interface")}
      />
    );
  }

  if (step === "interface") {
    return (
      <InterfaceScreen
        memory = {memory} 
        selectedLanguage={selectedLanguage}
        onFinish={(updatedVector) =>
          dispatchEvent({
            type: "tutorial_finished",
            userVector: updatedVector,
          })
        }
      />
    );
  }

  return null;
}