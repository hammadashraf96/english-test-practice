// Generates audio/*.mp3 for every spoken text on the site with a local Kokoro server
// (https://github.com/remsky/Kokoro-FastAPI, default http://localhost:8880). Needs Node 18+ and ffmpeg.
// Run from the repo root: node tools/make_audio.mjs
// Only missing clips are made; clips whose text was removed are listed, not deleted.
import fs from "node:fs";
import { spawn } from "node:child_process";

const API = process.env.KOKORO_URL || "http://localhost:8880";
const read = f => fs.readFileSync(f, "utf8");
const DATA = new Function(read("data.js") + read("data2.js") + read("listening.js") + read("data3.js") + read("data4.js") + "; return DATA;")();
// Merge the question banks (bank/*.json) the same way app.js does.
for (const f of fs.existsSync("bank") ? fs.readdirSync("bank").filter(f => f.endsWith(".json")) : []) {
  const name = f.slice(0, -5), d = JSON.parse(read("bank/" + f));
  if (name === "words") { DATA.realWords.push(...d.realWords); DATA.fakeWords.push(...d.fakeWords); }
  else if (name === "listen") for (const k of Object.keys(d)) (DATA.listenLevels[k] = DATA.listenLevels[k] || []).push(...d[k]);
  else if (Array.isArray(DATA[name])) DATA[name].push(...d);
}
const audioId = new Function(read("speech.js").match(/function audioId[\s\S]*?\n}/)[0] + "; return audioId;")();

const VOICES = ["af_heart", "am_michael", "af_sarah", "am_puck", "af_bella", "am_fenrir"];
const clips = new Map();
const add = (text, voice, speed = 0.95) => { if (!clips.has(text)) clips.set(text, { text, voice, speed, id: audioId(text) }); };
DATA.listening.forEach(sc => {
  add(sc.context, sc.voice === "af_heart" ? "am_michael" : "af_heart");
  sc.turns.forEach(t => t.say && add(t.say, sc.voice));
});
DATA.convoNext.forEach(s => add(s, "af_sarah"));
DATA.convo.forEach(c => [DATA.convoIntro(c.topic), DATA.convoSwitch(c.topic), ...c.questions].forEach(s => add(s, "af_sarah")));
Object.values(DATA.listenLevels).forEach(l => l.forEach((s, i) => add(s, VOICES[i % VOICES.length])));
DATA.speaking.forEach((s, i) => add(s, VOICES[i % VOICES.length]));
DATA.readAloud.forEach((s, i) => add(s, VOICES[i % VOICES.length]));
DATA.fillBlank.forEach((f, i) => add(f.s.replace("{}", f.w), VOICES[i % VOICES.length]));
[...DATA.realWords, ...DATA.fakeWords].forEach(w => add(w, "af_heart", 0.85));

const list = [...clips.values()];
if (new Set(list.map(c => c.id)).size !== list.length) throw new Error("Two texts share an id");
if (process.argv.includes("--list")) { console.log(JSON.stringify(list)); process.exit(0); }

async function make(c, tries = 3) {
  const out = `audio/${c.id}.mp3`;
  if (fs.existsSync(out)) return 0;
  const r = await fetch(API + "/v1/audio/speech", { method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ model: "kokoro", input: c.text, voice: c.voice, speed: c.speed, response_format: "wav", stream: false }) });
  if (!r.ok && tries > 1) { await new Promise(ok => setTimeout(ok, 1500)); return make(c, tries - 1); }
  if (!r.ok) throw new Error(`${r.status} for "${c.text}"`);
  const wav = Buffer.from(await r.arrayBuffer());
  await new Promise((ok, bad) => {
    const p = spawn("ffmpeg", ["-v", "error", "-y", "-i", "pipe:0", "-af", "loudnorm=I=-18:TP=-2", "-ar", "24000", "-ac", "1", "-b:a", "32k", out], { stdio: ["pipe", "inherit", "inherit"] });
    p.on("close", code => code ? bad(new Error("ffmpeg failed: " + c.text)) : ok());
    p.stdin.end(wav);
  });
  return 1;
}
let made = 0;
const queue = list.slice();
await Promise.all(Array.from({ length: 4 }, async () => { while (queue.length) { const n = await make(queue.shift()); made += n; } }));
const keep = new Set(list.map(c => c.id + ".mp3"));
const extra = fs.readdirSync("audio").filter(f => !keep.has(f));
console.log(`${list.length} clips, ${made} new${extra.length ? `, ${extra.length} unused: ${extra.join(" ")}` : ""}`);
