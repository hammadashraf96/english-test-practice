// Speech recognition for the speaking tasks: Whisper in the browser (see whisper-worker.js).
// If Whisper can't load, the browser's own speech recognition is used where there is one.
const WHISPER = /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent)
  ? { model: "onnx-community/whisper-tiny.en", mb: 41 }
  : { model: "onnx-community/whisper-base.en", mb: 77 };
const SAMPLE_RATE = 16000, MAX_PIECE = 26; // Whisper reads up to 30 seconds at a time
let whisperState = "idle", whisperLoad = null, whisperWorker = null, whisperJob = 0;
const whisperJobs = new Map();

function whisperNote(text) { const el = document.getElementById("model"); if (el) el.textContent = text; }
function whisperStatus(pct) {
  if (whisperState === "loading") whisperNote(`Downloading the speech checker (about ${WHISPER.mb} MB, first time only)${pct === undefined ? "…" : `: ${pct}%`} You can start before it finishes.`);
  else if (whisperState === "ready") whisperNote("Speech checker ready. Your voice stays on your device.");
  else if (whisperState === "failed") whisperNote(browserRecognition() ? "Using your browser's own speech recognition." : "The speech checker couldn't load. Check your connection and reopen this task.");
}

function loadWhisper() {
  if (whisperLoad && whisperState !== "failed") { whisperStatus(); return whisperLoad; }
  whisperState = "loading"; whisperStatus();
  whisperLoad = new Promise((resolve, reject) => {
    const fail = msg => {
      whisperState = "failed"; whisperStatus();
      if (whisperWorker) whisperWorker.terminate();
      whisperWorker = null;
      whisperJobs.forEach(j => j.reject(new Error(msg))); whisperJobs.clear();
      reject(new Error(msg));
    };
    try { whisperWorker = new Worker("whisper-worker.js", { type: "module" }); } catch (e) { return fail(e.message); }
    whisperWorker.onerror = e => fail(e.message || "The speech checker stopped");
    whisperWorker.onmessage = ({ data }) => {
      if (data.type === "progress") whisperStatus(Math.min(99, Math.round(data.loaded / WHISPER.mb / 1e4)));
      else if (data.type === "ready") { whisperState = "ready"; whisperStatus(); resolve(); }
      else if (data.id === undefined) fail(data.message);
      else {
        const job = whisperJobs.get(data.id); whisperJobs.delete(data.id);
        if (job) data.type === "text" ? job.resolve(data.text) : job.reject(new Error(data.message));
      }
    };
    whisperWorker.postMessage({ type: "load", model: WHISPER.model });
  });
  whisperLoad.catch(() => {});
  return whisperLoad;
}

async function transcribe(samples, rate) {
  const loud = loudest(samples, rate);
  if (loud < 0.004) return ""; // silence: Whisper tends to invent words for it
  await loadWhisper();
  const audio = await resample(samples, rate);
  const id = ++whisperJob;
  const text = await new Promise((resolve, reject) => {
    whisperJobs.set(id, { resolve, reject });
    whisperWorker.postMessage({ type: "audio", id, audio }, [audio.buffer]);
  });
  const clean = text.replace(/\[[^\]]*\]|\([^)]*\)|♪/g, " ").replace(/\s+/g, " ").trim(); // drop notes like [BLANK_AUDIO]
  return /^(you|and|thank you|thanks for watching)[.!]?$/i.test(clean) ? "" : clean; // what Whisper writes for plain background noise
}
function level(samples, from, to) {
  let sum = 0;
  for (let i = from; i < to; i++) sum += samples[i] * samples[i];
  return Math.sqrt(sum / Math.max(1, to - from));
}
function loudest(samples, rate) {
  const step = Math.round(rate * 0.2); let max = 0;
  for (let i = 0; i < samples.length; i += step) max = Math.max(max, level(samples, i, Math.min(samples.length, i + step)));
  return max;
}
// The quietest moment in the last 8 seconds, so a cut doesn't land inside a word.
function quietPoint(samples, rate) {
  const step = Math.round(rate * 0.2); let best = samples.length, min = Infinity;
  for (let i = Math.max(0, samples.length - rate * 8); i + step <= samples.length; i += step / 2 | 0) {
    const l = level(samples, i, i + step);
    if (l < min) { min = l; best = i + (step / 2 | 0); }
  }
  return best;
}
async function resample(samples, rate) {
  if (rate === SAMPLE_RATE) return samples.slice();
  const ctx = new OfflineAudioContext(1, Math.ceil(samples.length * SAMPLE_RATE / rate), SAMPLE_RATE);
  const buf = ctx.createBuffer(1, samples.length, rate);
  buf.copyToChannel(samples, 0);
  const src = ctx.createBufferSource(); src.buffer = buf; src.connect(ctx.destination); src.start();
  return (await ctx.startRendering()).getChannelData(0).slice();
}
function joinChunks(chunks) {
  const out = new Float32Array(chunks.reduce((n, c) => n + c.length, 0)); let at = 0;
  chunks.forEach(c => { out.set(c, at); at += c.length; });
  return out;
}

