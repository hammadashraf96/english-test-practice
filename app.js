const app = document.getElementById("app");
let timerId = null;
let recog = null;

const SECTIONS = [
  { group: "Reading", items: [
    { id: "readSelect", name: "Read and Select", desc: "Is it a real word? 15–18 words, 5 s each.", run: () => readSelect() },
    { id: "fillBlank", name: "Fill in the Blanks", desc: "Finish the word. Gets harder as you improve. 20 s each.", run: () => fillBlank() },
    { id: "cloze", name: "Read and Complete", desc: "Restore the missing letters in a passage. 3 min.", run: () => cloze() },
    { id: "interactive", name: "Interactive Reading", desc: "One passage, six questions. 7–8 min.", run: () => interactive() },
  ]},
  { group: "Listening", items: [
    { id: "listenType", name: "Listen and Type", desc: "Type the sentence you hear. 1,200 sentences in 4 levels, 1 min each.", run: () => listenMenu() },
    { id: "interactiveListening", name: "Interactive Listening", desc: "Complete the situation, reply in a conversation, then summarize it. 7 min 45 s.", run: () => interactiveListening() },
  ]},
  { group: "Writing", items: [
    { id: "writePhoto", name: "Write About the Photo", desc: "Write one or more sentences about a photo. 1 min.", run: () => writePhoto() },
    { id: "interactiveWriting", name: "Interactive Writing", desc: "Write for 5 min, then answer a follow-up for 3 min.", run: () => interactiveWriting() },
    { id: "writing", name: "Writing Sample", desc: "Write a full answer to a question. 5 min.", run: () => writing() },
  ]},
  { group: "Speaking", items: [
    { id: "readSpeak", name: "Read, Then Speak", desc: "Read a prompt, then speak for up to 90 s.", run: () => readSpeak() },
    { id: "speakPhoto", name: "Speak About the Photo", desc: "Describe a photo out loud for up to 90 s.", run: () => speakPhoto() },
    { id: "interactiveSpeaking", name: "Interactive Speaking", desc: "Two topics, 6 spoken questions, each played once. 35 s each.", run: () => interactiveSpeaking() },
    { id: "speaking", name: "Speaking Sample", desc: "Prepare for 30 s, then speak for up to 3 min.", run: () => speaking() },
  ]},
  { group: "Extra practice (older task formats)", items: [
    { id: "listenSelect", name: "Listen and Select", desc: "Hear words and pick the real ones. 1.5 min.", run: () => listenSelect() },
    { id: "readAloud", name: "Read Aloud", desc: "Read a sentence out loud. 20 s each.", run: () => readAloud() },
    { id: "listenSpeak", name: "Listen then Speak", desc: "Hear a question, then answer out loud.", run: () => listenSpeak() },
    { id: "readWrite", name: "Read then Write", desc: "Write a short answer to a question. 5 min.", run: () => readWrite() },
  ]},
];

// ---------- helpers ----------
const $ = (sel, root = document) => root.querySelector(sel);
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = (a, n) => shuffle(a).slice(0, n);
// Draws items without repeats until every one has been used. Seen items are remembered per profile
// (see account.js), so someone signed in never gets a repeat, even days later.
const SEEN_KEY = "etp-seen", idCache = new WeakMap();
const getSeen = () => { try { return JSON.parse(STORE.getItem(SEEN_KEY)) || {}; } catch (e) { return {}; } };
function itemId(x) {
  if (typeof x === "object" && idCache.has(x)) return idCache.get(x);
  const s = typeof x === "string" ? x : JSON.stringify(x);
  let h = 5381;
  for (let i = 0; i < s.length; i++) h = (Math.imul(h, 33) ^ s.charCodeAt(i)) >>> 0;
  const id = h.toString(36);
  if (typeof x === "object") idCache.set(x, id);
  return id;
}
function draw(key, arr, n) {
  // Continuing a task exactly where it was left: give back the same questions as before.
  const again = RUN && RUN.replay && RUN.replay.draws && RUN.replay.draws[key];
  if (again && again.length >= Math.min(n, arr.length)) {
    const ids = again.splice(0, Math.min(n, arr.length)), byId = new Map(arr.map(x => [itemId(x), x]));
    const out = ids.map(id => byId.get(id));
    if (out.every(Boolean)) { runRecord(key, ids); return out; }
  }
  const seen = getSeen(), used = new Set(seen[key] || []);
  let pool = arr.filter(x => !used.has(itemId(x)));
  if (pool.length < Math.min(n, arr.length)) { used.clear(); pool = arr.slice(); } // all seen: start again
  const out = shuffle(pool).slice(0, n), ids = out.map(itemId);
  ids.forEach(id => used.add(id));
  seen[key] = [...used];
  STORE.setItem(SEEN_KEY, JSON.stringify(seen));
  runRecord(key, ids);
  return out;
}

// ---------- continuing an unfinished task ----------
// While a task runs, RUN records which questions it drew, the time left and any typed text, every two
// seconds, so it can be continued exactly where it was left. owner.save(snap) stores it, owner.clear() drops it.
let RUN = null, timerLeftNow = null;
function runRecord(key, ids) { if (RUN) (RUN.draws[key] = RUN.draws[key] || []).push(...ids); }
function beginRun(owner, replay) {
  endRun(false);
  RUN = { owner, draws: {}, timers: 0, replay: replay ? JSON.parse(JSON.stringify(replay)) : null };
  RUN.tick = setInterval(snapNow, 2000);
  if (replay && replay.inputs && replay.inputs.length) setTimeout(() => {
    const fields = taskFields();
    if (fields.length === replay.inputs.length) fields.forEach((el, i) => { if (replay.inputs[i]) { el.value = replay.inputs[i]; el.dispatchEvent(new Event("input")); } });
  }, 500);
}
const taskFields = () => [...app.querySelectorAll("textarea, input[type=text], input:not([type])")];
function snapNow() {
  if (!RUN || !RUN.owner) return;
  RUN.owner.save({ draws: RUN.draws, timer: timerLeftNow === null ? null : { n: RUN.timers, left: timerLeftNow }, inputs: taskFields().map(el => el.value) });
}
// ---------- adaptive difficulty ----------
// As in the real test (2026 Question Guide), adaptive question types get harder after a good answer
// and easier after a poor one. Bank questions carry a level d (1 easy, 2 medium, 3 hard), rated from
// how uncommon their words are and how long their sentences are; words use WORD_LEVEL. Unrated = 2.
const WORD_LEVEL = {}, ADAPT = {};
const levelOf = x => typeof x === "string" ? WORD_LEVEL[x] || 2 : (x && x.d) || 2;
const curLevel = k => ADAPT[k] || 2;
function adapt(k, score) { // score: true/false/null, or a percentage
  const up = score === true || (typeof score === "number" && score >= 80);
  const down = score === false || score === null || (typeof score === "number" && score < 50);
  ADAPT[k] = Math.max(1, Math.min(3, curLevel(k) + (up ? 1 : down ? -1 : 0)));
}
// Draws from the current level (falls back to any level if that level has too few questions).
function drawAdaptive(seenKey, arr, n, levelKey = seenKey) {
  const lv = curLevel(levelKey), pool = arr.filter(x => levelOf(x) === lv);
  return pool.length >= Math.max(3, n) ? draw(seenKey + "@" + lv, pool, n) : draw(seenKey, arr, n);
}
// Question types that adapt from one question (or set) to the next by their score.
const ADAPT_BY_SCORE = { cloze: 1, interactive: 1, interactiveListening: 1, interactiveSpeaking: 1 };

function endRun(finished) {
  if (!RUN) return;
  clearInterval(RUN.tick);
  if (finished && RUN.owner) RUN.owner.clear();
  RUN = null;
}

// ---------- question banks ----------
// The large banks live in bank/*.json and load only when a task needs them.
const BANKV = "4";
const BANK_FOR = { readSelect: ["words"], listenSelect: ["words"], fillBlank: ["fillBlank"], cloze: ["cloze"], interactive: ["interactive"],
  listenType: ["listen"], interactiveListening: ["listening"], writePhoto: ["writePhoto"], speakPhoto: ["writePhoto"],
  interactiveWriting: ["interactiveWriting"], writing: ["writing"], readWrite: ["writing"], readSpeak: ["readSpeak"],
  interactiveSpeaking: ["convo"], speaking: ["speaking"], listenSpeak: ["speaking"] };
