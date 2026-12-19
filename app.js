const app = document.getElementById("app");
let timerId = null;
let recog = null;

const SECTIONS = [
  { group: "Reading", items: [
    { id: "readSelect", name: "Read and Select", desc: "Is it a real word? 5 seconds per word.", run: () => readSelect() },
    { id: "fillBlank", name: "Fill in the Blanks", desc: "Finish one word in a sentence. 20 s each.", run: () => fillBlank() },
    { id: "cloze", name: "Read and Complete", desc: "Restore the missing letters in a passage. 3 min.", run: () => cloze() },
    { id: "interactive", name: "Interactive Reading", desc: "One passage, five question types. 7 min.", run: () => interactive() },
  ]},
  { group: "Listening", items: [
    { id: "listenType", name: "Listen and Type", desc: "Type the sentence you hear. 90 sentences in 3 levels, 1 min each.", run: () => listenMenu() },
    { id: "interactiveListening", name: "Interactive Listening", desc: "Choose your replies in a conversation, then summarize it. 7 min 45 s.", run: () => interactiveListening() },
  ]},
  { group: "Writing", items: [
    { id: "writePhoto", name: "Write About the Photo", desc: "Write one or more sentences about a photo. 1 min.", run: () => writePhoto() },
    { id: "interactiveWriting", name: "Interactive Writing", desc: "Write for 5 min, then answer a follow-up for 3 min.", run: () => interactiveWriting() },
    { id: "writing", name: "Writing Sample", desc: "Write a full answer to a question. 5 min.", run: () => writing() },
  ]},
  { group: "Speaking", items: [
    { id: "readSpeak", name: "Read, Then Speak", desc: "Read a prompt, then speak for up to 90 s.", run: () => readSpeak() },
    { id: "speakPhoto", name: "Speak About the Photo", desc: "Describe a photo out loud for up to 90 s.", run: () => speakPhoto() },
    { id: "interactiveSpeaking", name: "Interactive Speaking", desc: "Answer 6 spoken questions, 35 s each.", run: () => interactiveSpeaking() },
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
const esc = s => s.replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const norm = s => s.toLowerCase().replace(/[\u2018\u2019]/g, "'").replace(/[^a-z0-9' ]/g, " ").split(/\s+/).filter(Boolean);
const wordCount = s => (s.trim().match(/\S+/g) || []).length;

function stopAll() {
  clearInterval(timerId); timerId = null;
  if (recog) { recog.abort(); recog = null; }
  stopSpeech();
}
const NOT_SCORED = "Your answer couldn't be checked, so it has no score. Allow the microphone and check your connection, then try again.";
const heard = label => t => { const l = $("#live"); if (l) l.textContent = t ? label + t : "🎤 Recording…"; };
// Ends the recording without throwing it away, and gives the transcript (null = couldn't be checked).
function endRecording() {
  const r = recog; recog = null;
  stopAll();
  return r ? r.stop() : Promise.resolve(null);
}

function startTimer(seconds, onEnd) {
  clearInterval(timerId);
  let left = seconds;
  const el = $(".timer");
  const draw = () => {
    if (!el) return;
    el.textContent = `${Math.floor(left / 60)}:${String(left % 60).padStart(2, "0")}`;
    el.classList.toggle("low", left <= 10);
  };
  draw();
  timerId = setInterval(() => {
    left--; draw();
    if (left <= 0) { clearInterval(timerId); timerId = null; onEnd(); }
  }, 1000);
}

// Progress lasts only while this tab is open (sessionStorage), and is gone when the tab closes.
const STORE = window.sessionStorage;
try { localStorage.removeItem("etp-best"); localStorage.removeItem("etp-mock"); } catch (e) {} // clear scores saved by older versions
function getBest() { try { return JSON.parse(STORE.getItem("etp-best") || "{}"); } catch (e) { return {}; } }
function saveScore(id, pct) {
  if (MOCK) mockRecord(pct);
  if (pct === null || pct === undefined) return;
  const best = getBest();
  if (best[id] === undefined || pct > best[id]) { best[id] = pct; STORE.setItem("etp-best", JSON.stringify(best)); }
}

function shell(title, inner) {
  app.innerHTML = `
    <div class="bar">
      ${MOCK ? `<button class="btn ghost" onclick="exitMock()">✕ Exit test</button>` : `<a class="btn ghost" href="#/practice">← Section practice</a>`}
      ${MOCK ? `<span class="mocktag">Task ${MOCK.step + 1} of ${MOCK_STEPS.length}</span>` : ""}
      <span class="progress" id="progress"></span>
      <span class="timer">0:00</span>
    </div>
    <div class="card"><h2>${title}</h2>${inner}</div>`;
}

function resultBox(pct, extra = "") {
  const cls = pct >= 70 ? "good" : pct < 40 ? "bad" : "";
  return `<div class="result ${cls}"><b>Score: ${pct}%</b>${extra ? "<br>" + extra : ""}</div>`;
}

// Word-level comparison of what the user typed/said against the target.
function diffWords(target, typed) {
  const t = norm(target), u = norm(typed);
  const dp = Array.from({ length: t.length + 1 }, () => Array(u.length + 1).fill(0));
  for (let i = t.length - 1; i >= 0; i--)
    for (let j = u.length - 1; j >= 0; j--)
      dp[i][j] = t[i] === u[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
  let i = 0, j = 0, html = [];
  while (i < t.length || j < u.length) {
    if (i < t.length && j < u.length && t[i] === u[j]) { html.push(`<span class="ok">${esc(t[i])}</span>`); i++; j++; }
    else if (j < u.length && (i >= t.length || dp[i][j + 1] >= dp[i + 1][j])) { html.push(`<span class="no">${esc(u[j])}</span>`); j++; }
    else { html.push(`<span class="add">${esc(t[i])}</span>`); i++; }
  }
  const matched = dp[0][0];
  const pct = Math.round((2 * matched) / (t.length + u.length || 1) * 100);
  return { pct, html: `<div class="diff">${html.join(" ")}</div>` };
}

// ---------- Pages and navigation ----------
const ICON = { Reading: "📖", Listening: "🎧", Writing: "✍️", Speaking: "🎤", "Extra practice (older task formats)": "➕" };
const CHECK = `<svg viewBox="0 0 24 24" class="tick" aria-hidden="true"><circle cx="12" cy="12" r="12"/><path d="M7 12.5l3.2 3.2L17 9" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const WAVE = `<svg class="wave" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden="true"><path d="M0 50 C 240 10, 420 10, 620 40 S 1000 80, 1200 40 S 1380 20, 1440 30 L1440 80 L0 80 Z"/></svg>`;
function go(h) { if (location.hash === h) route(); else location.hash = h; }
function home() { go("#/"); }
const grammarTotal = () => GRAMMAR.reduce((n, d) => n + d.cards.length, 0);
const taskCount = () => SECTIONS.slice(0, 4).reduce((n, g) => n + g.items.length, 0);
function findTask(id) { for (const g of SECTIONS) for (const s of g.items) if (s.id === id) return s; return null; }

function buildMenu() {
  const groups = SECTIONS.slice(0, 4);
  $("#menu").innerHTML = `
    <li><a data-k="mock" href="#/mock">Mock test</a></li>
    <li class="dd"><a data-k="practice" href="#/practice">Section practice <i>▾</i></a>
      <div class="drop">${groups.map(g => `<a href="#/practice/${g.group.toLowerCase()}">${ICON[g.group]} ${g.group}</a>`).join("")}<a href="#/practice">All sections</a></div></li>
    <li class="dd"><a data-k="types" href="#/practice">Question types <i>▾</i></a>
      <div class="drop wide">${groups.map(g => `<div><h5>${g.group}</h5>${g.items.map(t => `<a href="#/task/${t.id}">${t.name}</a>`).join("")}</div>`).join("")}</div></li>
    <li><a data-k="grammar" href="#/grammar">Grammar</a></li>
    <li><a data-k="progress" href="#/progress">My progress</a></li>`;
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
    if (!confirm("Leave the mock test? Your progress in this test will be lost.")) { history.replaceState(null, "", "#/mock"); return; }
    MOCK = null;
  }
  stopAll();
  setActive(path);
  document.body.classList.remove("menu-open");
  const [, a, b] = path.split("/");
  if (a === "practice") return practicePage(b);
  if (a === "task" && findTask(b)) { taskMode(); return findTask(b).run(); }
  if (a === "grammar" && b && GRAMMAR.some(d => d.id === b)) { taskMode(); return grammarDeck(b); }
  if (a === "grammar") return grammarPage();
  if (a === "progress") return progressPage();
  if (a === "mock") { taskMode(); return startMock(); }
  if (a === "credits") { page("plain", ""); return credits(); }
  landing();
}

function landing() {
  const groups = SECTIONS.slice(0, 4);
  page("landing", `
    <section class="hero">
      <div class="heroin">
        <div class="herotext">
          <p class="eyebrow">Free English proficiency test practice</p>
          <h1>Walk into test day <span>already knowing every task</span></h1>
          <p class="lead">Practice all ${taskCount()} current question types with real-style timers, then sit a full ${MOCK_STEPS.length}-task mock test. You get an estimated 10–160 score, four skill scores and four combined scores, so you know exactly what to work on.</p>
          <div class="cta">
            <a class="bigbtn primary" href="#/mock">Take a mock test</a>
            <a class="bigbtn secondary" href="#/practice">Practice by section</a>
          </div>
          <p class="fine">Free · no sign-up · works in your browser</p>
        </div>
        <div class="featcard">
          <h3>What you get</h3>
          <ul>
            <li><span>Every current question type, with matching timers</span>${CHECK}</li>
            <li><span>A full ${MOCK_STEPS.length}-task timed mock test</span>${CHECK}</li>
            <li><span>Rubric feedback on writing and speaking</span>${CHECK}</li>
            <li><span>Four skill scores and four combined scores</span>${CHECK}</li>
            <li><span>${grammarTotal()} grammar questions in ${GRAMMAR.length} topics</span>${CHECK}</li>
            <li><span>Private: progress is kept only while your tab is open</span>${CHECK}</li>
          </ul>
        </div>
      </div>
      ${WAVE}
    </section>
    <section class="band">
      <div class="bandin">
        <h2>How it works</h2>
        <div class="steps">
          <div><b>1</b><h4>Take a mock test</h4><p>About an hour, every task type in a row, no pauses, like the real thing.</p></div>
          <div><b>2</b><h4>Find your weak skills</h4><p>See your Reading, Writing, Listening and Speaking scores side by side.</p></div>
          <div><b>3</b><h4>Drill those tasks</h4><p>Practice one question type at a time until it feels easy, then test again.</p></div>
        </div>
      </div>
    </section>
    <section class="types">
      <div class="wrapin">
        <h2>Practice any question type</h2>
        <p class="sub">Each one opens on its own, with new questions every time.</p>
        <div class="typegrid">${groups.map(g => `
          <div class="typecol"><h3>${ICON[g.group]} ${g.group}</h3>${g.items.map(t => `<a href="#/task/${t.id}"><b>${t.name}</b><small>${t.desc}</small></a>`).join("")}</div>`).join("")}
        </div>
      </div>
    </section>
    <section class="more">
      <div class="wrapin twocol">
        <div class="card"><h3>📚 Grammar drills</h3><p class="meta">${grammarTotal()} questions on articles, prepositions, phrasal verbs, irregular verbs and more.</p><a class="bigbtn secondary small" href="#/grammar">Open grammar</a></div>
        <div class="card"><h3>🎯 Check with the official test</h3><p class="meta">The test maker offers free practice tests with an estimated score. Use them to confirm your level before test day.</p><a class="bigbtn secondary small" href="https://englishtest.duolingo.com" target="_blank" rel="noopener">Official practice ↗</a></div>
      </div>
    </section>`);
}

function practicePage(focus) {
  const best = getBest();
  const match = focus ? SECTIONS.filter(g => g.group.toLowerCase() === focus) : [];
  const groups = match.length ? match : SECTIONS;
  page("plain", `
    <div class="pagehead"><h1>${match.length ? `${ICON[match[0].group]} ${match[0].group} practice` : "Section practice"}</h1>
      <p class="sub">Pick a question type. Every attempt draws new questions, and your best score is kept until you close this tab.</p>
      ${match.length ? `<p><a href="#/practice">← All sections</a></p>` : ""}</div>
    ${groups.map(g => `
      <div class="group">${ICON[g.group] || ""} ${g.group}</div>
      <div class="grid">
        ${g.items.map(s => `
          <a class="tile" href="#/task/${s.id}">
            <b>${s.name}</b><small>${s.desc}</small>
            ${best[s.id] !== undefined ? `<div class="best">Best: ${best[s.id]}%</div>` : ""}
          </a>`).join("")}
      </div>`).join("")}`);
}

function grammarPage() {
  const best = getBest();
  page("plain", `
    <div class="pagehead"><h1>📚 Grammar</h1><p class="sub">${grammarTotal()} questions in ${GRAMMAR.length} topics. Each round is 10 random questions with instant feedback.</p></div>
    <div class="grid">
      ${GRAMMAR.map(d => `
        <a class="tile" href="#/grammar/${d.id}">
          <b>${esc(prettyTopic(d.topic))}</b><small>${d.cards.length} questions</small>
          ${best["g-" + d.id] !== undefined ? `<div class="best">Best: ${best["g-" + d.id]}%</div>` : ""}
        </a>`).join("")}
    </div>
    <p class="meta" style="margin-top:18px">Grammar exercises adapted from <a href="https://github.com/Areso/English-exercises" target="_blank" rel="noopener">English-exercises</a> by Areso (AGPL-3.0).</p>`);
}

function progressPage() {
  const best = getBest();
  const rows = SECTIONS.flatMap(g => g.items.map(s => ({ g: g.group, s, v: best[s.id] })));
  const tried = rows.filter(r => r.v !== undefined);
  page("plain", `
    <div class="pagehead"><h1>My progress</h1><p class="sub">Kept only while this tab is open. Closing the tab clears it, and nothing is stored anywhere else.</p></div>
    ${lastMockHtml() || `<div class="group">Your mock tests</div><div class="card"><p>You haven't taken a mock test yet.</p><a class="bigbtn primary small" href="#/mock">Take a mock test</a></div>`}
    <div class="group">Best score by question type</div>
    <div class="card">${tried.length ? `<table class="tbl">${rows.map(r => `<tr><td><a href="#/task/${r.s.id}">${r.s.name}</a></td><td class="meta">${r.g.replace(" (older task formats)", "")}</td><td class="mcell">${r.v !== undefined ? `<div class="meter"><i style="width:${r.v}%"></i></div>` : ""}</td><td><b>${r.v !== undefined ? r.v + "%" : "—"}</b></td></tr>`).join("")}</table>` : `<p class="meta">No practice yet. <a href="#/practice">Start practicing</a>.</p>`}</div>
    <div class="actions"><button class="btn ghost" onclick="if(confirm('Clear all saved scores and mock test results?')){STORE.removeItem('etp-best');STORE.removeItem('etp-mock');progressPage();}">Reset all progress</button></div>`);
}

function openSection(id) {
  if (location.hash !== "#/task/" + id) { location.hash = "#/task/" + id; return; }
  stopAll();
  const t = findTask(id); if (t) { t.run(); window.scrollTo(0, 0); }
}

// ---------- Read and Select ----------
function wordSelectRound(id, title, instructions, seconds, count, audio) {
  const nReal = Math.floor(count / 2) + Math.floor(Math.random() * 3) - 1;
  const items = shuffle([
    ...pick(DATA.realWords, nReal).map(w => ({ w, real: true })),
    ...pick(DATA.fakeWords, count - nReal).map(w => ({ w, real: false })),
  ]);
  shell(title, `
    <p class="meta">${instructions}</p>
    <div class="words">${items.map((it, i) => `
      <button class="word" data-i="${i}">${audio ? `🔊 ${i + 1}` : esc(it.w)}</button>`).join("")}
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
  const text = pick(DATA.cloze, 1)[0];
  const firstEnd = text.indexOf(". ") + 2;
  const first = text.slice(0, firstEnd), rest = text.slice(firstEnd);
  const tokens = rest.split(/([A-Za-z]+)/);
  let wordIdx = 0;
  const blanks = [];
  const html = tokens.map(tok => {
    if (!/^[A-Za-z]+$/.test(tok)) return esc(tok);
    const isBlank = wordIdx++ % 2 === 1 && tok.length >= 2;
    if (!isBlank) return esc(tok);
    const keep = Math.ceil(tok.length / 2);
    const missing = tok.slice(keep);
    blanks.push(missing);
    return `${esc(tok.slice(0, keep))}<input data-b="${blanks.length - 1}" maxlength="${missing.length}" style="width:${missing.length + 1.6}ch" autocomplete="off" spellcheck="false">`;
  }).join("");
  shell("Read and Complete", `
    <p class="meta">Type the missing letters to complete the text below.</p>
    <div class="cloze">${esc(first)}${html}</div>
    <div class="actions"><button class="btn" id="submit">Submit</button></div>
    <div id="out"></div>`);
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
  easy: { name: "Easy", desc: "Everyday sentences, 11–14 words" },
  medium: { name: "Medium", desc: "Study, work and travel, 15–17 words" },
  hard: { name: "Hard", desc: "Academic sentences, 20–23 words" },
};
const listenQueue = {};
function drawListen(level, n) {
  const out = [];
  while (out.length < n) {
    if (!listenQueue[level] || !listenQueue[level].length) listenQueue[level] = shuffle(DATA.listenLevels[level]).filter(s => !out.includes(s));
    out.push(listenQueue[level].pop());
  }
  return out;
}
function listenMixed(perLevel) { return Object.keys(LISTEN_LEVELS).flatMap(l => drawListen(l, perLevel)); }

function listenMenu() {
  const best = getBest();
  const tile = (id, name, desc) => `<button class="tile" onclick="listenPractice('${id}')"><b>${name}</b><small>${desc}</small>${best["listenType-" + id] !== undefined ? `<div class="best">Best: ${best["listenType-" + id]}%</div>` : ""}</button>`;
  shell("Listen and Type", `
    <p class="meta">Type each sentence you hear. Each one plays by itself once, then you can replay it 2 more times. You have 1 minute per sentence. After you answer, you can replay it as often as you like, at normal or slow speed.</p>
    <div class="grid">
      ${Object.entries(LISTEN_LEVELS).map(([id, l]) => tile(id, l.name, `${l.desc}. ${DATA.listenLevels[id].length} sentences, 10 per round.`)).join("")}
      ${tile("mixed", "Mixed", "2 easy, 2 medium and 2 hard, getting harder as you go, like the mock test.")}
    </div>`);
  $(".timer").style.display = "none";
}
function listenPractice(level) {
  stopAll();
  listenType(level === "mixed" ? listenMixed(2) : drawListen(level, 10), level);
  window.scrollTo(0, 0);
}

function listenType(items, level) {
  let idx = 0, total = 0;
  const missed = [];
  const next = () => {
    if (idx >= items.length) {
      stopAll();
      const pct = Math.round(total / items.length);
      shell("Listen and Type", resultBox(pct, `Average across ${items.length} sentences.`) +
        (missed.length ? `<h3>Sentences to review</h3><table class="tbl">${missed.map((m, i) => `<tr><td><button class="btn ghost" data-m="${i}" aria-label="Play sentence">🔊</button></td><td>${esc(m.s)}</td><td><b>${m.pct}%</b></td></tr>`).join("")}</table>` : "") +
        `<div class="actions"><button class="btn" onclick="listenPractice('${level}')">New set</button><button class="btn ghost" onclick="openSection('listenType')">Change level</button></div>`);
      app.querySelectorAll("[data-m]").forEach(b => b.onclick = () => speak(missed[+b.dataset.m].s));
      $(".timer").textContent = "done";
      if (level) saveScore("listenType-" + level, pct);
      saveScore("listenType", pct);
      return;
    }
    const target = items[idx];
    let plays = 2; // replays left after the automatic first play
    shell("Listen and Type", `
      <p class="meta">Type the statement that you hear. It plays by itself once, then you can replay it 2 more times.</p>
      <button class="btn ghost" id="play">🔊 Replay (2 left)</button>
      <div style="margin-top:14px"><textarea id="ans" style="min-height:150px" placeholder="Type what you hear" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false"></textarea></div>
      <div class="actions"><button class="btn" id="submit">Submit</button></div>
      <div id="out"></div>`);
    $("#progress").textContent = `Question ${idx + 1} of ${items.length}`;
    $("#play").onclick = () => {
      if (plays <= 0) return;
      plays--; speak(target);
      $("#play").textContent = `🔊 Replay (${plays} left)`;
      if (!plays) $("#play").disabled = true;
      $("#ans").focus();
    };
    $("#ans").onkeydown = e => { if (e.key === "Enter") { e.preventDefault(); finish(); } };
    let done = false;
    const finish = () => {
      if (done) return; done = true; stopAll();
      const d = diffWords(target, $("#ans").value);
      total += d.pct; idx++;
      if (d.pct < 100) missed.push({ s: target, pct: d.pct });
      $("#ans").disabled = true; $("#submit").disabled = true; $("#play").disabled = true;
      $("#out").innerHTML = resultBox(d.pct, `<b>Correct:</b> ${esc(target)}`) +
        (d.pct < 100 ? `<div class="meta">Your answer compared with the correct one (crossed out = wrong or extra, dashed = missing):</div>${d.html}` : "") +
        `<div class="actions"><button class="btn" id="next">${idx < items.length ? "Next" : "See results"}</button>
         <button class="btn ghost" id="again">🔊 Replay</button><button class="btn ghost" id="slow">🐢 Slow</button></div>`;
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
const LINKERS = ["however", "because", "although", "therefore", "for example", "for instance", "in addition", "also", "moreover", "as a result", "on the other hand", "first", "second", "finally", "in conclusion", "while", "since", "so that", "instead", "especially", "such as", "overall", "besides", "even though", "then", "after that"];
const STOP = new Set("the a an and or but of to in on at for with about from this that these those your you what which who why how do does did is are was were be been have has had would could should will can your my me i it its as by if not any some".split(" "));
const clamp01 = x => Math.max(0, Math.min(1, x));
function gradeResponse(text, target, prompt, spoken) {
  const words = norm(text), n = words.length;
  const parts = [];
  const add = (name, max, frac, tip) => parts.push({ name, max, score: Math.round(max * clamp01(frac)), tip });
  const W = spoken ? { len: 40, voc: 25, link: 20, rel: 15 } : { len: 30, voc: 20, sent: 15, link: 15, mech: 10, rel: 10 };
  add("Length", W.len, n / target, n < target ? `Aim for at least ${target} words. You had ${n}.` : "Good length.");
  const ttr = n ? new Set(words).size / n : 0, long = n ? words.filter(w => w.length >= 7).length / n : 0;
  add("Vocabulary", W.voc, n < 5 ? 0 : 0.6 * clamp01((ttr - 0.35) / 0.35) + 0.4 * clamp01(long / 0.15),
    long < 0.1 ? "Use more precise, longer words (e.g. 'enormous' instead of 'very big')." : "Good range of words.");
  if (!spoken) {
    const sents = text.split(/[.!?]+/).map(s => s.trim()).filter(Boolean);
    const avg = sents.length ? n / sents.length : 0;
    const f = avg === 0 ? 0 : avg < 6 ? avg / 6 * 0.6 : avg <= 24 ? 1 : avg <= 35 ? 0.7 : 0.4;
    add("Sentences", W.sent, f, avg > 24 ? "Some sentences are very long. Split them up." : avg < 8 ? "Combine short sentences with words like 'because' or 'which'." : "Sentence length is good.");
  }
  const low = " " + words.join(" ") + " ";
  const linkCount = LINKERS.filter(l => low.includes(" " + l + " ")).length;
  add("Linking words", W.link, linkCount / 3, linkCount < 3 ? "Connect ideas with words like 'however', 'because', 'for example'." : "Good use of linking words.");
  if (!spoken) {
    const sents = text.split(/(?<=[.!?])\s+/).filter(s => s.trim());
    let issues = 0;
    sents.forEach(s => { if (/^[a-z]/.test(s.trim())) issues++; });
    if (text.trim() && !/[.!?]$/.test(text.trim())) issues++;
    if (/(^|\s)i(\s|')/.test(text)) issues++;
    if (/\b(\w+)\s+\1\b/i.test(text)) issues++;
    add("Mechanics", W.mech, n ? 1 - issues / 4 : 0, issues ? "Check capital letters, the word 'I', end punctuation and repeated words." : "No basic mistakes found.");
  }
  const keys = [...new Set(norm(prompt || "").filter(w => w.length >= 4 && !STOP.has(w)))];
  const hits = keys.filter(k => words.some(w => w.startsWith(k.slice(0, Math.max(4, k.length - 2))))).length;
  add("Relevance", W.rel, keys.length ? hits / Math.min(2, keys.length) : 1, hits < 2 && keys.length ? "Stay closer to the question and use its key words." : "On topic.");
  const pct = n ? parts.reduce((s, p) => s + p.score, 0) : 0;
  return { pct, parts, n };
}
function gradeHtml(g, label = "Score") {
  const cls = g.pct >= 70 ? "good" : g.pct < 40 ? "bad" : "";
  return `<div class="result ${cls}"><b>${label}: ${g.pct}%</b> · ${g.n} words</div>
    <table class="tbl rubric">${g.parts.map(p => `<tr><td>${p.name}</td><td><b>${p.score}</b>/${p.max}</td><td class="meta">${esc(p.tip)}</td></tr>`).join("")}</table>
    <p class="meta">Automatic grading by this site's own rubric. It checks length, vocabulary, structure and relevance, not full grammar, so treat it as a guide.</p>`;
}

// ---------- Read and Select (one word at a time) ----------
function readSelect(count = 16) {
  const nReal = Math.floor(count / 2) + Math.floor(Math.random() * 3) - 1;
  const items = shuffle([
    ...pick(DATA.realWords, nReal).map(w => ({ w, real: true })),
    ...pick(DATA.fakeWords, count - nReal).map(w => ({ w, real: false })),
  ]);
  let idx = 0;
  const answers = [];
  const show = () => {
    if (idx >= items.length) return done();
    shell("Read and Select", `
      <p class="meta">Is this a real English word? You have 5 seconds for each word.</p>
      <div class="bigword">${esc(items[idx].w)}</div>
      <div class="actions center"><button class="btn" id="yes">Yes, it's real</button><button class="btn ghost" id="no">No</button></div>`);
    $("#progress").textContent = `Word ${idx + 1} of ${items.length}`;
    const answer = v => { if (answers.length > idx) return; answers.push(v); clearInterval(timerId); idx++; show(); };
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
      return it.real ? `<button class="${cls}" data-say="${esc(it.w)}" title="Hear it">🔊 ${esc(it.w)} ✓ real</button>` : `<span class="${cls}">${esc(it.w)} ✗ fake</span>`;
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
function fillBlank(n = 6) {
  const items = pick(DATA.fillBlank, n);
  let idx = 0, correct = 0;
  const next = () => {
    if (idx >= items.length) {
      stopAll();
      const pct = Math.round(correct / items.length * 100);
      shell("Fill in the Blanks", resultBox(pct, `${correct} of ${items.length} correct.`) +
        `<div class="actions"><button class="btn" onclick="openSection('fillBlank')">New set</button></div>`);
      $(".timer").textContent = "done";
      saveScore("fillBlank", pct);
      return;
    }
    const it = items[idx], given = it.w.slice(0, it.show), rest = it.w.slice(it.show);
    const [before, after] = it.s.split("{}");
    shell("Fill in the Blanks", `
      <p class="meta">Type the missing letters to complete the sentence.</p>
      <div class="cloze big">${esc(before)}<b>${esc(given)}</b><input id="ans" maxlength="${rest.length}" style="width:${rest.length + 1.6}ch" autocomplete="off" spellcheck="false">${esc(after)}</div>
      <div class="meta">${rest.length} letters missing</div>
      <div class="actions"><button class="btn" id="submit">Submit</button></div>
      <div id="out"></div>`);
    $("#progress").textContent = `Sentence ${idx + 1} of ${items.length}`;
    let done = false;
    const finish = () => {
      if (done) return; done = true; clearInterval(timerId);
      const ok = $("#ans").value.trim().toLowerCase() === rest.toLowerCase();
      if (ok) correct++;
      idx++;
      $("#ans").disabled = true; $("#ans").classList.add(ok ? "good" : "bad"); $("#submit").disabled = true;
      $("#out").innerHTML = `<div class="result ${ok ? "good" : "bad"}">${ok ? "Correct!" : `The word is <b>${esc(it.w)}</b>.`}</div>
        <div class="actions"><button class="btn" id="next">${idx < items.length ? "Next" : "See results"}</button><button class="btn ghost" id="hear">🔊 Hear the sentence</button></div>`;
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
function interactive() {
  const it = pick(DATA.interactive, 1)[0];
  const orders = it.blanks.map(b => shuffle(b.options.map((o, i) => i)));
  const sOrder = shuffle(it.sentence.options.map((o, i) => i));
  const passage1 = esc(it.passage).replace(/\{(\d)\}/g, (_, n) =>
    `<select data-b="${n}"><option value="">Select a word</option>${orders[n].map(i => `<option value="${i}">${esc(it.blanks[n].options[i])}</option>`).join("")}</select>`)
    .replace("{S}", `<span class="gap wide">[missing sentence]</span>`);
  // Full text for the highlight part: gaps filled with the right words and the right sentence.
  const full = it.passage.replace(/\{(\d)\}/g, (_, n) => it.blanks[n].options[it.blanks[n].answer]).replace("{S}", it.sentence.options[it.sentence.answer]);
  const tokens = full.split(/\s+/);
  const bare = w => w.toLowerCase().replace(/[^a-z0-9']/g, "");
  const ans = it.highlight.a.split(/\s+/).map(bare);
  let aStart = -1;
  for (let i = 0; i + ans.length <= tokens.length && aStart < 0; i++) if (ans.every((w, j) => bare(tokens[i + j]) === w)) aStart = i;
  const aEnd = aStart + ans.length - 1;
  const radios = (name, obj) => shuffle(obj.options.map((o, i) => i)).map(i => `<label><input type="radio" name="${name}" value="${i}"> ${esc(obj.options[i])}</label>`).join("");
  shell("Interactive Reading", `
    <p class="meta"><b>Part 1 · Complete the sentences.</b> Choose the best word for each gap.</p>
    <div class="passage">${passage1}</div>
    <p class="meta part"><b>Part 2 · Complete the passage.</b> Which sentence best fills the missing sentence?</p>
    <div class="choices">${radios("s", it.sentence)}</div>
    <div class="actions" id="contwrap"><button class="btn" id="cont">Continue to parts 3–5 →</button></div>
    <div id="later" hidden>
    <p class="meta part"><b>Part 3 · Highlight the answer.</b> ${esc(it.highlight.q)} Click the first word and then the last word of the answer in the text.</p>
    <div class="passage hl">${tokens.map((t, i) => `<span data-i="${i}">${esc(t)}</span>`).join(" ")}</div>
    <p class="meta part"><b>Part 4 · Identify the idea.</b> Which sentence best sums up the passage?</p>
    <div class="choices">${radios("m", it.mainIdea)}</div>
    <p class="meta part"><b>Part 5 · Title the passage.</b> Select the best title.</p>
    <div class="choices">${radios("t", it.titles)}</div>
    <div class="actions"><button class="btn" id="submit">Submit</button></div>
    </div>
    <div id="out"></div>`);
  // Parts 1-2 lock when you continue, so parts 3-5 (which show the full text) can't give answers away.
  const reveal = () => {
    app.querySelectorAll("select, input[name=s]").forEach(el => el.disabled = true);
    $("#contwrap").remove(); $("#later").hidden = false;
  };
  $("#cont").onclick = reveal;
  let hs = -1, he = -1;
  const paint = () => app.querySelectorAll(".hl span").forEach(s => { const i = +s.dataset.i; s.classList.toggle("on", hs >= 0 && i >= Math.min(hs, he) && i <= Math.max(hs, he)); });
  let done = false;
  app.querySelectorAll(".hl span").forEach(s => s.onclick = () => {
    if (done) return;
    const i = +s.dataset.i;
    if (hs < 0 || he !== hs) { hs = he = i; } else { he = i; }
    paint();
  });
  const finish = () => {
    if (done) return;
    if ($("#contwrap")) reveal();
    done = true; stopAll();
    let correct = 0;
    const max = it.blanks.length + 4;
    app.querySelectorAll("select").forEach(s => {
      const b = it.blanks[+s.dataset.b];
      s.disabled = true;
      if (s.value !== "" && +s.value === b.answer) { s.classList.add("good"); correct++; }
      else { s.classList.add("bad"); s.insertAdjacentHTML("afterend", ` <span class="fix">${esc(b.options[b.answer])}</span>`); }
    });
    const mark = (name, answer) => {
      let ok = false;
      app.querySelectorAll(`input[name=${name}]`).forEach(r => {
        r.disabled = true;
        if (+r.value === answer) r.parentElement.classList.add("good");
        else if (r.checked) r.parentElement.classList.add("bad");
        if (r.checked && +r.value === answer) ok = true;
      });
      if (ok) correct++;
    };
    mark("s", it.sentence.answer); mark("m", it.mainIdea.answer); mark("t", it.titles.answer);
    // Highlight: correct if the chosen range overlaps the answer by at least 60%.
    const lo = Math.min(hs, he), hi = Math.max(hs, he);
    const inter = hs < 0 ? 0 : Math.max(0, Math.min(hi, aEnd) - Math.max(lo, aStart) + 1);
    const union = hs < 0 ? 1 : Math.max(hi, aEnd) - Math.min(lo, aStart) + 1;
    if (inter / union >= 0.6) correct++;
    app.querySelectorAll(".hl span").forEach(s => { const i = +s.dataset.i; if (i >= aStart && i <= aEnd) s.classList.add("ans"); });
    const pct = Math.round(correct / max * 100);
    $("#submit").disabled = true;
    $("#out").innerHTML = resultBox(pct, `${correct} of ${max} correct. In Part 3 the correct answer is underlined in green.`) +
      `<div class="actions"><button class="btn" onclick="openSection('interactive')">Another passage</button></div>`;
    saveScore("interactive", pct);
  };
  $("#submit").onclick = finish;
  startTimer(420, finish);
}

// ---------- Interactive Listening ----------
function interactiveListening() {
  const sc = pick(DATA.listening, 1)[0];
  let turn = 0, correct = 0;
  const log = [];
  const total = 465; // 7 min 45 s for the whole task
  let left = total;
  const tick = () => { clearInterval(timerId); timerId = setInterval(() => { left--; const el = $(".timer"); if (el) { el.textContent = `${Math.floor(left / 60)}:${String(left % 60).padStart(2, "0")}`; el.classList.toggle("low", left <= 10); } if (left <= 0) { clearInterval(timerId); summary(); } }, 1000); };
  const showTurn = () => {
    if (turn >= sc.turns.length) return summary();
    const t = sc.turns[turn];
    const order = shuffle(t.options.map((o, i) => i));
    shell("Interactive Listening", `
      <p class="meta"><b>Scenario:</b> ${esc(sc.context)}</p>
      <div class="chat">${log.join("")}<div class="bubble them">🔊 <i>${esc(sc.role)} is speaking…</i></div></div>
      <button class="btn ghost" id="replay">🔊 Replay</button>
      <p class="meta part">Select the best response.</p>
      <div class="choices">${order.map(i => `<label><input type="radio" name="r" value="${i}"> ${esc(t.options[i])}</label>`).join("")}</div>
      <div class="actions"><button class="btn" id="submit">Next</button></div>`);
    $("#progress").textContent = `Turn ${turn + 1} of ${sc.turns.length}`;
    $(".timer").textContent = `${Math.floor(left / 60)}:${String(left % 60).padStart(2, "0")}`;
    $("#replay").onclick = () => speak(t.say);
    speak(t.say);
    $("#submit").onclick = () => {
      const r = app.querySelector("input[name=r]:checked");
      if (!r) { alert("Choose a response first."); return; }
      const ok = +r.value === t.answer; if (ok) correct++;
      log.push(`<div class="bubble them"><b>${esc(sc.role)}:</b> ${esc(t.say)}</div><div class="bubble me" data-ok="${ok}"><b>You:</b> ${esc(t.options[+r.value])}</div>`);
      turn++; showTurn();
    };
  };
  let summarized = false;
  const summary = () => {
    if (summarized) return; summarized = true;
    stopAll();
    const target = 40;
    writingShell();
    function writingShell() {
      shell("Interactive Listening", `
        <p class="meta"><b>Summarize the conversation</b> you just had, in writing. You have 75 seconds.</p>
        <textarea id="ans" placeholder="Summarize the conversation…" spellcheck="false" style="min-height:130px"></textarea>
        <div class="meta" id="wc">0 words</div>
        <div class="actions"><button class="btn" id="submit">Submit</button></div>
        <div id="out"></div>`);
      const ta = $("#ans"); ta.focus();
      ta.oninput = () => $("#wc").textContent = `${wordCount(ta.value)} words`;
      let fin = false;
      const finish = () => {
        if (fin) return; fin = true; stopAll();
        ta.disabled = true; $("#submit").disabled = true;
        const words = norm(ta.value);
        const keyHits = sc.keywords.filter(k => words.includes(k)).length;
        const sumPct = Math.round(100 * (0.5 * clamp01(words.length / target) + 0.5 * clamp01(keyHits / 5)));
        const convPct = Math.round(correct / sc.turns.length * 100);
        const pct = Math.round(0.6 * convPct + 0.4 * sumPct);
        $("#out").innerHTML = resultBox(pct, `Conversation: ${correct} of ${sc.turns.length} best responses. Summary: ${words.length} words, ${keyHits} key details (${sumPct}%).`) +
          `<p class="meta" style="margin-top:12px"><b>The conversation</b> (red = not the best reply):</p><div class="chat">${log.join("").replace(/class="bubble me" data-ok="false"/g, 'class="bubble me wrong"')}</div>
          <div class="actions"><button class="btn" onclick="openSection('interactiveListening')">Another conversation</button></div>`;
        saveScore("interactiveListening", pct);
      };
      $("#submit").onclick = finish;
      startTimer(75, finish);
    }
  };
  showTurn();
  tick();
}

// ---------- Interactive Speaking ----------
function interactiveSpeaking() {
  const set = pick(DATA.convo, 1)[0];
  let q = 0;
  const scores = []; // one promise per answer, checked while you carry on
  loadWhisper();
  const ask = async () => {
    stopAll();
    if (q >= set.questions.length) {
      shell("Interactive Speaking", `<p class="meta" id="wait">Checking your answers…</p><div class="meta" id="model"></div>`);
      $(".timer").textContent = "";
      const wait = $("#wait"), all = await Promise.all(scores);
      if (!wait.isConnected) return;
      const scored = all.filter(x => x !== null);
      const pct = scored.length ? Math.round(scored.reduce((a, b) => a + b, 0) / scored.length) : null;
      shell("Interactive Speaking", (pct === null ? `<div class="result">${NOT_SCORED}</div>` :
        resultBox(pct, `Average across ${set.questions.length} answers. A strong 35-second answer is about 50–70 words, with reasons and examples.`)) +
        `<div class="actions"><button class="btn" onclick="openSection('interactiveSpeaking')">New conversation</button></div>`);
      $(".timer").textContent = "done";
      saveScore("interactiveSpeaking", pct);
      return;
    }
    const text = set.questions[q];
    const qi = q;
    shell("Interactive Speaking", `
      <p class="meta">Listen to each question and answer out loud. Recording starts when the question ends and lasts 35 seconds.</p>
      <div class="bubble them big">🔊 <span id="qtext"><i>Listen…</i></span></div>
      <div class="actions"><button class="btn ghost" id="replay">🔊 Replay</button><button class="btn" id="stop">Done, next question</button></div>
      <div class="meta" id="live"></div><div class="meta" id="model"></div>`);
    whisperStatus();
    $("#progress").textContent = `Question ${q + 1} of ${set.questions.length}`;
    $("#qtext").textContent = text;
    const finish = () => {
      if (q !== qi) return;
      scores.push(recog ? endRecording().then(said => said === null ? null : gradeResponse(said, 50, text, true).pct) : Promise.resolve(0));
      q++; ask();
    };
    $("#stop").onclick = finish;
    const live = $("#live");
    $(".timer").textContent = "0:35";
    live.textContent = "Listening to the question…";
    const record = async () => {
      if (!live.isConnected || recog) return;
      $("#replay").disabled = true; // a replay would be picked up by the microphone
      live.textContent = "Turning on the microphone…";
      recog = makeListener(t => { if (live.isConnected) live.textContent = t ? "Transcript: " + t : "🎤 Speak now"; });
      await recog.start();
      if (live.isConnected && q === qi) startTimer(35, finish);
    };
    $("#replay").onclick = () => speak(text).then(record);
    speak(text).then(record);
  };
  ask();
}

// ---------- Interactive Writing ----------
function interactiveWriting() {
  const p = pick(DATA.interactiveWriting, 1)[0];
  writingTask("interactiveWriting", "Interactive Writing", `<p class="meta"><b>Part 1 of 2.</b> Write about the topic below for 5 minutes.</p><p class="prompt">${esc(p.first)}</p>`, 300, 100,
    (first, g1) => () => writingTask("interactiveWriting", "Interactive Writing",
      `<p class="meta"><b>Part 2 of 2.</b> Now answer this follow-up question in 3 minutes.</p>
       <details class="notes"><summary>Your first answer</summary><div>${esc(first)}</div></details><p class="prompt">${esc(p.follow)}</p>`, 180, 60,
      (second, g2) => Math.round((g1.pct + g2.pct) / 2), p.follow),
    p.first);
}

// ---------- Read, Then Speak ----------
function readSpeak() {
  const p = pick(DATA.readSpeak, 1)[0];
  speakTask("readSpeak", "Read, Then Speak", `<p class="prompt">${esc(p.prompt)}</p><p class="meta">In your answer, talk about:</p><ul>${p.bullets.map(b => `<li>${esc(b)}</li>`).join("")}</ul>`, 20, 90, 120, null, p.prompt + " " + p.bullets.join(" "));
}

// ---------- Writing ----------
const CHECKS = [
  "I answered every part of the question",
  "I gave reasons or examples",
  "I used a range of vocabulary (not the same words again and again)",
  "I used linking words (however, because, for example, as a result)",
  "I checked spelling, capital letters and punctuation",
];
function writingTask(id, title, promptHtml, seconds, minWords, onDone, promptText) {
  shell(title, `
    ${promptHtml}
    <textarea id="ans" placeholder="Start writing here…" spellcheck="false"></textarea>
    <div class="meta" id="wc">0 words · aim for at least ${minWords}</div>
    <div class="actions"><button class="btn" id="submit">Submit</button></div>
    <div id="out"></div>`);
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
      $("#out").innerHTML = gradeHtml(g, "Part score") + `<div class="actions"><button class="btn" id="cont">Continue to part 2 →</button></div>`;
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
  startTimer(seconds, finish);
}

function photoHtml(p) {
  return `<img class="photo" src="${p.img}" alt="Photo to describe">
    <details class="notes"><summary>Need ideas? See a short description</summary><div>${esc(p.hint)}</div></details>`;
}
function credits() {
  stopAll(); window.scrollTo(0, 0);
  app.innerHTML = `<div class="pagehead"><h1>Photo credits</h1></div>
    <div class="card">
    <p class="meta">Every photo is CC0 or in the public domain, from Wikimedia Commons.</p>
    <table class="tbl"><tr><th>Photo</th><th>By</th><th>License</th></tr>
    ${DATA.writePhoto.map(p => `<tr><td><a href="${p.source}" target="_blank" rel="noopener"><img src="${p.img}" alt="" class="thumb"></a></td><td>${esc(p.artist)}</td><td>${esc(p.license)}</td></tr>`).join("")}
    </table>
    <p class="meta" style="margin-top:14px">Grammar exercises: <a href="https://github.com/Areso/English-exercises" target="_blank" rel="noopener">English-exercises</a> by Areso, AGPL-3.0.</p>
    <p class="meta">Voices: made with <a href="https://huggingface.co/hexgrad/Kokoro-82M" target="_blank" rel="noopener">Kokoro</a>, an open text-to-speech model (Apache-2.0).</p>
    <p class="meta">Speech recognition: <a href="https://github.com/openai/whisper" target="_blank" rel="noopener">Whisper</a>, run in your browser with <a href="https://github.com/huggingface/transformers.js" target="_blank" rel="noopener">Transformers.js</a> (Apache-2.0).</p></div>`;
}
function writePhoto() {
  const p = pick(DATA.writePhoto, 1)[0];
  writingTask("writePhoto", "Write About the Photo",
    `<p class="meta">Write one or more sentences that describe the image.</p>${photoHtml(p)}`, 60, 25, null, p.hint);
}
function readWrite() {
  const p = pick(DATA.writing, 1)[0];
  writingTask("readWrite", "Read then Write", `<p class="meta">Read the question and write your answer.</p><p class="prompt">${esc(p)}</p>`, 300, 80);
}
function writing() {
  const p = pick(DATA.writing, 1)[0];
  writingTask("writing", "Writing Sample", `<p class="prompt">${esc(p)}</p>`, 300, 120);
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
      <p class="meta">Press Start, then read the sentence out loud clearly.</p>
      <div class="big">${esc(target)}</div>
      <div class="actions"><button class="btn" id="start">🎤 Start</button><button class="btn ghost" id="stop" disabled>Stop</button><button class="btn ghost" id="hear">🔊 Hear it</button></div>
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
  shell(title, `
    ${promptHtml}
    <p class="meta" id="phase">Prepare your answer. You can make notes below. Speaking starts when the timer ends, or press Start now.</p>
    <textarea id="notes" placeholder="Notes (optional)" style="min-height:80px"></textarea>
    <div class="actions"><button class="btn" id="start">🎤 Start speaking</button><button class="btn ghost" id="stop" disabled>Finish</button></div>
    <div class="meta" id="live"></div><div class="meta" id="model"></div>
    <div id="out"></div>`);
  loadWhisper();
  let speakingNow = false, done = false;
  const finish = async () => {
    if (done || !speakingNow) return; done = true;
    const out = $("#out"), checking = endRecording();
    $("#stop").disabled = true;
    $("#phase").textContent = "Checking your answer. This can take a few seconds.";
    const said = await checking;
    if (!out.isConnected) return;
    $("#phase").textContent = "Finished.";
    $("#live").textContent = said ? "Transcript: " + said : "";
    const g = gradeResponse(said || "", goodWords, promptText || $(".prompt")?.textContent || "", true);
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
    $("#start").disabled = true; $("#stop").disabled = false;
    $("#phase").textContent = `Speak now. Answer for at least 30 seconds and up to ${speakSec} seconds.`;
    const live = $("#live"); live.textContent = "Turning on the microphone…";
    recog = makeListener(heard("Transcript so far: "));
    await recog.start();
    if (!done && live.isConnected) startTimer(speakSec, finish);
  };
  $("#start").onclick = begin;
  $("#stop").onclick = finish;
  if (onShow) onShow();
  startTimer(prepSec, begin);
}
function speaking() {
  speakTask("speaking", "Speaking Sample", `<p class="prompt">${esc(pick(DATA.speaking, 1)[0])}</p>`, 30, 180, 220);
}
function speakPhoto() {
  const p = pick(DATA.writePhoto, 1)[0];
  speakTask("speakPhoto", "Speak About the Photo",
    `<p class="meta">Describe the image out loud. Say who is there, what is happening and what you think about it.</p>${photoHtml(p)}`, 20, 90, 120, null, p.hint);
}
function listenSpeak() {
  const q = pick(DATA.speaking, 1)[0];
  speakTask("listenSpeak", "Listen then Speak",
    `<p class="meta">Listen to the question, then answer it out loud.</p>
     <button class="btn ghost" id="replay">🔊 Play question</button>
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
      $(".timer").style.display = "none";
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
    $(".timer").style.display = "none";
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
// Mock test order. Skills: R reading, W writing, L listening, S speaking.
// The two samples at the end are not scored, as in the real test.
const MOCK_STEPS = [
  { id: "readSelect", name: "Read and Select", skills: "R", run: () => readSelect() },
  { id: "fillBlank", name: "Fill in the Blanks", skills: "RW", run: () => fillBlank(6) },
  { id: "cloze", name: "Read and Complete", skills: "R", run: () => cloze() },
  { id: "listenType", name: "Listen and Type", skills: "LW", run: () => listenType(listenMixed(2)) },
  { id: "writePhoto", name: "Write About the Photo (1 of 3)", skills: "W", run: () => writePhoto() },
  { id: "writePhoto", name: "Write About the Photo (2 of 3)", skills: "W", run: () => writePhoto() },
  { id: "writePhoto", name: "Write About the Photo (3 of 3)", skills: "W", run: () => writePhoto() },
  { id: "readSpeak", name: "Read, Then Speak", skills: "S", run: () => readSpeak() },
  { id: "speakPhoto", name: "Speak About the Photo", skills: "S", run: () => speakPhoto() },
  { id: "interactive", name: "Interactive Reading (1 of 2)", skills: "R", run: () => interactive() },
  { id: "interactive", name: "Interactive Reading (2 of 2)", skills: "R", run: () => interactive() },
  { id: "interactiveListening", name: "Interactive Listening (1 of 2)", skills: "LW", run: () => interactiveListening() },
  { id: "interactiveListening", name: "Interactive Listening (2 of 2)", skills: "LW", run: () => interactiveListening() },
  { id: "interactiveWriting", name: "Interactive Writing", skills: "W", run: () => interactiveWriting() },
  { id: "interactiveSpeaking", name: "Interactive Speaking", skills: "LS", run: () => interactiveSpeaking() },
  { id: "writing", name: "Writing Sample (not scored)", skills: "", run: () => writing() },
  { id: "speaking", name: "Speaking Sample (not scored)", skills: "", run: () => speaking() },
];
const SKILLS = { R: "Reading", W: "Writing", L: "Listening", S: "Speaking" };
const COMBINED = { Literacy: "RW", Comprehension: "RL", Conversation: "LS", Production: "WS" };
const round5 = x => Math.max(10, Math.min(160, Math.round(x / 5) * 5));
const toScale = pct => round5(10 + pct * 1.5);

function startMock() {
  stopAll();
  MOCK = { step: -1, results: {} };
  loadWhisper(); // ready by the time the speaking tasks come up
  app.innerHTML = `<div class="card">
    <h2>Full mock test</h2>
    <p>${MOCK_STEPS.length} tasks in a row, about 60–70 minutes. Each task has its own timer and moves on when time runs out. You can't go back to an earlier task.</p>
    <ul class="checklist">
      <li>Allow the <b>microphone</b>, so the speaking tasks can be scored. The first time, a speech checker downloads in the background (about 77 MB, or 41 MB on phones). Your voice stays on your device.</li>
      <li>Turn your <b>sound on</b> for the listening tasks.</li>
      <li>Find a quiet place and don't pause between tasks, just like the real test.</li>
      <li>The Writing Sample and Speaking Sample at the end are <b>not scored</b>, as in the real test, but you'll still see feedback.</li>
    </ul>
    <p class="meta">You'll get an estimated overall score on the 10–160 scale, four skill scores and four combined scores. It's an estimate from this site's own questions and grading, not an official score.</p>
    <div class="actions"><button class="btn" onclick="mockNext()">Begin</button><button class="btn ghost" onclick="MOCK=null;go('#/')">Cancel</button></div>
  </div>`;
  window.scrollTo(0, 0);
}
function mockNext() {
  stopAll();
  MOCK.step++;
  if (MOCK.step >= MOCK_STEPS.length) return mockResults();
  MOCK_STEPS[MOCK.step].run();
  window.scrollTo(0, 0);
}
function mockRecord(pct) {
  const st = MOCK_STEPS[MOCK.step];
  if (!st) return;
  MOCK.results[MOCK.step] = pct;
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
// Skill score = average of the tasks that test that skill, on the 10–160 scale.
// Combined scores = average of their two skills. Overall = average of the four skills.
function computeScores(results) {
  const skill = {};
  for (const k of Object.keys(SKILLS)) {
    const v = MOCK_STEPS.map((st, i) => st.skills.includes(k) ? results[i] : undefined).filter(x => typeof x === "number");
    skill[k] = v.length ? toScale(v.reduce((a, b) => a + b, 0) / v.length) : null;
  }
  const combined = {};
  for (const [name, pair] of Object.entries(COMBINED)) {
    const a = skill[pair[0]], b = skill[pair[1]];
    combined[name] = a === null || b === null ? (a ?? b) : round5((a + b) / 2);
  }
  const have = Object.values(skill).filter(x => x !== null);
  const overall = have.length ? round5(have.reduce((a, b) => a + b, 0) / have.length) : null;
  return { overall, skill, combined, complete: have.length === 4 };
}
function mockResults() {
  const res = MOCK.results;
  const sc = computeScores(res);
  const skipped = MOCK_STEPS.filter((s, i) => s.skills && typeof res[i] !== "number").map(s => s.name);
  if (sc.overall !== null) {
    const hist = getMockHistory();
    hist.unshift({ date: new Date().toISOString().slice(0, 10), overall: sc.overall, skills: Object.fromEntries(Object.entries(sc.skill).map(([k, v]) => [SKILLS[k], v])), combined: sc.combined });
    STORE.setItem("etp-mock", JSON.stringify(hist.slice(0, 20)));
  }
  MOCK = null;
  const tile = (label, v) => `<div><b>${v ?? "—"}</b><span>${label}</span></div>`;
  app.innerHTML = `<div class="card">
    <h2>Your estimated score</h2>
    <div class="bigscore">${sc.overall ?? "—"}<span> / 160</span></div>
    <p class="meta">${levelText(sc.overall)}</p>
    <h3>Skills</h3>
    <div class="subs">${Object.entries(SKILLS).map(([k, n]) => tile(n, sc.skill[k])).join("")}</div>
    <h3>Combined</h3>
    <div class="subs">${Object.entries(COMBINED).map(([n, p]) => tile(`${n} <small>(${SKILLS[p[0]]} + ${SKILLS[p[1]]})</small>`, sc.combined[n])).join("")}</div>
    ${skipped.length ? `<p class="meta">Not scored (no answer, or no speech recognition): ${skipped.join(", ")}. These were left out.${sc.complete ? "" : " Some skills have no score, so the overall score is incomplete."}</p>` : ""}
    <h3>Task by task</h3>
    <table class="tbl">${MOCK_STEPS.map((s, i) => `<tr><td>${s.name}</td><td>${s.skills.split("").map(k => SKILLS[k]).join(", ") || "—"}</td><td>${typeof res[i] === "number" ? res[i] + "%" : "—"}</td></tr>`).join("")}</table>
    <p class="meta">How this works: each task gets a percentage. A skill's score is the average of the tasks that test it, converted to the 10–160 scale. Each combined score is the average of its two skills, and the overall score is the average of the four skills, rounded to the nearest 5. Writing and speaking are graded by this site's automatic rubric. This is an estimate, not an official score: use the official free practice test at englishtest.duolingo.com to check your level.</p>
    <div class="actions"><button class="btn" onclick="startMock()">Take another mock test</button><a class="btn ghost" href="#/progress">My progress</a><a class="btn ghost" href="#/practice">Practice weak skills</a></div>
  </div>`;
  window.scrollTo(0, 0);
}
function levelText(score) {
  if (score === null) return "";
  const bands = [[130, "Advanced. You can handle demanding academic and professional English."], [100, "Upper intermediate. You can handle most everyday and study situations."],
    [70, "Intermediate. You can communicate on familiar topics, with some difficulty on complex ones."], [40, "Elementary. You can manage simple, everyday exchanges."], [0, "Beginner. Focus on core vocabulary and short sentences."]];
  return "Rough level: " + bands.find(([min]) => score >= min)[1];
}
function getMockHistory() { try { return JSON.parse(STORE.getItem("etp-mock") || "[]"); } catch (e) { return []; } }
function lastMockHtml() {
  const h = getMockHistory();
  if (!h.length) return "";
  const names = Object.values(SKILLS);
  return `<div class="group">Your mock tests</div>
    <div class="card"><table class="tbl"><tr><th>Date</th><th>Overall</th>${names.map(k => `<th>${k}</th>`).join("")}</tr>
    ${h.slice(0, 5).map(r => `<tr><td>${r.date}</td><td><b>${r.overall}</b></td>${names.map(k => `<td>${(r.skills || {})[k] ?? "—"}</td>`).join("")}</tr>`).join("")}</table></div>`;
}
function exitMock() { go("#/"); }


buildMenu();
window.addEventListener("hashchange", route);
route();
