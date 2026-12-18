const app = document.getElementById("app");
let timerId = null;
let recog = null;

const SECTIONS = [
  { group: "Reading", items: [
    { id: "readSelect", name: "Read and Select", desc: "Pick the real English words. 1 min.", run: readSelect },
    { id: "cloze", name: "Fill in the Blanks", desc: "Finish the missing letters of each word. 3 min.", run: cloze },
    { id: "interactive", name: "Interactive Reading", desc: "Complete a passage, answer a question, pick a title. 7 min.", run: interactive },
  ]},
  { group: "Listening", items: [
    { id: "listenSelect", name: "Listen and Select", desc: "Hear words and pick the real ones. 1.5 min.", run: listenSelect },
    { id: "listenType", name: "Listen and Type", desc: "Type the sentence you hear. 1 min each.", run: listenType },
  ]},
  { group: "Writing", items: [
    { id: "writePhoto", name: "Write About the Picture", desc: "Write one or more sentences about a scene. 1 min.", run: writePhoto },
    { id: "readWrite", name: "Read then Write", desc: "Write a short answer to a question. 5 min.", run: readWrite },
    { id: "writing", name: "Writing Sample", desc: "Write a full answer to a question. 5 min.", run: writing },
  ]},
  { group: "Speaking", items: [
    { id: "readAloud", name: "Read Aloud", desc: "Read a sentence out loud. Uses your microphone. 20 s each.", run: readAloud },
    { id: "speakPhoto", name: "Speak About the Picture", desc: "Prepare for 20 s, then describe a scene for up to 90 s.", run: speakPhoto },
    { id: "listenSpeak", name: "Listen then Speak", desc: "Hear a question, then answer out loud for up to 90 s.", run: listenSpeak },
    { id: "speaking", name: "Speaking Sample", desc: "Prepare for 30 s, then speak for up to 90 s.", run: speaking },
  ]},
];

