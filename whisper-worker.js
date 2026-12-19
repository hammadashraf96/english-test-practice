// Runs Whisper inside the browser, off the main thread. Audio never leaves the device.
import { pipeline, env } from "https://cdn.jsdelivr.net/npm/@huggingface/transformers@4.3.2";
env.allowLocalModels = false;
let asr = null;

self.onmessage = async ({ data }) => {
  try {
    if (data.type === "load") {
      const files = {};
      asr = await pipeline("automatic-speech-recognition", data.model, {
        dtype: "q8", device: "wasm",
        progress_callback: p => {
          if (p.status !== "progress" || !/\.onnx$/.test(p.file || "")) return;
          files[p.file] = p.loaded;
          self.postMessage({ type: "progress", loaded: Object.values(files).reduce((a, b) => a + b, 0) });
        },
      });
      await asr(new Float32Array(16000)); // warm up, so the first real answer is quick
      self.postMessage({ type: "ready" });
    } else {
      const out = await asr(data.audio);
      self.postMessage({ type: "text", id: data.id, text: out.text });
    }
  } catch (e) {
    self.postMessage({ type: "error", id: data.id, message: String(e && e.message || e) });
  }
};
