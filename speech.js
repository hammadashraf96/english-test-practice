// Speech playback. Clips in audio/ are made ahead of time with Kokoro (see tools/make_audio.mjs).
// If a clip is missing or can't load, the browser's own voice is used instead.
function audioId(text) { // cyrb53 hash: the same text always gives the same file name
  let a = 0xdeadbeef, b = 0x41c6ce57;
  for (let i = 0; i < text.length; i++) {
    const c = text.charCodeAt(i);
    a = Math.imul(a ^ c, 2654435761); b = Math.imul(b ^ c, 1597334677);
  }
  a = Math.imul(a ^ (a >>> 16), 2246822507) ^ Math.imul(b ^ (b >>> 13), 3266489909);
  b = Math.imul(b ^ (b >>> 16), 2246822507) ^ Math.imul(a ^ (a >>> 13), 3266489909);
  return (4294967296 * (2097151 & b) + (a >>> 0)).toString(36);
}
const audioUrl = text => `audio/${audioId(text)}.mp3`;
// One shared player: Safari only allows later automatic plays on an element the visitor has already started.
const player = new Audio();
let speechRun = 0;

function stopSpeech() {
  speechRun++;
  player.onended = player.onerror = null;
  player.pause();
  if (window.speechSynthesis) speechSynthesis.cancel();
}
// Plays the text. The promise resolves when it finishes (or can't play), and never if something else interrupts it.
function speak(text, rate = 1) {
  stopSpeech();
  const run = speechRun;
  return new Promise(resolve => {
    const end = () => { if (run === speechRun) resolve(); };
    let fell = false;
    const fallback = () => {
      if (fell || run !== speechRun) return;
      fell = true;
      if (!window.speechSynthesis) return end();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = "en-US"; u.rate = 0.9 * rate;
      const v = speechSynthesis.getVoices().find(v => v.lang && v.lang.startsWith("en"));
      if (v) u.voice = v;
      u.onend = u.onerror = end;
      speechSynthesis.speak(u);
    };
    player.onended = end;
    player.onerror = fallback;
    player.src = audioUrl(text);
    player.defaultPlaybackRate = player.playbackRate = rate;
    player.play().catch(e => {
      if (e.name === "NotAllowedError") end(); // browser wants a click first: the Replay button still works
      else if (e.name !== "AbortError") fallback();
    });
  });
}