// ---------- helpers ----------
const $ = (sel, root = document) => root.querySelector(sel);
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = (a, n) => shuffle(a).slice(0, n);
const esc = s => s.replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const norm = s => s.toLowerCase().replace(/[^a-z0-9' ]/g, " ").split(/\s+/).filter(Boolean);
const wordCount = s => (s.trim().match(/\S+/g) || []).length;

function stopAll() {
  clearInterval(timerId); timerId = null;
  if (recog) { try { recog.abort(); } catch (e) {} recog = null; }
  if (window.speechSynthesis) speechSynthesis.cancel();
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

function speak(text, rate = 0.9) {
  if (!window.speechSynthesis) { alert("Your browser can't play speech. Try Chrome, Edge or Safari."); return; }
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "en-US"; u.rate = rate;
  const v = speechSynthesis.getVoices().find(v => v.lang && v.lang.startsWith("en"));
  if (v) u.voice = v;
  speechSynthesis.speak(u);
}

function getBest() { try { return JSON.parse(localStorage.getItem("etp-best") || "{}"); } catch (e) { return {}; } }
function saveScore(id, pct) {
  if (MOCK) mockRecord(pct);
  if (pct === null || pct === undefined) return;
  const best = getBest();
  if (best[id] === undefined || pct > best[id]) { best[id] = pct; localStorage.setItem("etp-best", JSON.stringify(best)); }
}

function shell(title, inner) {
  app.innerHTML = `
    <div class="bar">
      ${MOCK ? `<button class="btn ghost" onclick="exitMock()">✕ Exit test</button>` : `<button class="btn ghost" onclick="home()">← All sections</button>`}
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

// ---------- home ----------
function home() {
  stopAll();
  const best = getBest();
  app.innerHTML = `
    <h1>English Test Practice</h1>
    <div class="card mockcard">
      <div><b>Full mock test</b><br><span class="meta">All 12 task types back to back with real-style timers, about 40 minutes. You get an estimated score on a 10–160 scale at the end.</span></div>
      <button class="btn" onclick="startMock()">Start mock test</button>
    </div>
    <p class="sub">Free practice in the format of common English proficiency test questions, plus grammar drills. Pick a section. Every attempt draws new questions, and your best score is saved in this browser.</p>
    ${SECTIONS.map(g => `
      <div class="group">${g.group}</div>
      <div class="grid">
        ${g.items.map(s => `
          <button class="tile" onclick="openSection('${s.id}')">
            <b>${s.name}</b><small>${s.desc}</small>
            ${best[s.id] !== undefined ? `<div class="best">Best: ${best[s.id]}%</div>` : ""}
          </button>`).join("")}
      </div>`).join("")}
    ${lastMockHtml()}
    <div class="group">Grammar · ${GRAMMAR.reduce((n, d) => n + d.cards.length, 0)} questions</div>
    <div class="grid">
      ${GRAMMAR.map(d => `
        <button class="tile" onclick="grammarDeck('${d.id}')">
          <b>${esc(prettyTopic(d.topic))}</b><small>${d.cards.length} questions</small>
          ${best["g-" + d.id] !== undefined ? `<div class="best">Best: ${best["g-" + d.id]}%</div>` : ""}
        </button>`).join("")}
    </div>
    <p class="meta">Grammar exercises adapted from <a href="https://github.com/Areso/English-exercises" target="_blank" rel="noopener">English-exercises</a> by Areso (AGPL-3.0).</p>
    <div class="group">More free practice</div>
    <div class="card resources">
      <p><a href="https://englishtest.duolingo.com" target="_blank" rel="noopener"><b>Official Duolingo English Test practice</b></a><br><span class="meta">Free practice tests from the test maker, with an estimated score. Sign in with a free account. Best for full mock tests.</span></p>
      <p><a href="https://github.com/SerenityUxxX/Duolingo-Practice" target="_blank" rel="noopener"><b>Duolingo-Practice by SerenityUxxX</b></a><br><span class="meta">Community study files (PDF and Word): missing letters, reading, writing tips. Third-party and unofficial.</span></p>
      <p><a href="https://english.areso.pro/" target="_blank" rel="noopener"><b>english.areso.pro</b></a><br><span class="meta">The original site for the grammar exercises above.</span></p>
    </div>
    <div class="actions"><button class="btn ghost" onclick="if(confirm('Clear all saved scores?')){localStorage.removeItem('etp-best');home();}">Reset scores</button></div>`;
  window.scrollTo(0, 0);
}

function openSection(id) {
  stopAll();
  for (const g of SECTIONS) for (const s of g.items) if (s.id === id) { s.run(); window.scrollTo(0, 0); return; }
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
    if (audio) speak(items[i].w, 0.85);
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
function readSelect() { wordSelectRound("readSelect", "Read and Select", "Select all the <b>real English words</b> in this list.", 60, 15, false); }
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
  shell("Fill in the Blanks", `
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
function listenType(n = 5) {
  const items = pick(DATA.listen, n);
  let idx = 0, total = 0;
  const next = () => {
    if (idx >= items.length) {
      stopAll();
      const pct = Math.round(total / items.length);
      saveScore("listenType", pct);
      shell("Listen and Type", resultBox(pct, `Average across ${items.length} sentences.`) +
        `<div class="actions"><button class="btn" onclick="openSection('listenType')">New set</button></div>`);
      $(".timer").textContent = "done";
      return;
    }
    const target = items[idx];
    let plays = 3;
    shell("Listen and Type", `
      <p class="meta">Type the statement that you hear. You can play it up to 3 times.</p>
      <button class="btn ghost" id="play">🔊 Play (3 left)</button>
      <div style="margin-top:14px"><input class="text" id="ans" placeholder="Type what you hear" autocomplete="off"></div>
      <div class="actions"><button class="btn" id="submit">Submit</button></div>
      <div id="out"></div>`);
    $("#progress").textContent = `Question ${idx + 1} of ${items.length}`;
    $("#play").onclick = () => {
      if (plays <= 0) return;
      plays--; speak(target);
      $("#play").textContent = `🔊 Play (${plays} left)`;
      if (!plays) $("#play").disabled = true;
    };
    $("#ans").onkeydown = e => { if (e.key === "Enter") finish(); };
    let done = false;
    const finish = () => {
      if (done) return; done = true; clearInterval(timerId);
      const d = diffWords(target, $("#ans").value);
      total += d.pct; idx++;
      $("#ans").disabled = true; $("#submit").disabled = true; $("#play").disabled = true;
      $("#out").innerHTML = resultBox(d.pct, `<b>Correct:</b> ${esc(target)}`) + `<div class="meta">Your answer compared with the correct one:</div>${d.html}` +
        `<div class="actions"><button class="btn" id="next">${idx < items.length ? "Next" : "See results"}</button></div>`;
      $("#next").onclick = next;
    };
    $("#submit").onclick = finish;
    startTimer(60, finish);
    setTimeout(() => { const b = $("#play"); if (b && !b.disabled && plays === 3) b.click(); }, 300);
  };
  next();
}

// ---------- Interactive Reading ----------
function interactive() {
  const it = pick(DATA.interactive, 1)[0];
  const orders = it.blanks.map(b => shuffle(b.options.map((o, i) => i)));
  const passage = esc(it.passage).replace(/\{(\d)\}/g, (_, n) =>
    `<select data-b="${n}"><option value="">Select a word</option>${orders[n].map(i => `<option value="${i}">${esc(it.blanks[n].options[i])}</option>`).join("")}</select>`);
  const qOrder = shuffle(it.choices.map((c, i) => i));
  const tOrder = shuffle(it.titles.map((c, i) => i));
  shell("Interactive Reading", `
    <p class="meta"><b>Part 1.</b> Choose the best word for each gap.</p>
    <div class="passage">${passage}</div>
    <p class="meta" style="margin-top:22px"><b>Part 2.</b> ${esc(it.question)}</p>
    <div class="choices" id="q">${qOrder.map(i => `<label><input type="radio" name="q" value="${i}"> ${esc(it.choices[i])}</label>`).join("")}</div>
    <p class="meta" style="margin-top:22px"><b>Part 3.</b> Select the best title for the passage.</p>
    <div class="choices" id="t">${tOrder.map(i => `<label><input type="radio" name="t" value="${i}"> ${esc(it.titles[i])}</label>`).join("")}</div>
    <div class="actions"><button class="btn" id="submit">Submit</button></div>
    <div id="out"></div>`);
  let done = false;
  const finish = () => {
    if (done) return; done = true; stopAll();
    let correct = 0, max = it.blanks.length + 2;
    app.querySelectorAll("select").forEach(s => {
      const b = it.blanks[+s.dataset.b];
      s.disabled = true;
      if (+s.value === b.answer && s.value !== "") { s.classList.add("good"); correct++; }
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
    mark("q", it.questionAnswer); mark("t", it.titleAnswer);
    const pct = Math.round(correct / max * 100);
    saveScore("interactive", pct);
    $("#submit").disabled = true;
    $("#out").innerHTML = resultBox(pct, `${correct} of ${max} correct.`) +
      `<div class="actions"><button class="btn" onclick="openSection('interactive')">Another passage</button></div>`;
  };
  $("#submit").onclick = finish;
  startTimer(420, finish);
}

// ---------- Writing ----------
const CHECKS = [
  "I answered every part of the question",
  "I gave reasons or examples",
  "I used a range of vocabulary (not the same words again and again)",
  "I used linking words (however, because, for example, as a result)",
  "I checked spelling, capital letters and punctuation",
];
function writingTask(id, title, promptHtml, seconds, minWords) {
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
    const n = wordCount(ta.value);
    const sentences = (ta.value.match(/[.!?](\s|$)/g) || []).length;
    const unique = new Set(norm(ta.value)).size;
    const variety = n ? Math.round(unique / n * 100) : 0;
    $("#out").innerHTML = `
      <div class="result ${n >= minWords ? "good" : "bad"}">
        <b>${n} words</b>, ${sentences} sentences, ${variety}% different words.
        ${n < minWords ? `<br>Try to write at least ${minWords} words. Longer, well-organized answers score higher.` : ""}
      </div>
      <p class="meta" style="margin-top:16px"><b>Check your own answer:</b></p>
      <ul class="checklist">${CHECKS.map(c => `<li><label><input type="checkbox"> ${c}</label></li>`).join("")}</ul>
      <div class="actions"><button class="btn" onclick="openSection('${id}')">New prompt</button></div>`;
    saveScore(id, Math.min(100, Math.round(n / minWords * 100)));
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
  app.innerHTML = `<div class="bar"><button class="btn ghost" onclick="home()">← All sections</button></div>
    <div class="card"><h2>Photo credits</h2>
    <p class="meta">Every photo is CC0 or in the public domain, from Wikimedia Commons.</p>
    <table class="tbl"><tr><th>Photo</th><th>By</th><th>License</th></tr>
    ${DATA.writePhoto.map(p => `<tr><td><a href="${p.source}" target="_blank" rel="noopener"><img src="${p.img}" alt="" class="thumb"></a></td><td>${esc(p.artist)}</td><td>${esc(p.license)}</td></tr>`).join("")}
    </table>
    <p class="meta" style="margin-top:14px">Grammar exercises: <a href="https://github.com/Areso/English-exercises" target="_blank" rel="noopener">English-exercises</a> by Areso, AGPL-3.0.</p></div>`;
}
function writePhoto() {
  const p = pick(DATA.writePhoto, 1)[0];
  writingTask("writePhoto", "Write About the Picture",
    `<p class="meta">Write one or more sentences that describe the image.</p>${photoHtml(p)}`, 60, 25);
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
function makeRecognizer(onText) {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) return null;
  const r = new SR();
  r.lang = "en-US"; r.continuous = true; r.interimResults = true;
  let finalText = "";
  r.onresult = e => {
    let interim = "";
    for (let i = e.resultIndex; i < e.results.length; i++) {
      if (e.results[i].isFinal) finalText += e.results[i][0].transcript + " ";
      else interim += e.results[i][0].transcript;
    }
    onText(finalText + interim);
  };
  r.onerror = e => { if (e.error === "not-allowed") alert("Microphone access was blocked. Allow it in your browser to get a transcript."); };
  return r;
}

function readAloud(n = 4) {
  const items = pick(DATA.readAloud, n);
  let idx = 0, total = 0, scored = 0;
  const next = () => {
    stopAll();
    if (idx >= items.length) {
      const pct = scored ? Math.round(total / scored) : 0;
      saveScore("readAloud", scored ? pct : null);
      shell("Read Aloud", (scored ? resultBox(pct, "Based on how many words the speech recognizer understood.") : `<p>Done. Your browser doesn't support speech recognition, so there is no score. Try Chrome or Edge.</p>`) +
        `<div class="actions"><button class="btn" onclick="openSection('readAloud')">New set</button></div>`);
      $(".timer").textContent = "done";
      return;
    }
    const target = items[idx];
    shell("Read Aloud", `
      <p class="meta">Press Start, then read the sentence out loud clearly.</p>
      <div class="big">${esc(target)}</div>
      <div class="actions"><button class="btn" id="start">🎤 Start</button><button class="btn ghost" id="stop" disabled>Stop</button><button class="btn ghost" id="hear">🔊 Hear it</button></div>
      <div class="meta" id="live"></div>
      <div id="out"></div>`);
    $("#progress").textContent = `Sentence ${idx + 1} of ${items.length}`;
    $("#hear").onclick = () => speak(target);
    let said = "", done = false;
    const finish = () => {
      if (done) return; done = true; stopAll();
      $("#start").disabled = true; $("#stop").disabled = true;
      idx++;
      let body = "";
      if (said.trim()) {
        const d = diffWords(target, said);
        total += d.pct; scored++;
        body = resultBox(d.pct) + `<div class="meta">What the recognizer heard, compared with the sentence:</div>${d.html}`;
      } else body = `<div class="result">No speech captured.</div>`;
      $("#out").innerHTML = body + `<div class="actions"><button class="btn" id="next">${idx < items.length ? "Next" : "See results"}</button></div>`;
      $("#next").onclick = next;
    };
    $("#start").onclick = () => {
      recog = makeRecognizer(t => { said = t; $("#live").textContent = "Heard: " + t; });
      if (!recog) { $("#live").textContent = "Speech recognition isn't available in this browser (try Chrome or Edge). Read it aloud anyway for practice."; }
      else recog.start();
      $("#start").disabled = true; $("#stop").disabled = false;
      startTimer(20, finish);
    };
    $("#stop").onclick = finish;
    $(".timer").textContent = "0:20";
  };
  next();
}

function speakTask(id, title, promptHtml, prepSec, speakSec, goodWords, onShow) {
  shell(title, `
    ${promptHtml}
    <p class="meta" id="phase">Prepare your answer. You can make notes below. Speaking starts when the timer ends, or press Start now.</p>
    <textarea id="notes" placeholder="Notes (optional)" style="min-height:80px"></textarea>
    <div class="actions"><button class="btn" id="start">🎤 Start speaking</button><button class="btn ghost" id="stop" disabled>Finish</button></div>
    <div class="meta" id="live"></div>
    <div id="out"></div>`);
  let said = "", speakingNow = false, done = false;
  const finish = () => {
    if (done || !speakingNow) return; done = true; stopAll();
    $("#stop").disabled = true;
    const n = wordCount(said);
    $("#out").innerHTML = (recogAvailable() ?
      `<div class="result ${n >= goodWords ? "good" : n < goodWords / 2 ? "bad" : ""}"><b>About ${n} words spoken.</b> Strong answers for ${speakSec} seconds are usually ${goodWords}+ words.</div>` :
      `<div class="result">Speech recognition isn't available in this browser, so no word count. Try Chrome or Edge.</div>`) +
      `<p class="meta" style="margin-top:16px"><b>Check yourself:</b></p>
      <ul class="checklist">
        <li><label><input type="checkbox"> I kept speaking for most of the time</label></li>
        <li><label><input type="checkbox"> I gave details, reasons or examples</label></li>
        <li><label><input type="checkbox"> I didn't pause for long or repeat myself</label></li>
        <li><label><input type="checkbox"> I used linking words (first, also, however, in the end)</label></li>
      </ul>
      <div class="actions"><button class="btn" onclick="openSection('${id}')">New prompt</button></div>`;
    saveScore(id, recogAvailable() ? Math.min(100, Math.round(n / goodWords * 100)) : null);
  };
  const begin = () => {
    if (speakingNow) return; speakingNow = true;
    clearInterval(timerId);
    if (window.speechSynthesis) speechSynthesis.cancel();
    $("#start").disabled = true; $("#stop").disabled = false;
    $("#phase").textContent = `Speak now. Answer for at least 30 seconds and up to ${speakSec} seconds.`;
    recog = makeRecognizer(t => { said = t; $("#live").textContent = "Transcript: " + t; });
    if (recog) recog.start();
    startTimer(speakSec, finish);
  };
  $("#start").onclick = begin;
  $("#stop").onclick = finish;
  if (onShow) onShow();
  startTimer(prepSec, begin);
}
function speaking() {
  speakTask("speaking", "Speaking Sample", `<p class="prompt">${esc(pick(DATA.speaking, 1)[0])}</p>`, 30, 90, 130);
}
function speakPhoto() {
  const p = pick(DATA.writePhoto, 1)[0];
  speakTask("speakPhoto", "Speak About the Picture",
    `<p class="meta">Describe the image out loud. Say who is there, what is happening and what you think about it.</p>${photoHtml(p)}`, 20, 90, 120);
}
function listenSpeak() {
  const q = pick(DATA.speaking, 1)[0];
  speakTask("listenSpeak", "Listen then Speak",
    `<p class="meta">Listen to the question, then answer it out loud.</p>
     <button class="btn ghost" id="replay">🔊 Play question</button>
     <details class="notes" style="margin-top:10px"><summary>Show the question as text</summary><div>${esc(q)}</div></details>`, 20, 90, 120,
    () => { $("#replay").onclick = () => speak(q); setTimeout(() => speak(q), 300); });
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
        `<div class="actions"><button class="btn" onclick="grammarDeck('${id}')">New set</button><button class="btn ghost" onclick="home()">All sections</button></div>`);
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
      $("#ans").onkeydown = e => { if (e.key === "Enter") check($("#ans").value); };
      $("#submit").onclick = () => check($("#ans").value);
    } else app.querySelectorAll(".opt").forEach(b => b.onclick = () => check(b.dataset.v));
  };
  next();
}

// ---------- Full mock test ----------
let MOCK = null;
const MOCK_STEPS = [
  { id: "readSelect", name: "Read and Select", run: () => readSelect() },
  { id: "cloze", name: "Fill in the Blanks", run: () => cloze() },
  { id: "readAloud", name: "Read Aloud", run: () => readAloud(2) },
  { id: "listenSelect", name: "Listen and Select", run: () => listenSelect() },
  { id: "listenType", name: "Listen and Type", run: () => listenType(3) },
  { id: "writePhoto", name: "Write About the Picture", run: () => writePhoto() },
  { id: "speakPhoto", name: "Speak About the Picture", run: () => speakPhoto() },
  { id: "readWrite", name: "Read then Write", run: () => readWrite() },
  { id: "interactive", name: "Interactive Reading", run: () => interactive() },
  { id: "listenSpeak", name: "Listen then Speak", run: () => listenSpeak() },
  { id: "writing", name: "Writing Sample", run: () => writing() },
  { id: "speaking", name: "Speaking Sample", run: () => speaking() },
];
// Which tasks feed each subscore (modeled on the skill pairs the real test reports).
const SUBSCORES = {
  Literacy: ["readSelect", "cloze", "interactive", "writePhoto", "readWrite", "writing"],
  Comprehension: ["readSelect", "cloze", "interactive", "listenSelect", "listenType"],
  Conversation: ["listenSelect", "listenType", "listenSpeak", "speaking", "readAloud"],
  Production: ["writePhoto", "readWrite", "writing", "speakPhoto", "listenSpeak", "speaking", "readAloud"],
};
const toScale = pct => Math.max(10, Math.min(160, Math.round((10 + pct * 1.5) / 5) * 5));

function startMock() {
  stopAll();
  MOCK = { step: -1, scores: {} };
  app.innerHTML = `<div class="card">
    <h2>Full mock test</h2>
    <p>You'll do ${MOCK_STEPS.length} tasks in a row, about 40 minutes in total. Each task has its own timer and moves on when time runs out.</p>
    <ul class="checklist">
      <li>Use <b>Chrome or Edge</b> and allow the <b>microphone</b>, so the speaking tasks can be scored.</li>
      <li>Turn your <b>sound on</b> for the listening tasks.</li>
      <li>Find a quiet place and don't pause between tasks, just like the real test.</li>
    </ul>
    <p class="meta">Your score is a rough estimate from this site's own questions. It isn't an official score and can't predict your real result exactly.</p>
    <div class="actions"><button class="btn" onclick="mockNext()">Begin</button><button class="btn ghost" onclick="MOCK=null;home()">Cancel</button></div>
  </div>`;
  window.scrollTo(0, 0);
}
function mockNext() {
  stopAll();
  MOCK.step++;
  if (MOCK.step >= MOCK_STEPS.length) return mockResults();
  const st = MOCK_STEPS[MOCK.step];
  st.run();
  window.scrollTo(0, 0);
}
function mockRecord(pct) {
  const st = MOCK_STEPS[MOCK.step];
  if (!st) return;
  MOCK.scores[st.id] = pct;
  // After the task's result screen renders, swap its "try again" buttons for Continue.
  setTimeout(() => {
    if (!MOCK) return;
    app.querySelectorAll(".actions").forEach(a => a.querySelectorAll("button").forEach(b => { if (!/Exit test/.test(b.textContent)) b.remove(); }));
    const holder = app.querySelectorAll(".actions");
    const last = holder.length ? holder[holder.length - 1] : (() => { const d = document.createElement("div"); d.className = "actions"; $(".card").appendChild(d); return d; })();
    last.innerHTML = `<button class="btn" id="mockcont">${MOCK.step + 1 < MOCK_STEPS.length ? "Continue to next task →" : "See my score"}</button>`;
    $("#mockcont").onclick = mockNext;
    $("#mockcont").focus();
    $(".timer").textContent = "done";
  }, 0);
}
function mockResults() {
  const sc = MOCK.scores;
  const avg = ids => { const v = ids.map(i => sc[i]).filter(x => typeof x === "number"); return v.length ? v.reduce((a, b) => a + b, 0) / v.length : null; };
  const all = avg(Object.keys(sc));
  const subs = Object.entries(SUBSCORES).map(([k, ids]) => [k, avg(ids)]);
  const overall = all === null ? null : toScale(all);
  const skipped = MOCK_STEPS.filter(s => typeof sc[s.id] !== "number").map(s => s.name);
  const result = { date: new Date().toISOString().slice(0, 10), overall, subs: Object.fromEntries(subs.map(([k, v]) => [k, v === null ? null : toScale(v)])) };
  if (overall !== null) {
    const hist = getMockHistory(); hist.unshift(result); localStorage.setItem("etp-mock", JSON.stringify(hist.slice(0, 20)));
  }
  MOCK = null;
  app.innerHTML = `<div class="card">
    <h2>Your estimated score</h2>
    <div class="bigscore">${overall ?? "—"}<span> / 160</span></div>
    <div class="subs">${subs.map(([k, v]) => `<div><b>${v === null ? "—" : toScale(v)}</b><span>${k}</span></div>`).join("")}</div>
    ${skipped.length ? `<p class="meta">Not scored (no answer or no speech recognition): ${skipped.join(", ")}. These were left out of the estimate.</p>` : ""}
    <h3>Task by task</h3>
    <table class="tbl">${MOCK_STEPS.map(s => `<tr><td>${s.name}</td><td>${typeof sc[s.id] === "number" ? sc[s.id] + "%" : "—"}</td></tr>`).join("")}</table>
    <p class="meta">This estimate comes from this site's own questions and simple automatic scoring (for example, word counts for writing and speaking). It isn't an official score. Use the official free practice test at englishtest.duolingo.com to check your level.</p>
    <div class="actions"><button class="btn" onclick="startMock()">Take another mock test</button><button class="btn ghost" onclick="home()">Home</button></div>
  </div>`;
  window.scrollTo(0, 0);
}
function getMockHistory() { try { return JSON.parse(localStorage.getItem("etp-mock") || "[]"); } catch (e) { return []; } }
function lastMockHtml() {
  const h = getMockHistory();
  if (!h.length) return "";
  return `<div class="group">Your mock tests</div>
    <div class="card"><table class="tbl"><tr><th>Date</th><th>Overall</th>${Object.keys(SUBSCORES).map(k => `<th>${k}</th>`).join("")}</tr>
    ${h.slice(0, 5).map(r => `<tr><td>${r.date}</td><td><b>${r.overall}</b></td>${Object.keys(SUBSCORES).map(k => `<td>${r.subs[k] ?? "—"}</td>`).join("")}</tr>`).join("")}</table></div>`;
}
function exitMock() {
  if (!confirm("Leave the mock test? Your progress in this test will be lost.")) return;
  MOCK = null; home();
}

const recogAvailable = () => !!(window.SpeechRecognition || window.webkitSpeechRecognition);

if (window.speechSynthesis) speechSynthesis.onvoiceschanged = () => {};
home();