const ALL_BANKS = [...new Set(Object.values(BANK_FOR).flat())];
const banks = {};
function mergeBank(name, d) {
  if (name === "words") { Object.assign(WORD_LEVEL, d.level || {}); DATA.realWords.push(...d.realWords); DATA.fakeWords.push(...d.fakeWords); }
  else if (name === "listen") for (const k of Object.keys(d)) (DATA.listenLevels[k] = DATA.listenLevels[k] || []).push(...d[k]);
  else DATA[name].push(...d);
}
function loadBank(names) {
  return Promise.all((names || []).map(n => banks[n] = banks[n] || fetch(`bank/${n}.json?v=${BANKV}`)
    .then(r => r.ok ? r.json() : null).then(d => { if (d) mergeBank(n, d); }).catch(() => {})));
}
// Runs a task once its bank is loaded. Without a connection it runs with the built-in questions.
function withBank(names, run) {
  const at = location.hash;
  const t = setTimeout(() => { if (location.hash === at && app.innerHTML.indexOf("loading-bank") < 0) app.innerHTML = `<div class="card loading-bank"><p class="meta">Loading questions…</p></div>`; }, 150);
  loadBank(names).then(() => { clearTimeout(t); if (location.hash === at) run(); });
}
const esc = s => s.replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const norm = s => s.toLowerCase().replace(/[\u2018\u2019]/g, "'").replace(/[^a-z0-9' ]/g, " ").split(/\s+/).filter(Boolean);
const wordCount = s => (s.trim().match(/\S+/g) || []).length;

function stopAll() {
  timerLabel("");
  clearInterval(timerId); timerId = null; timerLeftNow = null;
  if (recog) { recog.abort(); recog = null; }
  stopSpeech();
}
const NOT_SCORED = "Your answer couldn't be checked, so it has no score. Allow the microphone and check your connection, then try again.";
const heard = label => t => { const l = $("#live"); if (l) l.textContent = t ? label + t : "Recording…"; };
// Ends the recording without throwing it away, and gives the transcript (null = couldn't be checked).
function endRecording() {
  const r = recog; recog = null;
  stopAll();
  return r ? r.stop() : Promise.resolve(null);
}

function startTimer(seconds, onEnd, label = "for this question") {
  clearInterval(timerId);
  if (RUN) {
    RUN.timers++;
    const t = RUN.replay && RUN.replay.timer;
    if (t && t.n === RUN.timers && t.left > 0 && t.left < seconds) { seconds = t.left; RUN.replay.timer = null; }
  }
  let left = seconds;
  timerLeftNow = left;
  const el = $(".timer");
  timerLabel(label);
  const draw = () => {
    if (!el) return;
    el.textContent = `${Math.floor(left / 60)}:${String(left % 60).padStart(2, "0")}`;
    el.classList.toggle("low", left <= 10);
  };
  draw();
  timerId = setInterval(() => {
    left--; timerLeftNow = left; draw();
    if (left <= 0) { clearInterval(timerId); timerId = null; timerLeftNow = null; onEnd(); }
  }, 1000);
}
function timerLabel(t) { const l = $("#tfor"); if (l) l.textContent = t; }

// Signed in, progress is kept on this device for that profile; as a guest it lasts until the tab closes.
const STORE = ACCT.store;
try { localStorage.removeItem("etp-best"); localStorage.removeItem("etp-mock"); } catch (e) {} // clear scores saved by older versions
function getBest() { try { return JSON.parse(STORE.getItem("etp-best") || "{}"); } catch (e) { return {}; } }
function saveScore(id, pct, parts) {
  endRun(true);
  if (ADAPT_BY_SCORE[id]) adapt(id, pct);
  if (MOCK) mockRecord(pct, parts);
  else practiceRecord(id, pct);
  if (pct === null || pct === undefined) return;
  const best = getBest();
  if (best[id] === undefined || pct > best[id]) { best[id] = pct; STORE.setItem("etp-best", JSON.stringify(best)); }
}

// The task screen follows the layout of the real test: timer on top, instruction in the middle, button bar below.
const HEADS = {
  "Read and Select": "Is this a real English word?", "Fill in the Blanks": "Complete the sentence with the correct word",
  "Read and Complete": "Complete the text with the correct words", "Listen and Type": "Type what you hear",
  "Read Aloud": "Record yourself saying the statement below", "Interactive Speaking": "Listen to the question",
};
// Opens the contact form with the subject filled in, naming the task
function reportUrl(title) {
  const t = document.createElement("i"); t.innerHTML = title; // titles can hold entities such as &#39;
  return "https://hammadashraf96.github.io/?subject=" + encodeURIComponent(`Issue: English Test Practice, ${t.textContent}`) + "#contact";
}
function shell(title, inner, head) {
  const isResult = /^\s*<div class="result/.test(inner);
  const h = isResult ? title : head ?? HEADS[title] ?? title;
  document.body.classList.add("exam");
  app.innerHTML = `
    <div class="bar">
      <span class="clock"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="13" r="8"/><path d="M12 13l3-3M9 2h6"/></svg><span class="timer">0:00</span><span id="tfor"></span></span>
      <span class="progress" id="progress"></span>
      <span class="barend">${MOCK ? `<span class="mocktag">Section ${PARTS.filter(p => p.first <= MOCK.step).length} of ${PARTS.length}</span>
        <button class="exit" onclick="exitMock()">✕ Exit test</button>` : `<span class="taskname">${title}</span><a class="exit" href="#/practice" aria-label="Close and go to section practice">✕</a>`}</span>
    </div>
    <div class="stage"><div class="card">${h ? `<h2 id="head">${h}</h2>` : ""}${inner}${tipsHtml(title)}</div></div>
    <div class="foot"><span class="footleft"><span class="brand">English Test <b>Practice</b></span><a class="report" href="${reportUrl(title)}" target="_blank" rel="noopener">Report an issue</a></span><div id="dock"></div></div>`;
  if (isResult) $(".bar").classList.add("still");
  dock();
}
// Keeps the current buttons in the bottom bar, wherever the task code puts them.
function dock() {
  const bay = $("#dock"); if (!bay) return;
  const rows = [...app.querySelectorAll(".card .actions:not(.inline)")];
  if (!rows.length) return;
  const focus = document.activeElement;
  rows.slice(0, -1).forEach(r => r.remove());
  const row = rows[rows.length - 1];
  bay.replaceChildren(row);
  const go = row.querySelector("#submit");
  if (go) go.classList.toggle("idle", !!app.querySelector(".stage textarea, .stage input, .stage select"));
  if (focus && focus !== document.body && row.contains(focus)) focus.focus();
}
new MutationObserver(dock).observe(app, { childList: true, subtree: true });
["input", "change", "click"].forEach(ev => app.addEventListener(ev, e => {
  if (e.target.closest(".stage") && e.target.matches("input, textarea, select, .hl span")) { const go = $("#submit"); if (go) go.classList.remove("idle"); }
}));
// Moves to the next gap when one is full, and back on Backspace.
function letterBoxes() {
  const list = [...app.querySelectorAll(".cloze input")];
  list.forEach((inp, i) => {
    inp.addEventListener("input", () => { if (inp.value.length >= inp.maxLength && list[i + 1]) list[i + 1].focus(); });
    inp.addEventListener("keydown", e => { if (e.key === "Backspace" && !inp.value && list[i - 1]) { e.preventDefault(); list[i - 1].focus(); } });
  });
}
const SPK = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`;
const WAVEBAR = `<span class="wavebar">${[3, 4, 6, 8, 11, 16, 24, 18, 26, 18, 24, 16, 11, 8, 6, 4, 3].map(h => `<i style="height:${h}px"></i>`).join("")}</span>`;
const cells = t => [...t].map(c => `<i>${esc(c)}</i>`).join("");
const gapWord = (given, missing, attrs) => `<span class="gapword">${cells(given)}<input ${attrs} maxlength="${missing}" style="--n:${missing}" aria-label="${missing} missing letters" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false"></span>`;
function tipsHtml(title) {
  const t = DATA.tips[title];
  if (MOCK || !t) return "";
  return `<details class="tips"><summary>How to score higher</summary><ul>${t.tips.map(x => `<li>${esc(x)}</li>`).join("")}</ul>
    ${t.phrases ? `<p class="meta"><b>Useful phrases:</b> ${t.phrases.map(esc).join(" · ")}</p>` : ""}
    ${t.link ? `<p class="meta">Full lesson: <a href="${LUKE(t.link)}" target="_blank" rel="noopener">Teacher Luke on YouTube ↗</a></p>` : ""}</details>`;
}

function resultBox(pct, extra = "") {
  const cls = pct >= 70 ? "good" : pct < 40 ? "bad" : "";
  return `<div class="result ${cls}"><b>Score: ${pct}%</b>${extra ? "<br>" + extra : ""}</div>`;
}

// Word-level comparison of what the user typed/said against the target.
// "I'd" and "I would" are both right, and so are US and UK spellings.
const UK = { theatre: "theater", cancelled: "canceled", summarise: "summarize", colour: "color", favourite: "favorite", neighbour: "neighbor", neighbours: "neighbors", humour: "humor", programme: "program", centre: "center", organise: "organize", organised: "organized", criticised: "criticized", apologised: "apologized", travelled: "traveled", canceled: "cancelled", behaviour: "behavior", metre: "meter", jewellery: "jewelry" };
function expand(words, d, s) {
  return words.flatMap(w => {
    if (w === "won't") return ["will", "not"]; if (w === "can't" || w === "cannot") return ["can", "not"];
    const m = w.match(/^(.+?)(n't|'re|'ve|'ll|'m|'d|'s)$/);
    if (!m) return [w];
    if (m[2] === "'s" && !/^(it|he|she|that|there|what|who|where|how|let)$/.test(m[1])) return [w];
    return [m[1], { "n't": "not", "'re": "are", "'ve": "have", "'ll": "will", "'m": "am", "'d": d, "'s": m[1] === "let" ? "us" : s }[m[2]]];
  });
}
function diffWords(target, typed) {
  const us = a => a.map(w => UK[w] || w), t = us(norm(target)), u = us(norm(typed));
  let best = diffTokens(t, u);
  if (best.pct < 100) for (const d of ["would", "had"]) for (const s of ["is", "has"]) {
    const r = diffTokens(expand(t, d, s), expand(u, d, s));
    if (r.pct === 100) best = r;
  }
  return best;
}
function diffTokens(t, u) {
  const dp = Array.from({ length: t.length + 1 }, () => Array(u.length + 1).fill(0));
  for (let i = t.length - 1; i >= 0; i--)
    for (let j = u.length - 1; j >= 0; j--)
      dp[i][j] = t[i] === u[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
  let i = 0, j = 0, html = [];
  const missing = [], extra = [];
  while (i < t.length || j < u.length) {
    if (i < t.length && j < u.length && t[i] === u[j]) { html.push(`<span class="ok">${esc(t[i])}</span>`); i++; j++; }
    else if (j < u.length && (i >= t.length || dp[i][j + 1] >= dp[i + 1][j])) { html.push(`<span class="no">${esc(u[j])}</span>`); extra.push(u[j]); j++; }
    else { html.push(`<span class="add">${esc(t[i])}</span>`); missing.push(t[i]); i++; }
  }
  // A mistyped word costs less than a missing one, as in the test.
  let near = 0;
  missing.forEach(m => { const k = m.length < 4 ? -1 : extra.findIndex(x => editDistance(m, x) <= (m.length >= 7 ? 2 : 1)); if (k >= 0) { near += 0.75; extra.splice(k, 1); } });
  return { pct: Math.round((2 * (dp[0][0] + near)) / (t.length + u.length || 1) * 100), html: `<div class="diff">${html.join(" ")}</div>` };
}

// ---------- Pages and navigation ----------
const ic = d => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
const IC = {
  book: ic('<path d="M12 6.5C10 4.8 7 4.5 3.5 4.8v13.4c3.5-.3 6.500 0 8.500 1.800 2-1.800 5-2.100 8.500-1.800V4.800C17 4.500 14 4.800 12 6.500zM12 6.500V20"/>'),
  ears: ic('<path d="M4 15v-2.500a8 8 0 0 1 16 0V15"/><rect x="3" y="14" width="4.500" height="6.500" rx="2"/><rect x="16.500" y="14" width="4.500" height="6.500" rx="2"/>'),
  pen: ic('<path d="M4 20l1-4.500L16.500 4l3.500 3.500L8.500 19zM14 6.500l3.500 3.500"/>'),
  mic: ic('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.500 11.500a6.500 6.500 0 0 0 13 0M12 18v3"/>'),
  sound: ic('<path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM15.500 9a4.200 4.200 0 0 1 0 6M18.200 6.500a8 8 0 0 1 0 11"/>'),
  plus: ic('<path d="M12 5v14M5 12h14"/>'), down: ic('<path d="M7 10l5 5 5-5"/>'),
};
const person = (shirt, hair) => `<svg class="person" viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" fill="#dfe7f2"/><path d="M7 40c0-8 5.500-12.500 13-12.500S33 32 33 40z" fill="${shirt}"/><circle cx="20" cy="18" r="7.500" fill="#d9a27c"/><path d="M12 18c-.800-7 3-10.500 8-10.500s8.800 3.500 8 10.500c-1.500-3.500-4-4.800-8-4.800s-6.500 1.300-8 4.800z" fill="${hair}"/></svg>`;
const ICON = { Reading: IC.book, Listening: IC.ears, Writing: IC.pen, Speaking: IC.mic, "Extra practice (older task formats)": IC.plus };
// A torn paper edge, the same on every visit
const TORN = (() => {
  let s = 7, y = 18, d = "M0 34 L0 18";
  for (let x = 0; x <= 1440; x += 12) { s = (s * 1103515245 + 12345) % 2147483648; y += (s / 2147483648 - .5) * 9 + (17 - y) * .12; d += ` L${x} ${y.toFixed(1)}`; }
  return cls => `<svg class="torn ${cls}" viewBox="0 0 1440 34" preserveAspectRatio="none" aria-hidden="true"><path d="${d} L1440 34 Z"/></svg>`;
})();
function go(h) { if (location.hash === h) route(); else location.hash = h; }
function home() { go("#/"); }
const grammarTotal = () => GRAMMAR.reduce((n, d) => n + d.cards.length, 0);
const taskCount = () => SECTIONS.slice(0, 4).reduce((n, g) => n + g.items.length, 0);
function findTask(id) { for (const g of SECTIONS) for (const s of g.items) if (s.id === id) return s; return null; }

function buildMenu() {
  const groups = SECTIONS.slice(0, 4);
  $("#menu").innerHTML = `
    <li><a data-k="mock" href="#/mock">Mock test</a></li>
    <li class="dd"><a data-k="practice" href="#/practice">Section practice ${IC.down}</a>
      <div class="drop">${groups.map(g => `<a href="#/practice/${g.group.toLowerCase()}">${ICON[g.group]} ${g.group}</a>`).join("")}<a href="#/practice">All sections</a></div></li>
    <li class="dd"><a data-k="types" href="#/practice">Question types ${IC.down}</a>
      <div class="drop wide">${groups.map(g => `<div><h5>${g.group}</h5>${g.items.map(t => `<a href="#/task/${t.id}">${t.name}</a>`).join("")}</div>`).join("")}</div></li>
    <li><a data-k="grammar" href="#/grammar">Grammar</a></li>
    <li><a data-k="progress" href="#/progress">My progress</a></li>
    <li><a data-k="account" href="#/account" class="acct">${ACCT.current() ? `${IC.user || ""}${esc(ACCT.current().name)}` : "Sign in"}</a></li>`;
  $("#menu").onclick = e => { if (e.target.closest("a")) document.body.classList.remove("menu-open"); };
}
function setActive(path) {
  const key = path.startsWith("/task") ? "types" : (path.split("/")[1] || "home");
  document.querySelectorAll("#menu > li > a").forEach(a => a.classList.toggle("active", a.dataset.k === key));
}
function page(cls, html) {
  document.body.className = cls;
  app.className = cls === "landing" ? "" : "wrap";
  app.innerHTML = html;
  window.scrollTo(0, 0);
}
function taskMode() { document.body.className = "task"; app.className = "wrap"; window.scrollTo(0, 0); }

function route() {
  const path = (location.hash.slice(1) || "/").replace(/\/+$/, "") || "/";
  if (MOCK && path !== "/mock") {
    const where = ACCT.current() ? "You can continue it later from the Mock test page." : "You can continue it from the Mock test page until you close this tab. Sign in to keep it longer.";
    if (!confirm("Leave the mock test? It's saved. " + where)) { history.replaceState(null, "", "#/mock"); return; }
    snapNow(); endRun(false);
    MOCK = null;
  }
  snapNow(); endRun(false);
  stopAll();
  setActive(path);
  document.body.classList.remove("menu-open");
  const [, a, b] = path.split("/");
  if (a === "practice") return practicePage(b);
  if (a === "task" && findTask(b)) { taskMode(); return withBank(BANK_FOR[b], () => runPracticeTask(b, findTask(b).run)); }
  if (a === "grammar" && b && GRAMMAR.some(d => d.id === b)) { taskMode(); return grammarDeck(b); }
  if (a === "grammar") return grammarPage();
  if (a === "progress") return progressPage();
  if (a === "account") return accountPage();
  if (a === "mock") { taskMode(); return startMock(); }
  if (a === "credits") { page("plain", ""); return withBank(["writePhoto"], credits); }
  landing();
}

// Six words to try on the home page. Nothing is saved or scored.
function tryRound() {
  const deck = $("#deck"), msg = $("#trymsg"), again = $("#tryagain"); if (!deck) return;
  const short = list => list.filter(w => w.length < 10);
  const items = shuffle([...pick(short(DATA.realWords), 3).map(w => ({ w, real: true })), ...pick(short(DATA.fakeWords), 3).map(w => ({ w, real: false }))]);
  let found = 0, wrong = 0;
  msg.textContent = "Three are real. Three are made up.";
  again.hidden = true;
  deck.innerHTML = items.map((it, i) => `<button class="wcard" data-i="${i}">${esc(it.w)}</button>`).join("");
  deck.querySelectorAll("button").forEach(b => b.onclick = () => {
    const it = items[+b.dataset.i];
    b.disabled = true; b.classList.add(it.real ? "yes" : "no");
    it.real ? found++ : wrong++;
    msg.textContent = it.real ? `“${it.w}” is a real word.` : `“${it.w}” is made up.`;
    if (found < 3) return;
    deck.querySelectorAll("button").forEach(x => x.disabled = true);
    msg.textContent = wrong ? `You found all three, with ${wrong} wrong ${wrong > 1 ? "picks" : "pick"}.` : "All three, with no wrong picks.";
    again.hidden = false;
  });
}
// The line drawing loads only when the mock test section is close to the screen
function drawFigure() {
  const el = $("#figure"); if (!el || !("IntersectionObserver" in window)) return;
  const seen = new IntersectionObserver(async ([e]) => {
    if (!e.isIntersecting) return;
    seen.disconnect();
    try { const { riffle } = await import("./vendor/hairline.js"); if (el.isConnected) riffle(el, { play: true, theme: "dark", label: "A deck of question cards. Move over it, or use the arrow keys, to lift one." }); } catch (e) { el.remove(); }
  }, { rootMargin: "300px" });
  seen.observe(el);
}

function landing() {
  const groups = SECTIONS.slice(0, 4);
  page("landing", `
    <section class="hero">
      <div class="heroin">
        <div>
          <h1>Practice every task before test day</h1>
          <p class="lead">All ${taskCount()} question types in today's English proficiency test, with the same kind of timers. Take the full mock test for an estimated score from 10 to 160.</p>
          <div class="cta">
            <a class="bigbtn primary" href="#/mock">Take a mock test</a>
            <a class="bigbtn" href="#/practice">Practice by section</a>
          </div>
          <p class="fine">Free, with no account required. An optional on-device profile saves your progress.</p>
        </div>
        <div class="try">
          <h2>Pick the real English words</h2>
          <p>This is Read and Select, the first task in the test.</p>
          <div class="deck" id="deck"></div>
          <div class="tryend"><p id="trymsg" role="status"></p><button class="bigbtn small" id="tryagain" hidden>Six more</button></div>
        </div>
      </div>
    </section>
    ${TORN("")}
    <section class="mockband">
      <div class="wrapin">
        <div>
          <h2>About an hour, start to finish</h2>
          <p>The mock test runs through all eight sections in order, with no pauses. Use it to find your weak skill, practice that, then take it again.</p>
          <ol class="parts">${PARTS.map(p => `<li>${p.name}</li>`).join("")}</ol>
          <a class="bigbtn primary" href="#/mock">Take a mock test</a>
        </div>
        <div class="figure" id="figure"></div>
      </div>
    </section>
    ${TORN("down")}
    <section class="types">
      <div class="wrapin">
        <h2>Work on one question type</h2>
        <p class="sub">Open any of them on its own. Each round draws from the question bank again.</p>
        ${groups.map(g => `<div class="skillrow"><h3>${ICON[g.group]} ${g.group}</h3><div>${g.items.map(t => `<a href="#/task/${t.id}"><b>${t.name}</b><small>${t.desc}</small></a>`).join("")}</div></div>`).join("")}
      </div>
    </section>
    <section class="scores">
      <div class="wrapin">
        <div><h2>What you see at the end</h2><p>The scores are estimates from this site, made to show you what to work on. They are not official results.</p></div>
        <dl>
          <div><dt>Overall</dt><dd>One estimated score from 10 to 160, with a rough CEFR level.</dd></div>
          <div><dt>Four skills</dt><dd>${Object.values(SKILLS).join(", ")}.</dd></div>
          <div><dt>Combined scores</dt><dd>${Object.keys(COMBINED).join(", ")}.</dd></div>
          <div><dt>Feedback</dt><dd>Writing and speaking answers are checked against a rubric, with tips on what to fix.</dd></div>
          <div><dt>Your progress</dt><dd>Guest progress lasts for this tab. An optional on-device profile saves progress in this browser.</dd></div>
        </dl>
      </div>
    </section>
    <section class="more">
      <div class="wrapin twocol">
        <div>
          <h2>Fix the grammar that costs you points</h2>
          <p>${grammarTotal()} questions in ${GRAMMAR.length} topics, ten at a time, with the answer after each one.</p>
          <ul class="topics">${GRAMMAR.filter(d => !/p\d/.test(d.topic)).slice(0, 9).map(d => `<li><a href="#/grammar/${d.id}">${esc(prettyTopic(d.topic))}</a></li>`).join("")}</ul>
          <a class="bigbtn small" href="#/grammar">See all topics</a>
        </div>
        <div>
          <h3>Check with the official test</h3>
          <p>The test maker has free practice tests with an estimated score. Take one before test day to confirm your level.</p>
          <a class="bigbtn small" href="https://englishtest.duolingo.com" target="_blank" rel="noopener">Open official practice</a>
        </div>
      </div>
    </section>`);
  $("#tryagain").onclick = () => { tryRound(); $("#deck button").focus(); };
  tryRound(); drawFigure();
}

// Section filter. The dark pill slides from the last choice to the new one.
const groupKey = g => g.group.toLowerCase().split(" ")[0];
let pillFrom = null;
function pills(now) {
  const all = [["", "All"], ...SECTIONS.map(g => [groupKey(g), g.group.split(" ")[0]])];
  return `<nav class="pills" id="pills" aria-label="Sections"><span class="pill" aria-hidden="true"></span>${all.map(([k, n]) => `<a href="#/practice${k ? "/" + k : ""}" ${k === now ? 'aria-current="page"' : ""}>${n}</a>`).join("")}</nav>`;
}
function placePill() {
  const row = $("#pills"), on = row.querySelector("[aria-current]"), pill = row.querySelector(".pill");
  const to = x => { pill.style.transform = `translateX(${x.left}px)`; pill.style.width = x.width + "px"; };
  const end = { left: on.offsetLeft, width: on.offsetWidth };
  pill.style.transition = "none"; to(pillFrom || end); void pill.offsetWidth; pill.style.transition = ""; to(end);
  pillFrom = end;
  row.scrollLeft = on.offsetLeft - (row.clientWidth - on.offsetWidth) / 2;
}
window.addEventListener("resize", () => { if ($("#pills")) { pillFrom = null; placePill(); } });
document.fonts?.ready.then(() => { if ($("#pills")) { pillFrom = null; placePill(); } });

// ---------- practice sessions ----------
// Each profile can keep several practice sessions. A session records its attempts and the task left
// unfinished, so it can be continued exactly where it was left, or started again.
function getPractice() {
  let p; try { p = JSON.parse(STORE.getItem("etp-practice")); } catch (e) { p = null; }
  if (!p || !Array.isArray(p.list) || !p.list.length) p = { cur: "", list: [] };
  if (!p.list.some(x => x.id === p.cur)) {
    if (!p.list.length) p.list.push({ id: Date.now().toString(36), name: "Practice 1", created: new Date().toISOString(), attempts: [], snap: null });
    p.cur = p.list[0].id;
  }
  return p;
}
const savePractice = p => STORE.setItem("etp-practice", JSON.stringify(p));
const curPractice = p => p.list.find(x => x.id === p.cur);
function practiceOwner(task) {
  return {
    save: snap => { const p = getPractice(), c = curPractice(p); c.snap = { task, at: new Date().toISOString(), ...snap }; savePractice(p); },
    clear: () => { const p = getPractice(), c = curPractice(p); if (c.snap && c.snap.task === task) { c.snap = null; savePractice(p); } },
  };
}
function practiceRecord(id, pct) {
  if (pct === null || pct === undefined) return;
  const p = getPractice(), c = curPractice(p);
  c.attempts.push({ t: id, p: pct, d: new Date().toISOString() });
  c.updated = new Date().toISOString();
  savePractice(p);
}
function newPractice() {
  const p = getPractice(), name = prompt("Name this practice session:", `Practice ${p.list.length + 1}`);
  if (name === null) return;
  const id = Date.now().toString(36);
  p.list.unshift({ id, name: name.trim().slice(0, 40) || `Practice ${p.list.length + 1}`, created: new Date().toISOString(), attempts: [], snap: null });
  p.cur = id; savePractice(p); route();
}
function switchPractice(id) { const p = getPractice(); p.cur = id; savePractice(p); route(); }
function deletePractice(id) {
  const p = getPractice(); if (p.list.length < 2 || !confirm("Delete this practice session and its history?")) return;
  p.list = p.list.filter(x => x.id !== id); savePractice(p); route();
}
let PRACTICE_RESUME = null; // set by "Continue where I left off"
function resumePractice(exact) {
  const c = curPractice(getPractice()); if (!c.snap) return;
  PRACTICE_RESUME = exact ? c.snap : null;
  if (!exact) practiceOwner(c.snap.task).clear();
  openSection(c.snap.task);
}
// Starts a practice task inside the current session.
function runPracticeTask(id, run) {
  const snap = PRACTICE_RESUME && PRACTICE_RESUME.task === id ? PRACTICE_RESUME : null;
  PRACTICE_RESUME = null;
  beginRun(practiceOwner(id), snap);
  run();
}
function practicePanel() {
  const p = getPractice(), c = curPractice(p), t = c.snap && findTask(c.snap.task);
  const today = c.attempts.filter(a => a.d.slice(0, 10) === new Date().toISOString().slice(0, 10)).length;
  return `<div class="card session">
    <div class="sessrow"><div><small class="meta">Practice session</small>
      <select aria-label="Switch practice session" onchange="switchPractice(this.value)">${p.list.map(x => `<option value="${x.id}"${x.id === p.cur ? " selected" : ""}>${esc(x.name)}</option>`).join("")}</select>
      <span class="meta">${c.attempts.length} tasks done${today ? `, ${today} today` : ""} · started ${when(c.created)}</span></div>
      <div class="actions"><button class="btn ghost" onclick="newPractice()">New session</button>${p.list.length > 1 ? `<button class="btn ghost" onclick="deletePractice('${c.id}')">Delete</button>` : ""}</div></div>
    ${t ? `<div class="sessrow unfinished"><span>Unfinished: <b>${t.name}</b> (saved ${when(c.snap.at)})</span>
      <div class="actions"><button class="btn" onclick="resumePractice(true)">Continue where I left off</button><button class="btn ghost" onclick="resumePractice(false)">Start it again</button></div></div>` : ""}
    ${ACCT.current() ? "" : `<p class="meta"><a href="#/account">Sign in</a> to keep your sessions and never see the same question twice, even on another day. As a guest, everything is kept until you close this tab.</p>`}
  </div>`;
}

// ---------- account page ----------
function accountPage(msg) {
  const me = ACCT.current(), list = ACCT.profiles();
  const note = `<p class="meta">Profiles are saved only in this browser on this device. Nothing is sent to a server, and there are no passwords to recover. To use another device or browser, download a backup here and restore it there. Clearing your browser's data deletes profiles, so keep a backup. A PIN only stops other people on this computer from opening your profile.</p>`;
  if (me) {
    const p = getPractice(), mocks = getOpenMocks(), done = getMockHistory().length;
    page("plain", `<div class="pagehead"><h1>${esc(me.name)}</h1><p class="sub">Signed in on this device since ${when(me.created)}.</p></div>
      ${msg ? `<div class="result good">${msg}</div>` : ""}
      <div class="card"><h2>Your saved work</h2>
        <ul class="checklist"><li>${p.list.length} practice session${p.list.length === 1 ? "" : "s"}, ${p.list.reduce((n, x) => n + x.attempts.length, 0)} tasks done</li>
        <li>${mocks.length} unfinished and ${done} finished mock test${done === 1 ? "" : "s"}</li>
        <li>Questions you've seen are skipped until you've been through the whole bank</li></ul>
        <div class="actions"><a class="btn" href="#/practice">Practice</a><a class="btn ghost" href="#/mock">Mock test</a><a class="btn ghost" href="#/progress">My progress</a></div></div>
      <div class="card"><h2>Backup and account</h2>
        <p class="meta">Storage used by this site in this browser: about ${ACCT.usedKB()} KB of roughly 5,000 KB.</p>
        <div class="actions"><button class="btn" onclick="downloadBackup()">Download backup</button><button class="btn ghost" onclick="ACCT.signOut();buildMenu();accountPage()">Sign out</button>
        <button class="btn ghost danger" onclick="deleteProfile()">Delete profile</button></div>${note}</div>`);
    return;
  }
  page("plain", `<div class="pagehead"><h1>Sign in</h1><p class="sub">Keep your progress, run several mock tests and practice sessions, and continue them another day without seeing the same question twice.</p></div>
    ${msg ? `<div class="result bad">${msg}</div>` : ""}
    ${list.length ? `<div class="card"><h2>Profiles on this device</h2><div class="profiles">${list.map(p => `
      <form class="prof" onsubmit="event.preventDefault();signInProfile('${p.id}', this)"><b>${esc(p.name)}</b>
        ${p.pin ? `<input name="pin" type="password" inputmode="numeric" autocomplete="off" placeholder="PIN" aria-label="PIN for ${esc(p.name)}" maxlength="8">` : ""}
        <button class="btn">Sign in</button></form>`).join("")}</div></div>` : ""}
    <div class="card"><h2>Create a profile</h2>
      <form onsubmit="event.preventDefault();createProfile(this)" class="newprof">
        <label>Name <input name="name" maxlength="40" required autocomplete="nickname"></label>
        <label>PIN (optional, 4 to 8 digits) <input name="pin" type="password" inputmode="numeric" maxlength="8" autocomplete="new-password"></label>
        <div class="actions"><button class="btn">Create and sign in</button></div></form></div>
    <div class="card"><h2>Restore a backup</h2><p class="meta">Use a backup file you downloaded from this site, for example on another device.</p>
      <input type="file" accept=".json,application/json" onchange="restoreBackup(this.files[0])" aria-label="Backup file"></div>
    ${note}`);
}
async function createProfile(form) {
  try {
    const hadGuest = STORE.getItem("etp-practice") || STORE.getItem("etp-best") || STORE.getItem("etp-mocks"), guest = {};
    if (hadGuest) for (const k of ["etp-best", "etp-mock", "etp-mocks", "etp-practice", "etp-seen"]) guest[k] = STORE.getItem(k);
    await ACCT.create(form.name.value, form.pin.value);
    // Bring along what the guest did in this tab.
    for (const [k, v] of Object.entries(guest)) if (v) STORE.setItem(k, v);
    buildMenu(); accountPage("Profile created. Your progress is now kept on this device.");
  } catch (e) { accountPage(e.message); }
}
async function signInProfile(id, form) {
  const ok = await ACCT.signIn(id, form.pin ? form.pin.value : "");
  if (!ok) return accountPage("That PIN isn't right.");
  buildMenu(); accountPage("Welcome back.");
}
function downloadBackup() {
  const b = ACCT.backup(); if (!b) return;
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([JSON.stringify(b)], { type: "application/json" }));
  a.download = `english-test-practice-${b.profile.name.replace(/[^a-z0-9]+/gi, "-").toLowerCase()}-${b.saved.slice(0, 10)}.json`;
  a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}
function restoreBackup(file) {
  if (!file) return;
  file.text().then(t => {
    const p = ACCT.restore(JSON.parse(t));
    accountPage(`Restored "${p.name}". Sign in below to use it.`);
  }).catch(e => accountPage(e.message && !/JSON/.test(e.message) ? e.message : "That file couldn't be read as a backup."));
}
function deleteProfile() {
  const me = ACCT.current(); if (!me) return;
  if (!confirm(`Delete the profile "${me.name}" and all its progress from this device? This can't be undone. Download a backup first if you might want it later.`)) return;
  ACCT.remove(me.id); buildMenu(); accountPage();
}

function practicePage(focus) {
  const best = getBest();
  const match = focus ? SECTIONS.filter(g => groupKey(g) === focus) : [];
  const groups = match.length ? match : SECTIONS;
  page("plain", `
    <div class="pagehead"><h1>Section practice</h1>
      <p class="sub">Pick a question type. Every attempt draws questions you haven't seen yet.</p></div>
    ${practicePanel()}
    ${pills(match.length ? focus : "")}
    ${groups.map(g => `
      <h2 class="group">${ICON[g.group] || ""} ${g.group}</h2>
      <div class="grid">
        ${g.items.map(s => `
          <a class="tile" href="#/task/${s.id}">
            <b>${s.name}</b><small>${s.desc}</small>
            ${best[s.id] !== undefined ? `<div class="best">Best: ${best[s.id]}%</div>` : ""}
          </a>`).join("")}
      </div>`).join("")}`);
  placePill();
}

function grammarPage() {
  const best = getBest();
  page("plain", `
    <div class="pagehead"><h1>Grammar</h1><p class="sub">${grammarTotal()} questions in ${GRAMMAR.length} topics. Each round is 10 random questions with instant feedback.</p></div>
    <div class="grid">
      ${GRAMMAR.map(d => `
        <a class="tile" href="#/grammar/${d.id}">
          <b>${esc(prettyTopic(d.topic))}</b><small>${d.cards.length} questions</small>
          ${best["g-" + d.id] !== undefined ? `<div class="best">Best: ${best["g-" + d.id]}%</div>` : ""}
        </a>`).join("")}
    </div>
    <p class="meta" style="margin-top:18px">Grammar exercises adapted from <a href="https://github.com/Areso/English-exercises" target="_blank" rel="noopener">English-exercises</a> by Areso (AGPL-3.0).</p>`);
}

const onScale = v => v === null || v === undefined ? 0 : (v - 10) / 1.5; // 10–160 as a share of the scale
const bar = pct => `<div class="meter"><i style="width:${pct}%"></i></div>`;
const shortDate = d => new Date(d + "T00:00").toLocaleDateString("en-US", { month: "short", day: "numeric" });
// The skill to work on next: the lowest one, or nothing when no skill is lower than the rest
function lowSkill(skills) {
  const have = Object.entries(skills || {}).filter(([, v]) => typeof v === "number").sort((a, b) => a[1] - b[1]);
  return have.length > 1 && have[0][1] < have[1][1] ? have[0][0] : "";
}

function progressPage() {
  const best = getBest();
  const total = SECTIONS.slice(0, 4).flatMap(g => g.items), tried = total.filter(s => best[s.id] !== undefined).length;
  page("plain", `
    <div class="pagehead"><h1>My progress</h1><p class="sub">Guest progress lasts for this tab. With an on-device profile, progress is saved in this browser; nothing is sent to a server.</p></div>
    ${mockPanel()}
    <h2 class="group">Best score by question type</h2>
    <p class="sub">${tried ? `You have tried ${tried} of ${total.length} question types.` : "Nothing tried yet. Pick any question type to start."}</p>
    <div class="bests">${SECTIONS.map(g => `
      <section class="card"><h3>${ICON[g.group]} ${g.group}</h3>${g.items.map(s => { const v = best[s.id];
        return `<a class="bestrow" href="#/task/${s.id}"><span>${s.name}</span>${v === undefined ? "<small>Not tried</small>" : `<b>${v}%</b>`}${bar(v || 0)}</a>`; }).join("")}</section>`).join("")}</div>
    <div class="actions"><button class="btn ghost" onclick="if(confirm('Clear all saved scores and mock test results?')){STORE.removeItem('etp-best');STORE.removeItem('etp-mock');progressPage();}">Reset all progress</button></div>`);
  const cols = [...app.querySelectorAll(".col")];
  const pickMock = b => { cols.forEach(c => c.setAttribute("aria-pressed", c === b)); $("#mockside").innerHTML = mockSide(getMockHistory()[+b.dataset.i]); };
  cols.forEach(b => b.onclick = () => pickMock(b));
  const chart = $(".cols"); if (chart) chart.scrollLeft = chart.scrollWidth;
}
// Mock test history: one column for each test. Choosing a column shows that test's skills.
function mockPanel() {
  const h = getMockHistory();
  if (!h.length) return `<section class="card nomock"><div><h2>Take your first mock test</h2><p>It takes about an hour. Your overall score and all four skills will show here.</p></div><a class="bigbtn primary" href="#/mock">Take a mock test</a></section>`;
  const [now, prev] = h, diff = prev && prev.overall !== null ? now.overall - prev.overall : null;
  const note = diff === null ? "Your first mock test." : diff > 0 ? `Up ${diff} from the test before.` : diff < 0 ? `Down ${-diff} from the test before.` : "The same as the test before.";
  return `<section class="mocks">
    <div class="card"><h2>Latest mock test</h2>
      <p class="now"><b>${now.overall}</b> out of 160</p><p class="meta">${note}${h.length > 1 ? ` Your best is ${Math.max(...h.map(r => r.overall))}.` : ""}</p>
      <div class="cols" role="group" aria-label="Mock test scores, oldest first">${h.slice(0, 12).map((r, i) => `<button class="col" data-i="${i}" aria-pressed="${i === 0}" aria-label="${shortDate(r.date)}, score ${r.overall}. Show skills"><b>${r.overall}</b><i style="height:${Math.max(3, onScale(r.overall))}%"></i><span>${shortDate(r.date)}</span></button>`).reverse().join("")}</div>
    </div>
    <div class="card" id="mockside" aria-live="polite">${mockSide(now)}</div>
  </section>`;
}
function mockSide(r) {
  const row = (n, v) => `<div class="bestrow"><span>${n}</span><b>${v ?? "No score"}</b>${bar(onScale(v))}</div>`, low = lowSkill(r.skills);
  return `<h2>Skills</h2><p class="meta">Test on ${shortDate(r.date)}, scored ${r.overall}</p>
    ${Object.values(SKILLS).map(k => row(k, (r.skills || {})[k])).join("")}
    ${r.combined ? `<p class="meta combined">Combined: ${Object.entries(r.combined).map(([k, v]) => `${k} ${v ?? "no score"}`).join(", ")}.</p>` : ""}
    ${low ? `<a class="bigbtn small" href="#/practice/${low.toLowerCase()}">Practice ${low}</a>` : ""}`;
}

function openSection(id) {
  if (location.hash !== "#/task/" + id) { location.hash = "#/task/" + id; return; }
  stopAll();
  const t = findTask(id); if (t) { withBank(BANK_FOR[id], () => runPracticeTask(id, t.run)); window.scrollTo(0, 0); }
}

// ---------- Read and Select ----------
function wordSelectRound(id, title, instructions, seconds, count, audio) {
  const nReal = Math.floor(count / 2) + Math.floor(Math.random() * 3) - 1;
  const items = shuffle([
    ...draw("real", DATA.realWords, nReal).map(w => ({ w, real: true })),
    ...draw("fake", DATA.fakeWords, count - nReal).map(w => ({ w, real: false })),
  ]);
  shell(title, `
    <p class="meta">${instructions}</p>
    <div class="words">${items.map((it, i) => `
      <button class="word" data-i="${i}">${audio ? `${IC.sound} ${i + 1}` : esc(it.w)}</button>`).join("")}
    </div>
    <div class="actions"><button class="btn" id="submit">Submit</button></div>
    <div id="out"></div>`);
  const sel = new Set();
  app.querySelectorAll(".word").forEach(b => b.onclick = () => {
    const i = +b.dataset.i;
    if (audio) speak(items[i].w);
    if (done) return;
    sel.has(i) ? sel.delete(i) : sel.add(i);
    b.classList.toggle("on");
  });
  let done = false;
  const finish = () => {
    if (done) return; done = true; stopAll();
    let correct = 0;
    app.querySelectorAll(".word").forEach(b => {
      const i = +b.dataset.i, it = items[i], s = sel.has(i);
      b.classList.remove("on");
      if (audio) b.textContent = it.w;
      if (s && it.real) { b.classList.add("good"); correct++; }
      else if (s && !it.real) b.classList.add("bad");
      else if (!s && it.real) b.classList.add("miss");
      else correct++;
    });
    const pct = Math.round(correct / items.length * 100);
    saveScore(id, pct);
    $("#submit").disabled = true;
    $("#out").innerHTML = resultBox(pct, "Green = real word you picked. Red = not a real word. Dashed = real word you missed.") +
      `<div class="actions"><button class="btn" onclick="openSection('${id}')">New set</button></div>`;
  };
  $("#submit").onclick = finish;
  startTimer(seconds, finish);
}
function listenSelect() { wordSelectRound("listenSelect", "Listen and Select", "Click a button to hear the word (you can replay it). Select all the buttons that say a <b>real English word</b>.", 90, 15, true); }

// ---------- Fill in the Blanks (C-test) ----------
function cloze() {
  const { title, text } = drawAdaptive("cloze", DATA.cloze, 1)[0];
  // The title, first sentence and last sentence stay whole. Names, one-letter words, contractions and
  // hyphenated words are never blanked, as in the official handbook.
  const sents = text.match(/[^.!?]+[.!?]+\s*/g);
  const first = sents[0], last = sents[sents.length - 1], middle = sents.slice(1, -1).join("");
  const blanks = [];
  let gap = false, newSentence = true;
  const html = middle.split(/([A-Za-z]+(?:['\u2019-][A-Za-z]+)*)/).map(tok => {
    if (!/^[A-Za-z]/.test(tok)) { if (/[.!?]/.test(tok)) newSentence = true; return esc(tok); }
    const name = !newSentence && /^[A-Z]/.test(tok), known = /^(Marta|Daniel)$/.test(tok);
    newSentence = false;
    if (gap || tok.length < 2 || /['\u2019-]/.test(tok) || name || known || blanks.length >= 20) { gap = false; return esc(tok); }
    gap = true;
    const keep = Math.ceil(tok.length / 2), missing = tok.slice(keep);
    blanks.push(missing);
    return gapWord(tok.slice(0, keep), missing.length, `data-b="${blanks.length - 1}"`);
  }).join("");
  shell("Read and Complete", `
    <div class="cloze"><h3>${esc(title)}</h3>${esc(first)}${html}${esc(last)}</div>
    <div class="actions"><button class="btn" id="submit">Submit</button></div>
    <div id="out"></div>`);
  letterBoxes(); $(".cloze input").focus();
  let done = false;
  const finish = () => {
    if (done) return; done = true; stopAll();
    let correct = 0;
    app.querySelectorAll(".cloze input").forEach(inp => {
      const ans = blanks[+inp.dataset.b];
      inp.disabled = true;
      if (inp.value.trim().toLowerCase() === ans.toLowerCase()) { inp.classList.add("good"); correct++; }
      else { inp.classList.add("bad"); inp.insertAdjacentHTML("afterend", `<span class="fix">${esc(ans)}</span>`); }
    });
    const pct = Math.round(correct / blanks.length * 100);
    saveScore("cloze", pct);
    $("#submit").disabled = true;
    $("#out").innerHTML = resultBox(pct, `${correct} of ${blanks.length} words correct.`) +
      `<div class="actions"><button class="btn" onclick="openSection('cloze')">New passage</button></div>`;
  };
  $("#submit").onclick = finish;
  startTimer(180, finish);
}

// ---------- Listen and Type ----------
// Draws sentences without repeats until the whole level has been heard.
const LISTEN_LEVELS = {
  test: { name: "Test style", desc: "Closest to the real test: natural speech, questions and contractions, up to 13 words" },
  easy: { name: "Easy", desc: "Everyday sentences, 11–14 words" },
  medium: { name: "Medium", desc: "Study, work and travel, 15–17 words" },
  hard: { name: "Hard", desc: "Academic sentences, up to 20 words, as long as the real test gets" },
};
function drawListen(level, n) { return draw("listen-" + level, DATA.listenLevels[level], n); }
function listenMixed(perLevel) { return ["easy", "medium", "hard"].flatMap(l => drawListen(l, perLevel)); }

function listenMenu() {
  const best = getBest();
  const tile = (id, name, desc) => `<button class="tile" onclick="listenPractice('${id}')"><b>${name}</b><small>${desc}</small>${best["listenType-" + id] !== undefined ? `<div class="best">Best: ${best["listenType-" + id]}%</div>` : ""}</button>`;
  shell("Listen and Type", `
    <p class="meta">Type each sentence you hear. Each one plays by itself once, then you can replay it 2 more times. You have 1 minute per sentence. After you answer, you can replay it as often as you like, at normal or slow speed.</p>
    <div class="grid">
      ${Object.entries(LISTEN_LEVELS).map(([id, l]) => tile(id, l.name, `${l.desc}. ${DATA.listenLevels[id].length} sentences, 10 per round.`)).join("")}
      ${tile("adaptive", "Like the real test", "8 sentences. Each one gets harder after a good answer and easier after a weak one.")}
      ${tile("mixed", "Mixed", "2 easy, 2 medium and 2 hard, getting harder as you go.")}
    </div>`, "Choose a level");
  $(".clock").style.visibility = "hidden";
}
function listenPractice(level) {
  stopAll();
  listenType(level === "adaptive" ? Array(8).fill(null) : level === "mixed" ? listenMixed(2) : drawListen(level, 10), level);
  window.scrollTo(0, 0);
}

// Punctuation inside the sentence (commas, ; : ? !), which the official guide says counts. Apostrophes are
// already checked as part of the words.
// Marks are matched by the word they follow, so a missed word doesn't also count as a punctuation slip.
function innerPunct(target, typed) {
  const marks = t => { const m = new Map(), w = t.replace(/[\u2018\u2019]/g, "'").trim().split(/\s+/);
    w.slice(0, -1).forEach(x => { const p = x.match(/[,;:?!.]+$/); if (p) m.set(x.toLowerCase().replace(/[^a-z0-9']/g, ""), p[0]); });
    return { m }; };
  const a = marks(target), b = marks(typed), out = [];
  let missing = 0, extra = 0;
  for (const [w, p] of a.m) if (b.m.get(w) !== p && typed.toLowerCase().includes(w)) missing++;
  for (const [w] of b.m) if (!a.m.has(w)) extra++;
  if (missing) out.push(`${missing === 1 ? "a" : missing} ${missing === 1 ? "mark" : "marks"} inside the sentence missing or different`);
  if (extra) out.push(`${extra === 1 ? "an extra mark" : extra + " extra marks"} inside the sentence`);
  return out;
}
// Adaptive Listen and Type: easy, medium or hard sentences by the current level; the test-style sentences
// are sorted into the same levels by length.
function listenPool(lv) {
  const band = n => n <= 10 ? 1 : n <= 14 ? 2 : 3;
  return [...DATA.listenLevels[["easy", "medium", "hard"][lv - 1]], ...DATA.listenLevels.test.filter(x => band(x.split(/\s+/).length) === lv)];
}
function listenType(items, level, adaptive = level === "adaptive") {
  let idx = 0, total = 0;
  const missed = [];
  const next = () => {
    if (idx >= items.length) {
      stopAll();
      const pct = Math.round(total / items.length);
      shell("Listen and Type", resultBox(pct, `Average across ${items.length} sentences.`) +
        (missed.length ? `<h3>Sentences to review</h3><table class="tbl">${missed.map((m, i) => `<tr><td><button class="btn ghost" data-m="${i}" aria-label="Play sentence">${IC.sound}</button></td><td>${esc(m.s)}</td><td><b>${m.pct}%</b></td></tr>`).join("")}</table>` : "") +
        `<div class="actions"><button class="btn" onclick="listenPractice('${level}')">New set</button><button class="btn ghost" onclick="openSection('listenType')">Change level</button></div>`);
      app.querySelectorAll("[data-m]").forEach(b => b.onclick = () => speak(missed[+b.dataset.m].s));
      $(".timer").textContent = "done";
      if (level) saveScore("listenType-" + level, pct);
      saveScore("listenType", pct);
      return;
    }
    const target = items[idx] = items[idx] || (() => { const lv = curLevel("listenType"); return draw("listen-a" + lv, listenPool(lv), 1)[0]; })();
    let plays = 2; // replays left after the automatic first play
    shell("Listen and Type", `
      <button class="playbig" id="play" aria-label="Replay the sentence">${SPK}</button>
      <div class="plays" id="plays">Replays left: 2</div>
      <div><textarea id="ans" style="min-height:150px" placeholder="Your response" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false"></textarea></div>
      <div class="actions"><button class="btn" id="submit">Submit</button></div>
      <div id="out"></div>`);
    $("#progress").textContent = `Question ${idx + 1} of ${items.length}`;
    $("#play").onclick = () => {
      if (plays <= 0) return;
      plays--; speak(target);
      $("#plays").textContent = `Replays left: ${plays}`;
      if (!plays) $("#play").disabled = true;
      $("#ans").focus();
    };
    $("#ans").onkeydown = e => { if (e.key === "Enter") { e.preventDefault(); finish(); } };
    let done = false;
    const finish = () => {
      if (done) return; done = true; stopAll();
      const typed = $("#ans").value.trim(), d = diffWords(target, typed);
      const slips = typed ? [/^[^A-Za-z]*[a-z]/.test(typed) && "start with a capital letter", typed.slice(-1) !== target.slice(-1) && `end with "${target.slice(-1)}"`, ...innerPunct(target, typed)].filter(Boolean) : [];
      d.pct = Math.max(0, d.pct - 3 * Math.min(slips.length, 4));
      total += d.pct; idx++;
      if (adaptive) adapt("listenType", d.pct);
      if (d.pct < 100) missed.push({ s: target, pct: d.pct });
      $("#ans").disabled = true; $("#submit").disabled = true; $("#play").disabled = true;
      $("#out").innerHTML = resultBox(d.pct, `<b>Correct:</b> ${esc(target)}${slips.length ? `<br>Punctuation counts: ${slips.join(" and ")}.` : ""}`) +
        (d.pct < 100 ? `<div class="meta">Your answer compared with the correct one (crossed out = wrong or extra, dashed = missing):</div>${d.html}` : "") +
        `<div class="actions"><button class="btn" id="next">${idx < items.length ? "Next" : "See results"}</button>
         <button class="btn ghost" id="again">${IC.sound} Replay</button><button class="btn ghost" id="slow">Slow</button></div>`;
      $("#again").onclick = () => speak(target);
      $("#slow").onclick = () => speak(target, 0.7);
      $("#next").onclick = next; $("#next").focus();
    };
    $("#submit").onclick = finish;
    startTimer(60, finish);
    $("#ans").focus();
    speak(target); // automatic first play
  };
  next();
}

// ---------- Interactive Reading ----------
// ---------- Rubric grader for writing and speaking (this site's own rules) ----------
const LINKERS = ["however", "because", "although", "therefore", "for example", "for instance", "in addition", "also", "moreover", "as a result", "on the other hand", "first", "second", "finally", "in conclusion", "while", "since", "so that", "instead", "especially", "such as", "overall", "besides", "even though", "then", "after that", "overall", "in the end", "firstly", "secondly", "another", "as for", "moving on", "in my opinion"];
const COMPLEX = ["because", "although", "though", "which", "who", "that", "if", "when", "while", "since", "unless", "where", "whereas", "until", "before", "after", "would", "could", "might", "been", "whether"];
const PLAIN = { good: "beneficial, enjoyable", bad: "harmful, disappointing", big: "enormous, significant", very: "extremely, particularly", important: "crucial, essential", nice: "pleasant, charming", happy: "delighted, thrilled", many: "numerous, countless", things: "a more exact noun", thing: "a more exact noun", people: "residents, students, visitors", think: "believe, would argue", lot: "a great deal, plenty" };
const STOP = new Set("the a an and or but of to in on at for with about from this that these those your you what which who why how do does did is are was were be been have has had would could should will can your my me i it its as by if not any some".split(" "));
const FILLERS = /^(u+m+|u+h+|e+r+m*|a+h+|h+m+|m+h*m+)$/;
// Filler sounds and words said twice in a row ("I I think"). A couple are normal, so only the rest cost points.
function hesitations(words) {
  const fill = words.filter(w => FILLERS.test(w)).length, said = words.filter(w => !FILLERS.test(w));
  const twice = said.filter((w, i) => w === said[i - 1] && !["that", "had", "very", "so", "really", "no", "yes"].includes(w)).length;
  return { fill, twice, extra: Math.max(0, fill + twice - Math.max(2, Math.round(words.length * 0.02))) };
}
const clamp01 = x => Math.max(0, Math.min(1, x));
// Scored on the same headings as the real test: content, coherence, grammar, lexis, and fluency for speech.
function gradeResponse(text, target, prompt, spoken, secs) {
  const words = norm(text), n = words.length, small = target < 45;
  const low = " " + words.join(" ") + " ", has = list => list.filter(w => low.includes(" " + w + " ")).length;
  const parts = [], max = spoken && secs ? 20 : 25;
  const enough = clamp01(n / (target * 0.4)); // a few words can't show much range
  const add = (name, frac, tip) => parts.push({ name, max, score: Math.round(max * clamp01(frac)), frac: clamp01(frac), tip });

  const keys = [...new Set(norm(prompt || "").filter(w => w.length >= 4 && !STOP.has(w)))];
  const hits = keys.filter(k => words.some(w => w.startsWith(k.slice(0, Math.max(4, k.length - 2))))).length;
  const rel = keys.length ? clamp01(hits / Math.min(2, keys.length)) : 1;
  add("Content", 0.7 * clamp01(n / target) + 0.3 * rel * enough, n < target ? `Develop your answer: you had ${n} words, so aim for ${target} or more with details and examples.` : rel < 1 ? "Link your answer more clearly to the question." : "Well developed and on topic.");
  const lists = (low.match(/ there (is|are) /g) || []).length;
  if (small && !spoken && lists >= 3) { const c = parts[0]; c.frac *= 0.75; c.score = Math.round(max * c.frac); c.tip = `You wrote "there is" or "there are" ${lists} times, which lists things instead of describing them. Say what people are doing, where things are and what they look like.`; }

  const needLinks = small ? 1 : 3, links = has(LINKERS);
  add("Coherence", enough * links / needLinks, links < needLinks ? "Connect your ideas with words like 'however', 'because' and 'for example'." : "Your ideas are clearly connected.");

  const needComplex = small ? 2 : 4, complex = clamp01(has(COMPLEX) / needComplex);
  if (spoken) add("Grammar", enough * complex, complex < 1 ? "Add longer sentences with 'which', 'although' or 'if', and talk about the past and future too." : "Good range of sentence types.");
  else {
    const t = text.trim(), sents = t.split(/(?<=[.!?])\s+/).filter(Boolean);
    const slips = [];
    if (sents.some(x => /^[a-z]/.test(x))) slips.push("start each sentence with a capital letter");
    if (t && !/[.!?]$/.test(t)) slips.push("end with a full stop");
    if (/(^|\s)i(\s|')/.test(t)) slips.push("write 'I' with a capital letter");
    if (/\b(\w+)\s+\1\b/i.test(t)) slips.push("remove a repeated word");
    if (sents.some(x => wordCount(x) > 35)) slips.push("split up very long sentences");
    add("Grammar", enough * (0.55 * complex + 0.45 * (1 - slips.length / 3)), slips.length ? `Check your writing: ${slips.join(", ")}.` : complex < 1 ? "Include a longer sentence with 'which', 'although' or 'because'." : "Varied sentences with no basic mistakes found.");
  }

  const unique = n ? new Set(words).size / n : 0, long = n ? words.filter(w => w.length >= 7).length / n : 0;
  const plain = Object.keys(PLAIN).map(w => [w, words.filter(x => x === w).length]).sort((a, b) => b[1] - a[1])[0];
  add("Vocabulary", enough * (0.55 * clamp01((unique - 0.35) / 0.3) + 0.45 * clamp01(long / 0.15)),
    plain[1] >= 2 ? `You used '${plain[0]}' ${plain[1]} times. Try: ${PLAIN[plain[0]]}.` : long < 0.12 ? (spoken ? "Choose more exact words, but keep them natural. Forced, fancy words sound memorized." : "Use more precise, less common words.") : "Good range of words.");

  if (spoken && secs) {
    const h = hesitations(words), wpm = Math.round((n - h.fill) / Math.max(secs, 5) * 60);
    const heard = [h.fill && `${h.fill} filler sound${h.fill > 1 ? "s" : ""} like "um"`, h.twice && `${h.twice} repeated word${h.twice > 1 ? "s" : ""}`].filter(Boolean).join(" and ");
    add("Fluency", enough * clamp01((wpm - 30) / 90) * (1 - Math.min(0.5, h.extra * 0.08)), (h.extra ? `We heard ${heard}. Pause quietly instead. ` : "") + `About ${wpm} words a minute. ${wpm < 100 ? "Fluent speakers are often near 140, so practice speaking with fewer long pauses." : wpm > 190 ? "That's fast, so make sure every word is clear." : "A comfortable pace."}`);
  }
  const pct = n ? Math.round(100 * parts.reduce((x, p) => x + p.frac, 0) / parts.length) : 0;
  return { pct, parts, n };
}
const weakest = g => g.parts.slice().sort((a, b) => a.frac - b.frac)[0].tip;
function gradeHtml(g, label = "Score") {
  const cls = g.pct >= 70 ? "good" : g.pct < 40 ? "bad" : "";
  return `<div class="result ${cls}"><b>${label}: ${g.pct}%</b> · ${g.n} words</div>
    <table class="tbl rubric">${g.parts.map(p => `<tr><td>${p.name}</td><td><b>${p.score}</b>/${p.max}</td><td class="meta">${esc(p.tip)}</td></tr>`).join("")}</table>
    <p class="meta">Automatic grading by this site's own rubric. It follows the real test's headings but can't judge pronunciation or every grammar mistake${g.parts.some(p => p.name === "Fluency") ? ", and it may miss some filler sounds" : ""}, so treat it as a guide.</p>`;
}

// ---------- Read and Select (one word at a time) ----------
function readSelect(count = 15 + Math.floor(Math.random() * 4)) {
  // Adaptive: each word is drawn at the current level, which goes up after a right answer and down after a wrong one.
  const nReal = Math.floor(count / 2) + Math.floor(Math.random() * 3) - 1;
  const kinds = shuffle([...Array(nReal).fill(true), ...Array(count - nReal).fill(false)]);
  const items = [];
  let idx = 0;
  const answers = [];
  const show = () => {
    if (idx >= kinds.length) return done();
    const real = kinds[idx];
    items[idx] = { w: drawAdaptive(real ? "real" : "fake", real ? DATA.realWords : DATA.fakeWords, 1, "readSelect")[0], real };
    shell("Read and Select", `
      <div class="bigword">${esc(items[idx].w)}</div>
      <div class="yesno"><button id="yes"><b>✓</b>Yes</button><button id="no"><b>✕</b>No</button></div>`);
    $("#progress").textContent = `Word ${idx + 1} of ${kinds.length}`;
    const answer = v => { if (answers.length > idx) return; answers.push(v); clearInterval(timerId); adapt("readSelect", v === items[idx].real); idx++; show(); };
    $("#yes").onclick = () => answer(true);
    $("#no").onclick = () => answer(false);
    startTimer(5, () => answer(null));
  };
  const done = () => {
    stopAll();
    let correct = 0;
    const rows = items.map((it, i) => {
      const ok = answers[i] === it.real; if (ok) correct++;
      const cls = `word ${ok ? "good" : "bad"}`;
      return it.real ? `<button class="${cls}" data-say="${esc(it.w)}" title="Hear it">${IC.sound} ${esc(it.w)} ✓ real</button>` : `<span class="${cls}">${esc(it.w)} ✗ fake</span>`;
    }).join("");
    const pct = Math.round(correct / items.length * 100);
    shell("Read and Select", resultBox(pct, `${correct} of ${items.length} correct. Green = you were right, red = you were wrong or ran out of time. Tap a real word to hear it.`) +
      `<div class="words" style="margin-top:14px">${rows}</div>
       <div class="actions"><button class="btn" onclick="openSection('readSelect')">New set</button></div>`);
    app.querySelectorAll("[data-say]").forEach(b => b.onclick = () => speak(b.dataset.say));
    $(".timer").textContent = "done";
    saveScore("readSelect", pct);
  };
  show();
}

// ---------- Fill in the Blanks (finish one word in a sentence) ----------
const FILL_POINTS = [0, 1, 1.5, 2];
function fillBlank(n = 8) {
  // Adapts like the test: a right answer makes the next word harder, a wrong one makes it easier.
  const items = Array(n).fill(null);
  let idx = 0, correct = 0, level = 2, points = 0, max = 0;
  const next = () => {
    if (idx >= items.length) {
      stopAll();
      const pct = Math.round(points / max * 100);
      shell("Fill in the Blanks", resultBox(pct, `${correct} of ${items.length} correct. The words get harder when you're right and easier when you're wrong, and harder words count for more.`) +
        `<div class="actions"><button class="btn" onclick="openSection('fillBlank')">New set</button></div>`);
      $(".timer").textContent = "done";
      saveScore("fillBlank", pct);
      return;
    }
    const it = items[idx] = draw("fill" + level, DATA.fillBlank.filter(f => f.level === level), 1)[0];
    max += FILL_POINTS[Math.min(3, 2 + idx)];
    const show = it.w.length >= 9 ? 4 : it.w.length >= 6 ? 3 : 2;
    const given = it.w.slice(0, show), rest = it.w.slice(show);
    const [before, after] = it.s.split("{}");
    shell("Fill in the Blanks", `
      <div class="cloze big">${esc(before)}${gapWord(given, rest.length, 'id="ans"')}${esc(after)}</div>
      <div class="actions"><button class="btn" id="submit">Submit</button></div>
      <div id="out"></div>`);
    $("#progress").textContent = `Sentence ${idx + 1} of ${items.length}`;
    let done = false;
    const finish = () => {
      if (done) return; done = true; clearInterval(timerId);
      // British spelling is accepted too, as in the real test (summarise for summarize).
      const typed = $("#ans").value.trim().toLowerCase(), whole = (given + typed).toLowerCase();
      const ok = typed === rest.toLowerCase() || UK[whole] === it.w.toLowerCase();
      if (ok) { correct++; points += FILL_POINTS[it.level]; }
      level = Math.max(1, Math.min(3, level + (ok ? 1 : -1)));
      idx++;
      $("#ans").disabled = true; $("#ans").classList.add(ok ? "good" : "bad"); $("#submit").disabled = true;
      $("#out").innerHTML = `<div class="result ${ok ? "good" : "bad"}">${ok ? "Correct!" : `The word is <b>${esc(it.w)}</b>.`}</div>
        <div class="actions"><button class="btn" id="next">${idx < items.length ? "Next" : "See results"}</button><button class="btn ghost" id="hear">${IC.sound} Hear the sentence</button></div>`;
      $("#hear").onclick = () => speak(it.s.replace("{}", it.w));
      $("#next").onclick = () => { stopSpeech(); next(); }; $("#next").focus();
    };
    $("#ans").focus();
    $("#ans").onkeydown = e => { if (e.key === "Enter") { e.preventDefault(); finish(); } };
    $("#submit").onclick = finish;
    startTimer(20, finish);
  };
  next();
}

// ---------- Interactive Reading (5 parts) ----------
function interactive(kind) {
  const it = kind ? drawAdaptive("ir-" + kind, DATA.interactive.filter(p => p.kind === kind), 1, "interactive")[0] : drawAdaptive("ir", DATA.interactive, 1, "interactive")[0];
  const seconds = it.blanks.length > 7 ? 480 : 420;
  const orders = it.blanks.map(b => shuffle(b.options.map((o, i) => i)));
  const sOrder = shuffle(it.sentence.options.map((o, i) => i));
  // Full text for the highlight part: gaps filled with the right words and the right sentence.
  const full = it.passage.replace(/\{(\d)\}/g, (_, n) => it.blanks[n].options[it.blanks[n].answer]).replace("{S}", it.sentence.options[it.sentence.answer]);
  const tokens = full.split(/\s+/);
  const bare = w => w.toLowerCase().replace(/[^a-z0-9']/g, "");
  const hl = [it.highlight, it.highlight2].map(h => {
    const ans = h.a.split(/\s+/).map(bare);
    let from = -1;
    for (let i = 0; i + ans.length <= tokens.length && from < 0; i++) if (ans.every((w, j) => bare(tokens[i + j]) === w)) from = i;
    return { q: h.q, from, to: from + ans.length - 1, a: -1, b: -1 };
  });
  const T = "Interactive Reading", total = 6, chosen = it.blanks.map(() => -1), picked = { s: -1, m: -1, t: -1 };
  const choices = { s: [sOrder, it.sentence], m: [shuffle(it.mainIdea.options.map((o, i) => i)), it.mainIdea], t: [shuffle(it.titles.options.map((o, i) => i)), it.titles] };
  let step = 0, left = seconds;
  const right = n => it.blanks[n].options[it.blanks[n].answer];
  // Step 1 shows your words in the gaps. Later steps show the finished text, as in the test, and you can't go back.
  const passageHtml = () => step >= 2
    ? `<span class="${step < 4 ? "hl" : ""}">${tokens.map((t, i) => `<span data-i="${i}">${esc(t)}</span>`).join(" ")}</span>`
    : esc(it.passage).replace(/\{(\d)\}/g, (_, n) => step ? esc(right(n)) : `<span class="slot" data-slot="${n}"><sup>${+n + 1}</sup><b></b></span>`).replace("{S}", `<span class="slot wide${step ? " now" : ""}"></span>`);
  const radio = k => `<div class="choices">${choices[k][0].map(i => `<label><input type="radio" name="${k}" value="${i}"> <span>${esc(choices[k][1].options[i])}</span></label>`).join("")}</div>`;
  const ask = [
    () => `<h3>Select the best option for each missing word</h3>${it.blanks.map((b, n) => `<label class="pickrow"><em>${n + 1}</em><select data-b="${n}" aria-label="Word ${n + 1}"><option value="">Select a word</option>${orders[n].map(i => `<option value="${i}">${esc(b.options[i])}</option>`).join("")}</select></label>`).join("")}`,
    () => `<h3>Select the best sentence to complete the passage</h3>${radio("s")}`,
    ...hl.map(h => () => `<h3>Highlight text in the passage to answer the question below</h3><p>${esc(h.q)}</p><div class="gotbox" id="got">Click the first and the last word of the answer</div>`),
    () => `<h3>Select the idea that is expressed in the passage</h3>${radio("m")}`,
    () => `<h3>Select the best title for the passage</h3>${radio("t")}`,
  ];
  const keep = () => {
    app.querySelectorAll(".ask select").forEach(x => { if (x.value !== "") chosen[+x.dataset.b] = +x.value; });
    const r = app.querySelector(".ask input:checked"); if (r) picked[r.name] = +r.value;
  };
  const showStep = () => {
    shell(T, `<div class="split"><section class="pane"><h5>Passage</h5><div class="passage">${passageHtml()}</div></section><section class="ask">${ask[step]()}</section></div>
      <div class="actions"><button class="btn" id="submit">Submit</button></div>`, "");
    $(".stage").classList.add("wide");
    $(".timer").textContent = clock(left);
    timerLabel(step === total - 1 ? "for this question" : `for ${total - step} questions`);
    app.querySelectorAll(".ask select").forEach(x => x.onchange = () => { $(`[data-slot="${x.dataset.b}"] b`).textContent = x.value === "" ? "" : it.blanks[+x.dataset.b].options[+x.value]; });
    if (step === 2 || step === 3) {
      const h = hl[step - 2], spans = [...app.querySelectorAll(".hl span")];
      spans.forEach((sp, i) => sp.onclick = () => {
        if (h.a < 0 || h.b !== h.a) h.a = h.b = i; else h.b = i;
        const lo = Math.min(h.a, h.b), hi = Math.max(h.a, h.b);
        spans.forEach((x, j) => x.classList.toggle("on", j >= lo && j <= hi));
        $("#got").textContent = tokens.slice(lo, hi + 1).join(" "); $("#got").classList.add("full");
      });
    }
    if (step === 1) app.querySelectorAll(".ask input").forEach(r => r.onchange = () => { $(".slot.wide").textContent = it.sentence.options[+r.value]; });
    $("#submit").onclick = () => { keep(); step++; step < total ? showStep() : finish(); };
  };
  const finish = () => {
    stopAll();
    const rows = [], max = it.blanks.length + 5;
    let points = 0;
    const add = (q, yours, answer, p) => { points += p; rows.push(`<tr><td>${esc(q)}</td><td>${yours ? esc(yours) : "<i>no answer</i>"}</td><td>${p === 1 ? "✓" : esc(answer)}</td><td>${Math.round(p * 100)}%</td></tr>`); };
    it.blanks.forEach((b, n) => add(`Word ${n + 1}`, b.options[chosen[n]], right(n), +(chosen[n] === b.answer)));
    add("Missing sentence", it.sentence.options[picked.s], it.sentence.options[it.sentence.answer], +(picked.s === it.sentence.answer));
    // Highlights earn part marks: how closely your selection matches the answer.
    hl.forEach(h => {
      const lo = Math.min(h.a, h.b), hi = Math.max(h.a, h.b);
      const p = h.a < 0 ? 0 : Math.max(0, Math.min(hi, h.to) - Math.max(lo, h.from) + 1) / (Math.max(hi, h.to) - Math.min(lo, h.from) + 1);
      add(h.q, h.a < 0 ? "" : tokens.slice(lo, hi + 1).join(" "), tokens.slice(h.from, h.to + 1).join(" "), p);
    });
    add("Main idea", it.mainIdea.options[picked.m], it.mainIdea.options[it.mainIdea.answer], +(picked.m === it.mainIdea.answer));
    add("Title", it.titles.options[picked.t], it.titles.options[it.titles.answer], +(picked.t === it.titles.answer));
    const pct = Math.round(points / max * 100);
    shell(T, resultBox(pct, `${Math.round(points * 10) / 10} of ${max} points. A close highlight earns part of the point.`) +
      `<table class="tbl"><tr><th>Question</th><th>Your answer</th><th>Correct answer</th><th></th></tr>${rows.join("")}</table>
       <h3>The full passage</h3><div class="passage">${esc(full)}</div>
       <div class="actions"><button class="btn" onclick="openSection('interactive')">Another passage</button></div>`);
    $(".timer").textContent = "done";
    saveScore("interactive", pct);
  };
  showStep();
  timerId = setInterval(() => {
    left--;
    const el = $(".timer"); el.textContent = clock(left); el.classList.toggle("low", left <= 10);
    if (left <= 0) { keep(); finish(); }
  }, 1000);
}

// ---------- Interactive Listening ----------
const clock = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
// How many of the ideas an answer contains. Small spelling mistakes are forgiven, as in the test.
function ideaScore(text, ideas) {
  const words = norm(text);
  const close = (w, k) => w === k || (k.length >= 5 && (w.startsWith(k.slice(0, -1)) || editDistance(w, k) <= (k.length >= 8 ? 2 : 1)));
  const hit = ideas.filter(g => g.some(k => words.some(w => close(w, k)))).length;
  return hit / ideas.length * (words.length > 14 ? 0.7 : 1);
}
function editDistance(a, b) {
  let row = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const next = [i];
    for (let j = 1; j <= b.length; j++) next[j] = Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    row = next;
  }
  return row[b.length];
}
// Plays a clip with a moving sound wave. Carries on after 40 s if the browser blocks the sound.
function playOnce(text, sel) {
  const v = $(sel); v.classList.add("on");
  return Promise.race([Promise.resolve(speak(text)), new Promise(r => setTimeout(r, 40000))]).then(() => v.classList.remove("on"));
}
function interactiveListening(who) {
  const sc = who ? drawAdaptive("il-" + who, DATA.listening.filter(x => x.with === who), 1, "interactiveListening")[0] : drawAdaptive("il", DATA.listening, 1, "interactiveListening")[0];
  const T = "Interactive Listening";
  let turn = 0, correct = 0, left = 390, stage = 1; // 6 min 30 s for parts 1 and 2 together
  let filled = sc.complete.map(() => "");
  const log = [];
  const showClock = () => { const todo = sc.turns.length - turn + (stage === 1 ? sc.complete.length : 0); timerLabel(todo > 1 ? `for ${todo} questions` : "for this question"); const el = $(".timer"); if (el) { el.textContent = clock(left); el.classList.toggle("low", left <= 10); } };
  const keepAnswers = () => app.querySelectorAll(".lc input").forEach((inp, i) => filled[i] = inp.value);
  timerId = setInterval(() => {
    left--; showClock();
    if (left <= 0) { if (stage === 1) keepAnswers(); summary(); }
  }, 1000);

  shell(T, `
    <div class="player"><button id="play" aria-label="Play the scenario">▶</button><span class="voice wide">${"<i></i>".repeat(40)}</span></div>
    <div class="lc" id="later" hidden>${sc.complete.map(c => `<label><b>${esc(c.q)}</b><span class="line">${esc(c.stem)} <input autocomplete="off" autocorrect="off" spellcheck="false" aria-label="Finish the sentence"><span>.</span></span></label>`).join("")}</div>
    <div class="actions"><button class="btn" id="submit">Submit</button></div>`, "Listen to the scenario and then answer questions");
  showClock();
  const play = () => { $("#play").disabled = true; return playOnce(sc.context, ".voice").then(() => { const b = $("#play"); if (b) b.disabled = false; }); };
  $("#play").onclick = play;
  play().then(() => { const l = $("#later"); if (l && l.hidden) { l.hidden = false; $(".lc input").focus(); } });
  $("#submit").onclick = () => { keepAnswers(); stage = 2; stopSpeech(); showTurn(); };

  function showTurn() {
    const over = turn >= sc.turns.length;
    const t = sc.turns[turn];
    const H2 = "Participate in a conversation about this scenario", face = sc.with === "prof" ? person("#3d5a80", "#4a3a32") : person("#5c9e76", "#2b2523");
    const head = `<p class="scenario">${esc(sc.context)}</p><div class="chat">${log.join("")}`;
    if (over) {
      shell(T, `${head}</div>
        <p class="meta part">The conversation is over. Read it again while you still have time: next, you have 75 seconds to summarize it, and you won't be able to see it.</p>
        <div class="actions"><button class="btn" id="submit">Continue</button></div>`, H2);
      showClock();
      $("#submit").onclick = summary;
      return;
    }
    const order = shuffle(t.options.map((o, i) => i));
    shell(T, `${head}${t.say ? `<div class="says"><span class="face">${face}</span><span class="voice">${SPK}${"<i></i>".repeat(14)}</span></div>` : ""}</div>
      ${t.say ? `<p class="closely"><b>Listen closely!</b> Audio clips only play once.</p>` : ""}
      <div id="later" ${t.say ? "hidden" : ""}><h3>${t.say ? "Select the best response" : "Select the best way to start the conversation"}</h3>
      <div class="choices">${order.map(i => `<label><input type="radio" name="r" value="${i}"> <span>${esc(t.options[i])}</span></label>`).join("")}</div></div>
      <div class="actions"><button class="btn" id="submit">Submit</button></div>`, H2);
    $("#progress").textContent = `Turn ${turn + 1} of ${sc.turns.length}`;
    showClock();
    if (t.say) {
      const later = $("#later");
      $(".says").scrollIntoView({ block: "center" });
      playOnce(t.say, ".voice").then(() => { if (later.isConnected) { later.hidden = false; later.scrollIntoView({ block: "nearest" }); } });
    }
    $("#submit").onclick = () => {
      const r = app.querySelector("input[name=r]:checked");
      if (!r) { alert("Choose a response first."); return; }
      const ok = +r.value === 0; if (ok) correct++;
      if (t.say) log.push(`<div class="bubble them"><b>${esc(sc.role)}:</b> ${esc(t.say)}</div>`);
      if (!ok) log.push(`<div class="bubble me wrong"><s>${esc(t.options[+r.value])}</s></div>`);
      log.push(`<div class="bubble me">${ok ? `<span class="okdot">✓</span>` : ""}${esc(t.options[0])}</div>`);
      turn++; showTurn();
    };
  }
  function summary() {
    if (stage === 3) return; stage = 3;
    stopAll();
    shell(T, `
      <textarea id="ans" placeholder="Your response" spellcheck="false" style="min-height:130px"></textarea>
      <div class="meta" id="wc">0 words · aim for two or three sentences</div>
      <div class="actions"><button class="btn" id="submit">Submit</button></div>
      <div id="out"></div>`, "Write a summary of the conversation you just had");
    const ta = $("#ans"); ta.focus();
    ta.oninput = () => $("#wc").textContent = `${wordCount(ta.value)} words · aim for two or three sentences`;
    let fin = false;
    const finish = () => {
      if (fin) return; fin = true; stopAll();
      ta.disabled = true; $("#submit").disabled = true;
      const g = gradeResponse(ta.value, 40, sc.keywords.join(" "), false);
      const words = norm(ta.value), details = clamp01(sc.keywords.filter(k => words.includes(k)).length / 5);
      const first = sc.complete.map((c, i) => ideaScore(filled[i], c.ideas));
      const p1 = first.reduce((a, b) => a + b, 0) / first.length, p2 = correct / sc.turns.length;
      const listening = Math.round(100 * (0.3 * p1 + 0.55 * p2 + 0.15 * details));
      const pct = Math.round(0.7 * listening + 0.3 * g.pct);
      $("#out").innerHTML = resultBox(pct, `Sentences: ${Math.round(p1 * 100)}%. Conversation: ${correct} of ${sc.turns.length} best replies. Summary: ${g.pct}%.`) +
        `<h3>Part 1</h3><table class="tbl">${sc.complete.map((c, i) => `<tr><td>${esc(c.stem)} <b>${esc(c.model)}</b></td><td>${filled[i].trim() ? esc(filled[i]) : "<i>no answer</i>"}</td><td>${Math.round(first[i] * 100)}%</td></tr>`).join("")}</table>
        <h3>Part 2</h3><div class="chat">${log.join("")}</div>
        <h3>Part 3</h3>${gradeHtml(g, "Summary")}
        <div class="actions"><button class="btn" onclick="openSection('interactiveListening')">Another conversation</button></div>`;
      saveScore("interactiveListening", pct, { L: listening, W: g.pct });
    };
    $("#submit").onclick = finish;
    startTimer(75, finish, "to write");
  }
}

// ---------- Interactive Speaking ----------
function interactiveSpeaking() {
  const topics = drawAdaptive("convo", DATA.convo, 2, "interactiveSpeaking");
  const list = topics.flatMap((t, ti) => t.questions.map((text, i) => ({ text, before: i ? pick(DATA.convoNext, 1)[0] : ti ? DATA.convoSwitch(t.topic) : DATA.convoIntro(t.topic) })));
  let q = 0;
  const answers = []; // one promise per answer, checked while you carry on
  loadWhisper();
  const ask = async () => {
    stopAll();
    if (q >= list.length) {
      shell("Interactive Speaking", `<p class="meta" id="wait">Checking your answers…</p><div class="meta" id="model"></div>`);
      $(".timer").textContent = "";
      const wait = $("#wait"), all = await Promise.all(answers);
      if (!wait.isConnected) return;
      const scored = all.filter(x => x.g);
      const pct = scored.length ? Math.round(scored.reduce((a, b) => a + b.g.pct, 0) / scored.length) : null;
      shell("Interactive Speaking", (pct === null ? `<div class="result">${NOT_SCORED}</div>` :
        resultBox(pct, `Average across ${list.length} answers. A strong 35-second answer is about 60–80 words, with a reason and an example.`)) +
        `<table class="tbl">${all.map((a, i) => `<tr><td><b>${esc(list[i].text)}</b><br>${a.said ? esc(a.said) : "<i>No answer heard</i>"}${a.g && a.said ? `<br><small class="meta">${esc(weakest(a.g))}</small>` : ""}</td><td><b>${a.g ? a.g.pct + "%" : "—"}</b></td></tr>`).join("")}</table>
        <div class="actions"><button class="btn" onclick="openSection('interactiveSpeaking')">New conversation</button></div>`);
      $(".timer").textContent = "done";
      saveScore("interactiveSpeaking", pct);
      return;
    }
    const { text, before } = list[q], qi = q;
    shell("Interactive Speaking", `
      <div class="speaker" id="speaker">${person("#3d5a80", "#2b2523")}</div>
      <div class="actions inline rec">${WAVEBAR}<button id="rec" disabled>${IC.mic} Click to record</button><button id="stop" disabled>Submit</button></div>
      <div class="meta" id="live" style="text-align:center">Listen…</div><div class="meta" id="model" style="text-align:center"></div>`);
    whisperStatus();
    $("#progress").textContent = `Question ${q + 1} of ${list.length}`;
    $(".timer").textContent = "0:35"; timerLabel("for this question");
    const live = $("#live"), rec = $("#rec"), stop = $("#stop");
    let began = 0;
    const finish = () => {
      if (q !== qi) return;
      const secs = began ? (performance.now() - began) / 1000 : 0;
      answers.push(recog ? endRecording().then(said => ({ said, g: said === null ? null : gradeResponse(said, 60, text, true, secs) })) : Promise.resolve({ said: "", g: gradeResponse("", 60, text, true) }));
      q++; ask();
    };
    stop.onclick = finish;
    rec.onclick = async () => {
      rec.disabled = true; stop.disabled = false; $(".rec").classList.add("on"); $("#head").textContent = "Record your answer";
      live.textContent = "Turning on the microphone…";
      recog = makeListener(t => { if (live.isConnected) live.textContent = "Recording… Speak now"; });
      await recog.start();
      began = performance.now();
    };
    $("#speaker").classList.add("on");
    await speak(before);
    if (!live.isConnected) return;
    await speak(text);
    if (!live.isConnected || q !== qi) return;
    $("#speaker").classList.remove("on");
    rec.disabled = false; stop.disabled = false; rec.focus();
    live.textContent = "Your time has started. Click to record and answer.";
    startTimer(35, finish);
  };
  ask();
}

// ---------- Interactive Writing ----------
function interactiveWriting() {
  const p = draw("interactiveWriting", DATA.interactiveWriting, 1)[0];
  const A = "Write about the topic below for 5 minutes", B = "Write a follow-up response for 3 minutes";
  const head = (n, text, on, mark) => `<h3 class="${on ? "on" : ""}"><em>${mark || n}</em>${text}</h3>`;
  writingTask("interactiveWriting", "Interactive Writing",
    box => `<div class="pairw"><div>${head(1, A, true)}<p class="q">${esc(p.first)}</p>${box}</div><div class="off">${head(2, B, false)}</div></div>`, 300, 120,
    (first, g1) => () => writingTask("interactiveWriting", "Interactive Writing",
      box => `<div class="pairw"><div class="off">${head(1, A, false, "✓")}<p class="q">${esc(p.first)}</p><div class="was">${esc(first) || "<i>No answer</i>"}</div></div><div>${head(2, B, true)}<p class="q">${esc(p.follow)}</p>${box}</div></div>`, 180, 70,
      (second, g2) => Math.round((g1.pct + g2.pct) / 2), p.follow, 0, ""),
    p.first, 30, "", "");
}

// ---------- Read, Then Speak ----------
function readSpeak() {
  const p = draw("readSpeak", DATA.readSpeak, 1)[0];
  speakTask("readSpeak", "Read, Then Speak", `<p class="prompt">${esc(p.prompt)}</p><ul>${p.bullets.map(b => `<li>${esc(b)}</li>`).join("")}</ul>`, 20, 90, 120, null, p.prompt + " " + p.bullets.join(" "));
}

// ---------- Writing ----------
const CHECKS = [
  "I answered every part of the question",
  "I gave reasons or examples",
  "I used a range of vocabulary (not the same words again and again)",
  "I used linking words (however, because, for example, as a result)",
  "I checked spelling, capital letters and punctuation",
];
function writingTask(id, title, promptHtml, seconds, minWords, onDone, promptText, prep, head, prepHead) {
  const box = `<textarea id="ans" placeholder="Your response" spellcheck="false"></textarea><div class="meta" id="wc">0 words · aim for at least ${minWords}</div>`;
  shell(title, `
    ${typeof promptHtml === "function" ? promptHtml(box) : `<div class="${/class="photo"/.test(promptHtml) ? "duo" : "solo"}"><div>${promptHtml}</div><div>${box}</div></div>`}
    <div class="actions">${prep ? `<button class="btn" id="begin">Continue</button>` : ""}<button class="btn" id="submit">Submit</button></div>
    <div id="out"></div>`, prep ? prepHead || head : head);
  const ta = $("#ans");
  ta.oninput = () => $("#wc").textContent = `${wordCount(ta.value)} words · aim for at least ${minWords}`;
  ta.focus();
  let done = false;
  const finish = () => {
    if (done) return; done = true; stopAll();
    ta.disabled = true; $("#submit").disabled = true;
    const g = gradeResponse(ta.value, minWords, promptText || $(".prompt")?.textContent || "", false);
    const r = onDone ? onDone(ta.value, g) : g.pct;
    if (typeof r === "function") {
      $("#out").innerHTML = gradeHtml(g, "Part score") + `<div class="actions"><button class="btn" id="cont">Continue</button></div>`;
      $("#cont").onclick = () => { stopAll(); r(); };
      return;
    }
    $("#out").innerHTML = gradeHtml(g, r !== g.pct ? "This part" : "Score") + (r !== g.pct ? resultBox(r, "Task score (average of both parts).") : "") +
      `<p class="meta" style="margin-top:16px"><b>Check your own answer:</b></p>
      <ul class="checklist">${CHECKS.map(c => `<li><label><input type="checkbox"> ${c}</label></li>`).join("")}</ul>
      <div class="actions"><button class="btn" onclick="openSection('${id}')">New prompt</button></div>`;
    saveScore(id, r);
  };
  $("#submit").onclick = finish;
  if (!prep) return startTimer(seconds, finish, id === "interactiveWriting" ? "to write" : undefined);
  ta.disabled = true; ta.placeholder = `You have ${prep} seconds to prepare`; $("#submit").hidden = true;
  const begin = () => { $("#begin").remove(); $("#submit").hidden = false; ta.disabled = false; ta.placeholder = "Your response"; if ($("#head") && head) $("#head").textContent = head; ta.focus(); startTimer(seconds, finish, "to write"); };
  $("#begin").onclick = begin;
  startTimer(prep, begin, "to prepare");
}

function photoHtml(p) {
  return `<img class="photo" src="${p.img}" alt="Photo to describe">
    <details class="notes"><summary>Need ideas? See a short description</summary><div>${esc(p.hint)}</div></details>`;
}
function credits() {
  stopAll(); window.scrollTo(0, 0);
  app.innerHTML = `<div class="pagehead"><h1>Credits</h1></div>
    <div class="card"><h2>Copyright</h2>
    <p class="meta">All practice questions, the question banks and their audio are original and © 2026 hammadashraf96, all rights reserved. Use them freely to practice here, but don't copy or republish them without permission. The site's code is open source under AGPL-3.0. <a href="COPYRIGHT.md" target="_blank" rel="noopener">Full copyright notice</a>.</p></div>
    <div class="card">
    <p class="meta">Every photo is CC0 or in the public domain, from Wikimedia Commons.</p>
    <table class="tbl"><tr><th>Photo</th><th>By</th><th>License</th></tr>
    ${DATA.writePhoto.map(p => `<tr><td><a href="${p.source}" target="_blank" rel="noopener"><img src="${p.img}" alt="" class="thumb" loading="lazy" width="96" height="64"></a></td><td>${esc(p.artist)}</td><td>${esc(p.license)}</td></tr>`).join("")}
    </table>
    <p class="meta" style="margin-top:14px">Grammar exercises: <a href="https://github.com/Areso/English-exercises" target="_blank" rel="noopener">English-exercises</a> by Areso, AGPL-3.0.</p>
    <p class="meta">Voices: made with <a href="https://huggingface.co/hexgrad/Kokoro-82M" target="_blank" rel="noopener">Kokoro</a>, an open text-to-speech model (Apache-2.0).</p>
    <p class="meta">Speech recognition: <a href="https://github.com/openai/whisper" target="_blank" rel="noopener">Whisper</a>, run in your browser with <a href="https://github.com/huggingface/transformers.js" target="_blank" rel="noopener">Transformers.js</a> (Apache-2.0).</p>
    <p class="meta">Design: theme adapted from Hum in <a href="https://github.com/Nutlope/hallmark" target="_blank" rel="noopener">Hallmark</a> (MIT), token scale after <a href="https://github.com/meta/astryx" target="_blank" rel="noopener">Astryx</a> (MIT), line drawing by <a href="https://github.com/lucasmarkes/hairline" target="_blank" rel="noopener">Hairline</a> (MIT), progress panel and section filter modeled on <a href="https://21st.dev/@louisstudios/components/traffic-bars" target="_blank" rel="noopener">Traffic Bars</a> and <a href="https://21st.dev/@henriquegpb/components/microkit-glide-pill-tabs" target="_blank" rel="noopener">Glide Pill Tabs</a> from 21st.dev, <a href="https://fonts.google.com/specimen/Lexend" target="_blank" rel="noopener">Lexend</a> typeface (OFL).</p></div>`;
}
function writePhoto() {
  const p = draw("photo", DATA.writePhoto, 1)[0];
  writingTask("writePhoto", "Write About the Photo",
    photoHtml(p), 60, 35, null, p.hint, 0, "Write a description of the image below for 1 minute");
}
function readWrite() {
  const p = draw("writing", DATA.writing, 1)[0];
  writingTask("readWrite", "Read then Write", `<p class="meta">Read the question and write your answer.</p><p class="prompt">${esc(p)}</p>`, 300, 80);
}
function writing() {
  const p = draw("writing", DATA.writing, 1)[0];
  writingTask("writing", "Writing Sample", `<p class="prompt">${esc(p)}</p>`, 300, 120, null, p, 30, "Write about the topic below for 5 minutes", "Prepare to write about the topic below");
}

// ---------- Speaking ----------
function readAloud(n = 4) {
  const items = pick(DATA.readAloud, n);
  let idx = 0, total = 0, scored = 0;
  loadWhisper();
  const next = () => {
    stopAll();
    if (idx >= items.length) {
      const pct = scored ? Math.round(total / scored) : 0;
      saveScore("readAloud", scored ? pct : null);
      shell("Read Aloud", (scored ? resultBox(pct, "Based on how many words the speech checker understood.") : `<div class="result">${NOT_SCORED}</div>`) +
        `<div class="actions"><button class="btn" onclick="openSection('readAloud')">New set</button></div>`);
      $(".timer").textContent = "done";
      return;
    }
    const target = items[idx];
    shell("Read Aloud", `
            <div class="big">${esc(target)}</div>
      <div class="actions"><button class="btn" id="start">${IC.mic} Start</button><button class="btn ghost" id="stop" disabled>Stop</button><button class="btn ghost" id="hear">${IC.sound} Hear it</button></div>
      <div class="meta" id="live"></div><div class="meta" id="model"></div>
      <div id="out"></div>`);
    whisperStatus();
    $("#progress").textContent = `Sentence ${idx + 1} of ${items.length}`;
    $("#hear").onclick = () => speak(target);
    let done = false;
    const finish = async () => {
      if (done) return; done = true;
      const out = $("#out"), checking = endRecording();
      $("#start").disabled = true; $("#stop").disabled = true; $("#hear").disabled = true;
      $("#live").textContent = "Checking what you said…";
      const said = await checking;
      if (!out.isConnected) return;
      $("#hear").disabled = false; $("#live").textContent = "";
      idx++;
      let body = "";
      if (said === null) body = `<div class="result">${NOT_SCORED}</div>`;
      else if (said.trim()) {
        const d = diffWords(target, said);
        total += d.pct; scored++;
        body = resultBox(d.pct) + `<div class="meta">What the speech checker heard, compared with the sentence:</div>${d.html}`;
      } else { scored++; body = resultBox(0, "No speech was heard. Speak closer to the microphone."); }
      $("#out").innerHTML = body + `<div class="actions"><button class="btn" id="next">${idx < items.length ? "Next" : "See results"}</button></div>`;
      $("#next").onclick = next;
    };
    $("#start").onclick = async () => {
      stopSpeech();
      $("#start").disabled = true; $("#stop").disabled = false; $("#hear").disabled = true;
      const live = $("#live"); live.textContent = "Turning on the microphone…";
      recog = makeListener(heard("Heard: "));
      await recog.start();
      if (!done && live.isConnected) startTimer(20, finish);
    };
    $("#stop").onclick = finish;
    $(".timer").textContent = "0:20";
  };
  next();
}

function speakTask(id, title, promptHtml, prepSec, speakSec, goodWords, onShow, promptText) {
  const what = /class="photo"/.test(promptHtml) ? "image" : "topic", long = speakSec >= 120 ? `${speakSec / 60} minutes` : `${speakSec} seconds`;
  shell(title, `
    <p class="under" id="phase">You will have ${long} to speak</p>
    <div class="${what === "topic" ? "topic" : "pic"}">${promptHtml}</div>
    <div class="actions inline rec">${WAVEBAR}<button id="start">${IC.mic} Click to record</button><button id="stop" disabled>Submit after 30 seconds</button></div>
    <div class="meta" id="live"></div><div class="meta" id="model"></div>
    <div id="out"></div>`, `Prepare to speak about the ${what} below`);
  loadWhisper();
  let speakingNow = false, done = false, began = 0;
  const finish = async () => {
    if (done || !speakingNow) return; done = true;
    const secs = began ? (performance.now() - began) / 1000 : 0;
    const out = $("#out"), checking = endRecording();
    $("#stop").disabled = true; $(".rec").remove();
    $("#phase").textContent = "Checking your answer. This can take a few seconds.";
    const said = await checking;
    if (!out.isConnected) return;
    $("#phase").textContent = "Finished.";
    $("#live").textContent = said ? "Transcript: " + said : "";
    const g = gradeResponse(said || "", goodWords, promptText || $(".prompt")?.textContent || "", true, secs);
    $("#out").innerHTML = (said !== null ? gradeHtml(g) : `<div class="result">${NOT_SCORED}</div>`) +
      `<p class="meta" style="margin-top:16px"><b>Check yourself:</b></p>
      <ul class="checklist">
        <li><label><input type="checkbox"> I kept speaking for most of the time</label></li>
        <li><label><input type="checkbox"> I gave details, reasons or examples</label></li>
        <li><label><input type="checkbox"> I didn't pause for long or repeat myself</label></li>
        <li><label><input type="checkbox"> I used linking words (first, also, however, in the end)</label></li>
      </ul>
      <div class="actions"><button class="btn" onclick="openSection('${id}')">New prompt</button></div>`;
    saveScore(id, said !== null ? g.pct : null);
  };
  const begin = async () => {
    if (speakingNow) return; speakingNow = true;
    clearInterval(timerId);
    stopSpeech();
    $("#start").disabled = true; $("#start").hidden = true;
    $("#head").textContent = `Speak about the ${what} now`;
    $("#phase").textContent = ""; $(".rec").classList.add("on");
    const live = $("#live"); live.textContent = "Turning on the microphone…";
    recog = makeListener(heard("Transcript so far: "));
    await recog.start();
    began = performance.now();
    if (done || !live.isConnected) return;
    startTimer(speakSec, finish, "to speak");
    // As in the test, you can only finish after 30 seconds.
    const stop = $("#stop"); setTimeout(() => { if (!done) { stop.disabled = false; stop.textContent = "Submit"; } }, 30000);
  };
  $("#start").onclick = begin;
  $("#stop").onclick = finish;
  if (onShow) onShow();
  startTimer(prepSec, begin, "to prepare");
}
function speaking() {
  speakTask("speaking", "Speaking Sample", `<p class="prompt">${esc(draw("speaking", DATA.speaking, 1)[0])}</p>`, 30, 180, 220);
}
function speakPhoto() {
  const p = draw("photo", DATA.writePhoto, 1)[0];
  speakTask("speakPhoto", "Speak About the Photo",
    photoHtml(p), 20, 90, 120, null, p.hint);
}
function listenSpeak() {
  const q = draw("speaking", DATA.speaking, 1)[0];
  speakTask("listenSpeak", "Listen then Speak",
    `<p class="meta">Listen to the question, then answer it out loud.</p>
     <button class="btn ghost" id="replay">${IC.sound} Play question</button>
     <details class="notes" style="margin-top:10px"><summary>Show the question as text</summary><div>${esc(q)}</div></details>`, 20, 90, 120,
    () => { $("#replay").onclick = () => speak(q); speak(q); });
}
// ---------- Grammar (data in grammar.js, AGPL-3.0, by Areso) ----------
function prettyTopic(t) { t = t.trim().replace(/\.$/, ""); return t.charAt(0).toUpperCase() + t.slice(1); }
const gNorm = s => String(s).toLowerCase().replace(/\s+/g, " ").trim();
function fillCard(c) {
  let q = c.q;
  const i = c.arg1 ? Math.floor(Math.random() * c.arg1.length) : 0;
  if (c.arg1) q = q.replace("%arg1", c.arg1[i]);
  if (c.arg2) q = q.replace("%arg2", c.tied ? c.arg2[i] : c.arg2[Math.floor(Math.random() * c.arg2.length)]);
  return q.replace(/%arg\d/g, "").replace(/\s+/g, " ").trim();
}
const accepted = c => (Array.isArray(c.a) ? c.a : [c.a]).map(gNorm);
const shownAnswer = c => (Array.isArray(c.a) ? c.a.filter(x => x && x !== "-")[0] || "no word needed" : c.a);
const fmtQ = q => esc(q).replace(/_([^_]+)_/g, "<b>$1</b>").replace(/\.\.\./g, "<span class=\"gap\">____</span>");

function grammarDeck(id) {
  stopAll(); window.scrollTo(0, 0);
  const deck = GRAMMAR.find(d => d.id === id);
  const cards = pick(deck.cards, Math.min(10, deck.cards.length));
  let idx = 0, correct = 0;
  const notes = deck.notes ? `<details class="notes"><summary>Grammar notes</summary><div>${deck.notes.replace(/_([^_]+)_/g, "<b>$1</b>")}</div></details>` : "";
  const next = () => {
    if (idx >= cards.length) {
      const pct = Math.round(correct / cards.length * 100);
      saveScore("g-" + id, pct);
      shell(esc(prettyTopic(deck.topic)), resultBox(pct, `${correct} of ${cards.length} correct.`) +
        `<div class="actions"><button class="btn" onclick="grammarDeck('${id}')">New set</button><a class="btn ghost" href="#/grammar">All topics</a></div>`);
      $(".clock").style.visibility = "hidden";
      return;
    }
    const c = cards[idx], q = fillCard(c);
    const typed = !c.opts;
    shell(esc(prettyTopic(deck.topic)), `${notes}
      <p class="prompt">${fmtQ(q)}</p>
      ${typed ? `<input class="text" id="ans" placeholder="${id === "irregular_verbs" ? "Type both forms, e.g. went gone" : "Type the missing word"}" autocomplete="off" spellcheck="false">
        <div class="actions"><button class="btn" id="submit">Check</button></div>`
      : `<div class="words">${c.opts.map(o => `<button class="word opt" data-v="${esc(o)}">${esc(o)}</button>`).join("")}</div>`}
      <div id="out"></div>`);
    $(".clock").style.visibility = "hidden";
    $("#progress").textContent = `Question ${idx + 1} of ${cards.length}`;
    let done = false;
    const check = val => {
      if (done) return; done = true;
      const ok = accepted(c).includes(gNorm(val));
      if (ok) correct++;
      idx++;
      app.querySelectorAll(".opt").forEach(b => {
        b.disabled = true;
        if (accepted(c).includes(gNorm(b.dataset.v))) b.classList.add("good");
        else if (b.dataset.v === val) b.classList.add("bad");
      });
      if (typed) { $("#ans").disabled = true; $("#submit").disabled = true; }
      $("#out").innerHTML = `<div class="result ${ok ? "good" : "bad"}">${ok ? "Correct!" : `Answer: <b>${esc(shownAnswer(c))}</b>`}</div>
        <div class="actions"><button class="btn" id="next">${idx < cards.length ? "Next" : "See results"}</button></div>`;
      $("#next").onclick = next; $("#next").focus();
    };
    if (typed) {
      $("#ans").focus();
      $("#ans").onkeydown = e => { if (e.key === "Enter") { e.preventDefault(); check($("#ans").value); } };
      $("#submit").onclick = () => check($("#ans").value);
    } else app.querySelectorAll(".opt").forEach(b => b.onclick = () => check(b.dataset.v));
  };
  next();
}

// ---------- Full mock test ----------
let MOCK = null;
// Mock test order and weights. R reading, W writing, L listening, S speaking.
// Writing and speaking weights are the shares published in the official 2026 scoring guide.
// No shares are published for reading and listening, so there each task type counts equally.
const MIXED = [1, 2, 3].flatMap(i => [
  { id: "cloze", name: `Read and Complete (${i} of 3)`, w: { R: 1 / 3 }, run: () => cloze() },
  { id: "listenType", name: `Listen and Type (set ${i} of 3)`, w: { L: 1 / 3 }, run: () => listenType(Array(2).fill(null), undefined, true) },
]);
const PHOTOS = [1, 2, 3].map(i => ({ id: "writePhoto", name: `Write About the Photo (${i} of 3)`, w: { W: 11 }, run: () => writePhoto() }));
const MOCK_STEPS = [
  { id: "readSelect", name: "Read and Select", w: { R: 1 }, run: () => readSelect() },
  { id: "fillBlank", name: "Fill in the Blanks", w: { R: 1 }, run: () => fillBlank() },
  ...MIXED,
  { id: "interactive", name: "Interactive Reading (1 of 2)", w: { R: 0.5 }, run: () => interactive("exp") },
  { id: "interactive", name: "Interactive Reading (2 of 2)", w: { R: 0.5 }, run: () => interactive("story") },
  { id: "interactiveListening", name: "Interactive Listening (1 of 2)", w: { L: 0.5, W: 11 }, run: () => interactiveListening("prof") },
  { id: "interactiveListening", name: "Interactive Listening (2 of 2)", w: { L: 0.5, W: 11 }, run: () => interactiveListening("student") },
  ...PHOTOS,
  { id: "interactiveWriting", name: "Interactive Writing", w: { W: 22 }, run: () => interactiveWriting() },
  { id: "speakPhoto", name: "Speak About the Photo", w: { S: 20 }, run: () => speakPhoto() },
  { id: "readSpeak", name: "Read, Then Speak", w: { S: 20 }, run: () => readSpeak() },
  { id: "interactiveSpeaking", name: "Interactive Speaking", w: { S: 40 }, run: () => interactiveSpeaking() },
  { id: "writing", name: "Writing Sample", w: { W: 22 }, run: () => writing() },
  { id: "speaking", name: "Speaking Sample", w: { S: 20 }, run: () => speaking() },
];
const SKILLS = { R: "Reading", W: "Writing", L: "Listening", S: "Speaking" };
const COMBINED = { Literacy: "RW", Comprehension: "RL", Conversation: "LS", Production: "WS" };
const round5 = x => Math.max(10, Math.min(160, Math.round(x / 5) * 5));
const toScale = pct => round5(10 + pct * 1.5);
const up5 = x => Math.min(160, Math.ceil(x / 5) * 5); // averages are rounded up, as in the real test

// Mock tests in progress are saved (per profile) so they can be continued another day.
const getOpenMocks = () => { try { return JSON.parse(STORE.getItem("etp-mocks")) || []; } catch (e) { return []; } };
function saveMock() {
  if (!MOCK) return;
  MOCK.updated = new Date().toISOString(); MOCK.adapt = { ...ADAPT };
  const { resume, ...keep } = MOCK;
  STORE.setItem("etp-mocks", JSON.stringify([keep, ...getOpenMocks().filter(m => m.id !== MOCK.id)].slice(0, 10)));
}
function dropMock(id) { STORE.setItem("etp-mocks", JSON.stringify(getOpenMocks().filter(m => m.id !== id))); }
const mockOwner = () => ({ save: snap => { if (MOCK) { MOCK.snap = snap; saveMock(); } }, clear: () => { if (MOCK) { MOCK.snap = null; saveMock(); } } });
function runMockStep() {
  const snap = MOCK.resume; MOCK.resume = null;
  beginRun(mockOwner(), snap);
  MOCK_STEPS[MOCK.step].run();
  window.scrollTo(0, 0);
}
function beginNewMock(btn) {
  btn.disabled = true; btn.textContent = "Loading questions…";
  for (const k in ADAPT) delete ADAPT[k]; // every new test starts at medium
  MOCK = { id: Date.now().toString(36), started: new Date().toISOString(), step: -1, results: {}, parts: {}, snap: null };
  saveMock();
  loadBank(ALL_BANKS).then(mockNext);
}
// exact = continue the unfinished task with the same questions and time left; otherwise restart that task.
function continueMock(id, exact) {
  const m = getOpenMocks().find(x => x.id === id); if (!m) return startMock();
  MOCK = { ...m, resume: exact ? m.snap : null };
  for (const k in ADAPT) delete ADAPT[k]; Object.assign(ADAPT, m.adapt || {});
  if (!exact) MOCK.snap = null;
  taskMode();
  loadBank(ALL_BANKS).then(() => { if (!MOCK) return; if (MOCK.step < 0) mockNext(); else runMockStep(); });
}
const when = iso => new Date(iso).toLocaleString(undefined, { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });
function openMocksHtml() {
  const list = getOpenMocks(); if (!list.length) return "";
  return `<div class="card"><h2>Continue a mock test</h2>${list.map(m => {
    const done = Object.keys(m.results || {}).length, st = MOCK_STEPS[Math.max(0, m.step)];
    return `<div class="saved"><div><b>Started ${when(m.started)}</b><span class="meta">${done} of ${MOCK_STEPS.length} tasks done · next: ${esc(st ? st.name : "")} · saved ${when(m.updated)}</span></div>
      <div class="actions">${m.snap ? `<button class="btn" onclick="continueMock('${m.id}', true)">Continue where I left off</button><button class="btn ghost" onclick="continueMock('${m.id}', false)">Restart this task</button>` : `<button class="btn" onclick="continueMock('${m.id}', false)">Continue</button>`}
      <button class="btn ghost" onclick="if(confirm('Delete this unfinished mock test?')){dropMock('${m.id}');startMock()}">Delete</button></div></div>`;
  }).join("")}${ACCT.current() ? "" : `<p class="meta">As a guest, these are kept until you close this tab. <a href="#/account">Sign in</a> to keep them on this device.</p>`}</div>`;
}
function startMock() {
  stopAll();
  MOCK = null;
  document.body.classList.remove("exam");
  loadWhisper(); // ready by the time the speaking tasks come up
  loadBank(ALL_BANKS); // the question banks too
  app.innerHTML = openMocksHtml() + `<div class="card">
    <h2>${getOpenMocks().length ? "Start a new mock test" : "Full mock test"}</h2>
    <p>All ${taskCount()} question types in ${PARTS.length} sections. It takes about an hour, and up to 80 minutes if you use all the time. Each task has its own timer and moves on when time runs out. You can't go back to an earlier task.</p>
    <ul class="checklist">
      <li>Allow the <b>microphone</b>, so the speaking tasks can be scored. The first time, a speech checker downloads in the background (about 77 MB, or 41 MB on phones). Your voice stays on your device.</li>
      <li>Turn your <b>sound on</b> for the listening tasks.</li>
      <li>Find a quiet place and don't pause between tasks, just like the real test.</li>
      <li>The Writing Sample and Speaking Sample at the end <b>count toward your score</b>, as in the real test.</li>
    </ul>
    <details class="tips dayrules"><summary>Practice under test-day rules</summary>
      <p>The real test checks these, so get used to them now.</p>
      <ul>
        <li>Be alone in a quiet, bright room with the door closed.</li>
        <li>Keep your eyes on the screen, even while you think. Looking at the keyboard to type is fine.</li>
        <li>No headphones or earbuds. Use your computer's speakers.</li>
        <li>No notes, pen or paper. Plan your answers in your head.</li>
        <li>Your phone is the second camera. Put it to your side, showing your screen and keyboard, and don't touch it.</li>
        <li>Before the real test, you scan the room and your ears with your phone. Have your ID ready and close every other program.</li>
      </ul>
      <p class="meta">Rules can change, so read the <a href="https://blog.englishtest.duolingo.com/duolingo-english-test-setup-secondary-camera-room-scan" target="_blank" rel="noopener">official setup guide</a> before your test.</p></details>
    <p class="meta">You'll get an estimated overall score on the 10–160 scale, four skill scores and four combined scores. It's an estimate from this site's own questions and grading, not an official score.</p>
    <div class="actions"><button class="btn" id="mockbegin" onclick="beginNewMock(this)">Begin</button><button class="btn ghost" onclick="go('#/')">Cancel</button></div>
  </div>`;
  window.scrollTo(0, 0);
}
// The eight sections of the test, each opened by a short card, as in the real one.
const PARTS = [
  { first: 0, name: "Read and Select", facts: [["Number of words", "15–18"], ["Time per word", "0:05"]] },
  { first: 1, name: "Fill in the Blanks", facts: [["Number of sentences", "8"], ["Time per sentence", "0:20"]] },
  { first: 2, name: "Read and Complete, Listen and Type", facts: [["Passages and sentences", "3 and 6"], ["Time for each", "3:00 or 1:00"]] },
  { first: 8, name: "Interactive Reading", facts: [["Number of passages", "2"], ["Time per passage", "7:00 or 8:00"]] },
  { first: 10, name: "Interactive Listening", facts: [["Number of conversations", "2"], ["Time per conversation", "7:45"]] },
  { first: 12, name: "Writing", facts: [["Number of photos", "3"], ["Writing questions", "2"]] },
  { first: 16, name: "Speaking", facts: [["Speaking tasks", "3"], ["Time per answer", "1:30 or 0:35"]] },
  { first: 19, name: "Writing Sample and Speaking Sample", facts: [["Writing time", "5:00"], ["Speaking time", "3:00"]] },
];
function sectionIntro(n, start) {
  const p = PARTS[n];
  shell(p.name, `<div class="secbar" style="--n:${n}"><b>Section ${n + 1}</b><div>${PARTS.map((_, i) => `<i class="${i < n ? "done" : i === n ? "now" : ""}"></i>`).join("")}</div></div>
    <h2>${p.name}</h2><div class="facts">${p.facts.map(f => `<div><small>${f[0]}</small><b>${f[1]}</b></div>`).join("")}</div>
    <div class="actions"><button class="btn" id="go">Continue</button></div>`, "");
  let gone = false;
  const go = () => { if (gone) return; gone = true; stopAll(); start(); window.scrollTo(0, 0); };
  $("#go").onclick = go;
  startTimer(10, go, "");
}
function mockNext() {
  stopAll();
  MOCK.step++; MOCK.snap = null;
  if (MOCK.step >= MOCK_STEPS.length) return mockResults();
  saveMock();
  const part = PARTS.findIndex(p => p.first === MOCK.step);
  if (part >= 0) { sectionIntro(part, runMockStep); window.scrollTo(0, 0); return; }
  runMockStep();
}
function mockRecord(pct, parts) {
  const st = MOCK_STEPS[MOCK.step];
  if (!st) return;
  MOCK.results[MOCK.step] = pct;
  if (parts) MOCK.parts[MOCK.step] = parts;
  saveMock();
  // After the task's result screen renders, swap its "try again" buttons for Continue.
  setTimeout(() => {
    if (!MOCK) return;
    app.querySelectorAll(".actions").forEach(a => a.querySelectorAll("button").forEach(b => { if (!/Exit test/.test(b.textContent)) b.remove(); }));
    const holder = app.querySelectorAll(".actions");
    const last = holder.length ? holder[holder.length - 1] : (() => { const d = document.createElement("div"); d.className = "actions"; $(".card").appendChild(d); return d; })();
    last.innerHTML = `<button class="btn" id="mockcont">${MOCK.step + 1 < MOCK_STEPS.length ? "Continue to next task →" : "See my score"}</button>`;
    $("#mockcont").onclick = mockNext;
    $("#mockcont").focus();
    const t = $(".timer"); if (t) t.textContent = "done";
  }, 0);
}
// Skill score = weighted average of its tasks. Combined = average of two skills. Overall = average of four skills.
function computeScores(results, parts = {}) {
  const skill = {};
  for (const k of Object.keys(SKILLS)) {
    let sum = 0, weight = 0;
    MOCK_STEPS.forEach((st, i) => {
      const v = parts[i] && k in parts[i] ? parts[i][k] : results[i];
      if (st.w[k] && typeof v === "number") { sum += v * st.w[k]; weight += st.w[k]; }
    });
    skill[k] = weight ? toScale(sum / weight) : null;
  }
  const combined = {};
  for (const [name, pair] of Object.entries(COMBINED)) {
    const a = skill[pair[0]], b = skill[pair[1]];
    combined[name] = a === null || b === null ? (a ?? b) : up5((a + b) / 2);
  }
  const have = Object.values(skill).filter(x => x !== null);
  const overall = have.length ? up5(have.reduce((a, b) => a + b, 0) / have.length) : null;
  return { overall, skill, combined, complete: have.length === 4 };
}
function gauge(score) {
  const len = Math.PI * 90, part = score === null ? 0 : (score - 10) / 150;
  return `<div class="gauge"><svg viewBox="0 0 220 124" aria-hidden="true"><path d="M20 112a90 90 0 0 1 180 0"/><path class="fill" d="M20 112a90 90 0 0 1 180 0" style="stroke-dasharray:${(len * part).toFixed(1)} 999${part ? "" : ";stroke:none"}"/></svg>
    <div class="bigscore">${score ?? "—"}</div><small>10</small><small>160</small></div>`;
}
function mockResults() {
  const res = MOCK.results;
  const sc = computeScores(res, MOCK.parts);
  const skipped = MOCK_STEPS.filter((s, i) => typeof res[i] !== "number").map(s => s.name);
  if (sc.overall !== null) {
    const hist = getMockHistory();
    hist.unshift({ date: new Date().toISOString().slice(0, 10), overall: sc.overall, skills: Object.fromEntries(Object.entries(sc.skill).map(([k, v]) => [SKILLS[k], v])), combined: sc.combined });
    STORE.setItem("etp-mock", JSON.stringify(hist.slice(0, 20)));
  }
  dropMock(MOCK.id);
  MOCK = null;
  document.body.classList.remove("exam");
  const tile = (label, v) => `<div><b>${v ?? "—"}</b><span>${label}</span>${bar(onScale(v))}</div>`, low = lowSkill(Object.fromEntries(Object.entries(sc.skill).map(([k, v]) => [SKILLS[k], v])));
  app.innerHTML = `<div class="card">
    <h2 style="text-align:center">Your estimated score</h2>
    ${gauge(sc.overall)}
    <p class="meta">${levelText(sc.overall)}</p>
    <h3>Skills</h3>
    <div class="subs">${Object.entries(SKILLS).map(([k, n]) => tile(n, sc.skill[k])).join("")}</div>
    <h3>Combined</h3>
    <div class="subs">${Object.entries(COMBINED).map(([n, p]) => tile(`${n} <small>(${SKILLS[p[0]]} + ${SKILLS[p[1]]})</small>`, sc.combined[n])).join("")}</div>
    ${skipped.length ? `<p class="meta">Not scored (no answer, or no speech recognition): ${skipped.join(", ")}. These were left out.${sc.complete ? "" : " Some skills have no score, so the overall score is incomplete."}</p>` : ""}
    <h3>Task by task</h3>
    <table class="tbl">${MOCK_STEPS.map((s, i) => `<tr><td>${s.name}</td><td>${Object.keys(s.w).map(k => SKILLS[k]).join(", ")}</td><td>${typeof res[i] === "number" ? res[i] + "%" : "—"}</td></tr>`).join("")}</table>
    <p class="meta">How this works: each task gets a percentage, and a skill's score is the weighted average of its tasks on the 10–160 scale. Writing and speaking use the weights published in the official 2026 scoring guide: for example, Interactive Speaking is 40% of Speaking, and the three photo descriptions are 33% of Writing. The overall score is the average of the four skills, rounded up to the nearest 5. Writing and speaking are graded by this site's automatic rubric, which can't judge pronunciation or every grammar mistake. This is an estimate, not an official score: use the official free practice test at englishtest.duolingo.com to check your level.</p>
    <div class="actions"><button class="btn" onclick="startMock()">Take another mock test</button><a class="btn ghost" href="#/progress">My progress</a><a class="btn ghost" href="#/practice${low ? "/" + low.toLowerCase() : ""}">Practice ${low || "by section"}</a></div>
  </div>`;
  window.scrollTo(0, 0);
}
function levelText(score) {
  if (score === null) return "";
  // Levels and IELTS equivalents from the official 2026 score comparison table.
  const bands = [[155, "C2, similar to IELTS 8–9. You use English with ease in almost any situation."], [130, "C1, similar to IELTS 7–8. You can handle demanding academic and professional English."], [100, "B2, similar to IELTS 5.5–6.5. You can handle most study and work situations."],
    [60, "B1, similar to IELTS 4–5.5. You can communicate on familiar topics."], [0, "A1–A2, below IELTS 4. Focus on core vocabulary and short, correct sentences."]];
  return "Rough level: " + bands.find(([min]) => score >= min)[1];
}
function getMockHistory() { try { return JSON.parse(STORE.getItem("etp-mock") || "[]"); } catch (e) { return []; } }
function exitMock() { go("#/"); }


buildMenu();
window.addEventListener("hashchange", route);
route();
