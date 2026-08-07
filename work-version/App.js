import React, { useEffect, useState, useRef } from 'react';
import { View, StyleSheet } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Platform, NativeModules } from 'react-native';


// Audio functions
import AudioWebView from './components/AudioMain';



// UI functions
import Launching from './screens/Launching';
import Performance from './screens/Performance';
import Tutorial from './screens/Tutorial';
import Blockage from './screens/Blockage';
import getDefaultDictionary from './components/defaultDictionary';

const MODES = {
  LAUNCHING: 'launching',
  TUTORIAL: 'tutorial',
  PERFORMANCE: 'performance',
  BLOCKAGE: 'blockage', 
};


export function getDeviceLanguage() {
  let locale = 'en'; // fallback

  if (Platform.OS === 'ios') {
    const settings = NativeModules.SettingsManager?.settings || {};
    locale =
      settings.AppleLocale ||
      (settings.AppleLanguages && settings.AppleLanguages[0]) ||
      'en';
  } else {
    const i18n = NativeModules.I18nManager || {};
    locale = i18n.localeIdentifier || 'en';
  }

  return locale.split(/[_-]/)[0];
}

const fakeDelay = (ms) => new Promise((res) => setTimeout(res, ms));

async function serverAuthorize() {
  // TODO: replace with your real auth flow
  await fakeDelay(2000);
  return { ok: true, token: 'FAKE_TOKEN_123' };
}

async function serverGetUserVector(token) {
  // TODO: replace with real fetch to /user/vector
  await fakeDelay(600);
  // return example vector
  return {
    userId: 'user-42',
    name: 'Alice',
    tutorialNeeded: true,
    features: { showFeatureA: true, showFeatureB: false },
    lastSeen: Date.now(),
  };
}

async function serverGetManifest(token) {
  // TODO: replace with real manifest fetch
  await fakeDelay(400);
  return {
    files: [
      { id: 'img1', url: 'https://example.com/img1.png', size: 1024 },
      { id: 'cfg', url: 'https://example.com/config.json', size: 800 },
    ],
  };
}

async function serverGetDictionary(language){
  await fakeDelay(400);
  return getDefaultDictionary();

}

async function downloadFile(file, onProgress) {
  // simulate progressive download
  const totalSteps = 5;
  for (let i = 1; i <= totalSteps; i++) {
    await fakeDelay(150 + Math.random() * 150);
    onProgress?.(i / totalSteps);
  }
  // final small delay
  await fakeDelay(80);
  return { id: file.id, ok: true };
}


async function performLaunchingInitialization(getMemory, setMemory, getModeMemory, setModeMemory) {

  console.log('[launch:init] STARTED, getMemory():', getModeMemory());
  try {
  // --- 0) Ensure session id ---
  setMemory((prev) => {
    if (!prev.sessionId) {
      return { ...prev, sessionId: `sess_${Date.now()}_${Math.random()}` };
    }
    return prev;
  });

  const sessionId = getMemory().sessionId;

  // --- Detect system language ---
  const language = getDeviceLanguage();

  // --- 1) Authorize ---
  const auth = await serverAuthorize();
  setMemory((m) => ({ ...m, auth }));

  // --- 2) Fetch user vector ---
  const userVector = await serverGetUserVector(auth.token);
  setMemory((m) => ({ ...m, userVector }));

  // --- 3) Fetch manifest ---
  const manifest = await serverGetManifest(auth.token);
  setModeMemory((m) => ({ ...m, manifest }));

  // -- 4) Get dictionary - standart or upload from server
  const dictionary = await serverGetDictionary(language);
  setMemory((m) => ({ ...m, dictionary }));

  // --- 5) Download files w/ real-time progress ---
  const downloadedFiles = {};
  for (const file of manifest.files) {
    await downloadFile(file, (progress) => {
      setModeMemory((m) => ({
        ...m,
        downloadProgress: {
          ...m.downloadProgress,
          [file.id]: progress,
        },
      }));
    });
    downloadedFiles[file.id] = true;
  }

  // --- 6) Mark downloads complete ---
  setModeMemory((m) => ({
    ...m,
    downloadsComplete: true,
    downloadedFiles,
  }));

  // --- 7) Return updated memory snapshot ---
  return getMemory();
  } catch (err) {
    console.error('[launch:init] ERROR:', err);
  }
}