const browserRecognition = () => window.SpeechRecognition || window.webkitSpeechRecognition;

// start(): asks for the microphone and begins recording.
// stop(): ends the recording and gives the full transcript, or null if it couldn't be checked.
// abort(): drops everything and frees the microphone.
function makeListener(onText) {
  return whisperState === "failed" && browserRecognition() ? browserListener(onText) : whisperListener(onText);
}

function whisperListener(onText) {
  let stream = null, ctx = null, chunks = [], length = 0, closed = false, failed = false;
  const pieces = [], texts = [];
  const send = samples => {
    const i = pieces.length;
    pieces.push(transcribe(samples, ctx.sampleRate).then(t => {
      texts[i] = t;
      if (!closed) onText(texts.filter(Boolean).join(" "));
    }).catch(() => { failed = true; }));
  };
  const release = () => {
    closed = true;
    if (stream) stream.getTracks().forEach(t => t.stop());
    if (ctx && ctx.state !== "closed") ctx.close();
  };
  return {
    async start() {
      try {
        if (!whisperLoad || whisperState === "failed") loadWhisper();
        stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } });
        if (closed) return release();
        ctx = new AudioContext();
        const code = "registerProcessor('tap',class extends AudioWorkletProcessor{process(i){if(i[0][0])this.port.postMessage(i[0][0].slice());return true}})";
        const url = URL.createObjectURL(new Blob([code], { type: "text/javascript" }));
        await ctx.audioWorklet.addModule(url);
        URL.revokeObjectURL(url);
        if (closed) return release();
        const tap = new AudioWorkletNode(ctx, "tap", { numberOfOutputs: 1, channelCount: 1, channelCountMode: "explicit" });
        tap.port.onmessage = e => {
          if (closed) return;
          chunks.push(e.data); length += e.data.length;
          if (length >= MAX_PIECE * ctx.sampleRate) { // check long answers piece by piece while you keep talking
            const all = joinChunks(chunks), cut = quietPoint(all, ctx.sampleRate);
            send(all.slice(0, cut));
            chunks = [all.slice(cut)]; length = all.length - cut;
          }
        };
        ctx.createMediaStreamSource(stream).connect(tap).connect(ctx.destination); // the tap outputs silence
        await ctx.resume();
        onText("");
      } catch (e) {
        failed = true; release();
        if (e.name === "NotAllowedError") alert("Microphone access was blocked. Allow it in your browser to get a score.");
      }
    },
    async stop() {
      if (ctx && !closed && length) send(joinChunks(chunks));
      const never = !ctx;
      release();
      await Promise.all(pieces);
      return failed || never ? null : texts.filter(Boolean).join(" ");
    },
    abort: release,
  };
}

function browserListener(onText) {
  const r = new (browserRecognition())();
  let finalText = "", said = "", blocked = false;
  r.lang = "en-US"; r.continuous = true; r.interimResults = true;
  r.onresult = e => {
    let interim = "";
    for (let i = e.resultIndex; i < e.results.length; i++) {
      if (e.results[i].isFinal) finalText += e.results[i][0].transcript + " ";
      else interim += e.results[i][0].transcript;
    }
    said = finalText + interim; onText(said);
  };
  r.onerror = e => { if (e.error !== "no-speech" && e.error !== "aborted") blocked = true; if (e.error === "not-allowed") alert("Microphone access was blocked. Allow it in your browser to get a score."); };
  const abort = () => { try { r.abort(); } catch (e) {} };
  return { async start() { r.start(); }, async stop() { abort(); return blocked && !said ? null : said; }, abort };
}
