export const webViewHtml = `
<script>
(function () {
  const audioContext = new (window.AudioContext || window.webkitAudioContext)();
  const cache = {};

  async function ensureRunning() {
    if (audioContext.state !== 'running') {
      await audioContext.resume();
    }
  }

async function decodeAndCache(key, base64) {
  if (cache[key]) {
    delete cache[key]; // release reference
  }

  const response = await fetch(base64);
  const arrayBuffer = await response.arrayBuffer();
  const audioBuffer = await audioContext.decodeAudioData(arrayBuffer);
  cache[key] = audioBuffer;
}


const sources = {};

function play(key) {
  const buffer = cache[key];
  if (!buffer) return;

  // Stop currently playing source for this key
  if (sources[key]) {
    const { source, gain } = sources[key];

    // Fade out instead of hard stop
    gain.gain.setTargetAtTime(0, audioContext.currentTime, 0.01);
    source.stop(audioContext.currentTime + 0.03);
  }

  // Create nodes
  const source = audioContext.createBufferSource();
  const gain = audioContext.createGain();

  source.buffer = buffer;

  // Initial gain (avoid clicks)
  gain.gain.setValueAtTime(1, audioContext.currentTime);

  // Proper audio graph
  source.connect(gain);
  gain.connect(audioContext.destination);

  source.start();

  // Register active voice
  sources[key] = { source, gain };

  source.onended = () => {
    if (sources[key]?.source === source) {
      delete sources[key];
    }
  };
}


  window.addEventListener('message', async (event) => {
    const { type, key, data } = event.data;

    await ensureRunning();

    if (type === 'load') {
      await decodeAndCache(key, data);
    }

    if (type === 'play') {
      play(key);
    }
  });
})();
</script>
`;