// contain modeController for each of the MODES, each of which is responsible for a corresponding mode
// for each 'modeName':
//  • enter: call of the functions performed on the entrance of the mode
//  • handleEvent: reaction of the mode to the events
//  • renderUI: the UI corresponding to the mode
//
const modeControllers = {
  launching: {
      enter: async (setMode, getMemory, setMemory, getModeMemory, setModeMemory) => {

       // { fileId: number }
      setModeMemory(m => ({
        ...m,
        downloadsComplete: false,
        downloadProgress: {},
      }));

      console.log('[launch:init] Starting launching mode');


      const finalMemory = await performLaunchingInitialization(getMemory, setMemory, getModeMemory, setModeMemory);

      // --- Mode Decision (KEPT INSIDE MODE CONTROLLER) ---
      if (getMemory().userVector.tutorialNeeded) {
       setMode(MODES.TUTORIAL);
      } else {
       setMode(MODES.PERFORMANCE);
      }
  },


    renderUI: (dispatch, memory, modeMemory) => <Launching modeMemory={modeMemory} />,
  },

  tutorial: {
    enter: () => {},

    handleEvent: (event, setMode, getMemory, setMemory) => {
      if (event.type === 'tutorial_finished') {
        // update memory with new user vector
        setMemory((m) => ({
          ...m,
          userVector: {
            ...m.userVector,
            tutorialNeeded: false,
            language: event.userVector.language,
          },
        }));
        setMode(MODES.PERFORMANCE);
      }
    },

    renderUI: (dispatch, memory) => (
      <Tutorial memory={memory} dispatchEvent={dispatch} />
    ),
  },

  performance: {
    enter: () => {},

    handleEvent: (event, setMode) => {
      if (event.error) setMode(MODES.BLOCKAGE);
    },

    renderUI: (dispatch, memory) => (
      <Performance dispatchEvent={dispatch} memory={memory} />
    ),
  },

  blockage: {
    enter: async (setMode, setMemory) => {
      setMemory((prev) => ({ ...prev, loading: true }));

      // simulate data sync
      const result = await fetch('https://server/sync').then((r) => r.json());

      setMemory((prev) => ({
        ...prev,
        cache: result,
        loading: false,
      }));

      // go back to performance mode
      setMode(MODES.LAUNCHING);
    },

    renderUI: (dispatch, memory) => <Blockage memory={memory} />,
  },
};



export default function App() {
  //audio engine ref
  const audioRef = useRef(null);

  // a variable for storing the mode and primary initialization
  const [mode, setMode] = useState(MODES.LAUNCHING);

  // global memory of the application
  const [memory, setMemory] = useState({
    auth: null,
    userVector: null,
  });

  // create a ref syncronised with memory on each useEffect
  const memoryRef = useRef(memory);
  useEffect(() => {
    memoryRef.current = memory;
  }, [memory]);

  // getter provide fresh useEffect memory
  const getMemory = () => memoryRef.current;


  // modeMemory for mode specific mode variables being wiped after change of the mode
  const [modeMemory, setModeMemory] = useState({
        manifest: null,
        downloadsComplete: false,
        downloadProgress: {},

  });

  const modeMemoryRef = useRef(modeMemory);
  useEffect(() => {
     modeMemoryRef.current = modeMemory;
  }, [modeMemory]);

  const getModeMemory = () => modeMemoryRef.current;

  // cleaning the mode memory on each mode entrance
  useEffect(() => {
    setModeMemory({
      manifest: null,
      downloadsComplete: false,
      downloadProgress: {},
    });
  }, [mode]);

  // the useEffect triggers anytime the mode changes - responsible for calling the modes enter
  // - initial mode instructions
  useEffect(() => {
    const controller = modeControllers[mode];
    if (controller.enter) {
      // do not pass memory on the entrance of controller, so it would not trigger enter again
      // to use memory in the mode enter call the getMemory() method
      controller.enter(setMode, getMemory, setMemory, getModeMemory, setModeMemory);
    }
  }, [mode]);

  // the dispatchEvent triggers anytime user generate event on the screen and calls corresponding event handler
  // from the controller ~
  const dispatchEvent = (event) => {
    const controller = modeControllers[mode];
    if (controller.handleEvent) {
      controller.handleEvent(event, setMode, memory, setMemory);
    }
  };

  //audiomemory
  const [audioEvent, setAudioEvent] = useState(null);

  

  return (
    <SafeAreaProvider>
      <View style={{ flex: 1 }}>
      <View>
        <AudioWebView ref={audioRef} />
      </View>
        {modeControllers[mode].renderUI(dispatchEvent, memory, modeMemory)}
      </View>
    </SafeAreaProvider>
  );
}
