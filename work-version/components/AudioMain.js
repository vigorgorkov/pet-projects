import React, { forwardRef, useImperativeHandle, useRef } from 'react';
import { WebView } from 'react-native-webview';
import { webViewHtml } from './webviewAudioEngine';

const AudioWebView = forwardRef((props, ref) => {
  const webviewRef = useRef(null);

  useImperativeHandle(ref, () => ({
    load(key, data) {
      webviewRef.current?.postMessage({
        type: 'load',
        key,
        data,
      });
    },
    play(key) {
      webviewRef.current?.postMessage({
        type: 'play',
        key,
      });
    },
  }));

  return (
    <WebView
      ref={webviewRef}
      originWhitelist={['*']}
      source={{ html: webViewHtml }}
      javaScriptEnabled
      style={{ width: 0, height: 0 }}
    />
  );
});

export default AudioWebView;