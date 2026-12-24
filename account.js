// On-device accounts. Profiles are stored only in this browser (localStorage); nothing is sent anywhere.
// Signed in: progress, saved mock tests, practice sessions and seen questions persist on this device.
// Guest: everything is kept in sessionStorage and is gone when the tab closes.
// A PIN is a light lock against someone else on the same computer, not strong security.
const ACCT = (() => {
  const LS = window.localStorage, SS = window.sessionStorage;
  const PROFILES = "etp-profiles", REMEMBER = "etp-current", SESSION = "etp-current-tab";
  const read = (s, k, d) => { try { const v = JSON.parse(s.getItem(k)); return v ?? d; } catch (e) { return d; } };
  const profiles = () => read(LS, PROFILES, []);
  const saveProfiles = list => LS.setItem(PROFILES, JSON.stringify(list));
  const newId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  async function hash(id, pin) {
    const data = new TextEncoder().encode(id + ":" + pin);
    if (!(window.crypto && crypto.subtle)) return "plain:" + btoa(id + pin); // only on insecure origins
    const buf = await crypto.subtle.digest("SHA-256", data);
    return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, "0")).join("");
  }
  function currentId() {
    const id = SS.getItem(SESSION) || LS.getItem(REMEMBER);
    return id && profiles().some(p => p.id === id) ? id : null;
  }
  const current = () => profiles().find(p => p.id === currentId()) || null;
  function setCurrent(p) {
    SS.setItem(SESSION, p.id);
    if (p.pin) LS.removeItem(REMEMBER); else LS.setItem(REMEMBER, p.id); // a PIN is asked again in each new tab
  }
  const prefix = id => `etp:u:${id}:`;
  // The storage every progress feature uses. Same interface as localStorage.
  const store = {
    getItem(k) { const id = currentId(); return id ? LS.getItem(prefix(id) + k) : SS.getItem(k); },
    setItem(k, v) {
      const id = currentId();
      try { id ? LS.setItem(prefix(id) + k, v) : SS.setItem(k, v); }
      catch (e) { alert("Your browser's storage is full, so this couldn't be saved. Download a backup from your account page, then delete old saved tests."); }
    },
    removeItem(k) { const id = currentId(); id ? LS.removeItem(prefix(id) + k) : SS.removeItem(k); },
  };
  async function create(name, pin) {
    name = String(name || "").trim().slice(0, 40);
    if (!name) throw new Error("Please enter a name.");
    if (pin && !/^\d{4,8}$/.test(pin)) throw new Error("The PIN must be 4 to 8 digits, or leave it empty.");
    const list = profiles();
    if (list.some(p => p.name.toLowerCase() === name.toLowerCase())) throw new Error("There's already a profile with that name on this device.");
    const p = { id: newId(), name, created: new Date().toISOString() };
    p.pin = pin ? await hash(p.id, pin) : null;
    list.push(p); saveProfiles(list); setCurrent(p);
    return p;
  }
  async function signIn(id, pin) {
    const p = profiles().find(x => x.id === id);
    if (!p) return false;
    if (p.pin && (await hash(p.id, pin || "")) !== p.pin) return false;
    setCurrent(p); return true;
  }
  function signOut() { SS.removeItem(SESSION); LS.removeItem(REMEMBER); }
  function keysOf(id) { const pre = prefix(id), out = []; for (let i = 0; i < LS.length; i++) { const k = LS.key(i); if (k.startsWith(pre)) out.push(k); } return out; }
  function remove(id) {
    keysOf(id).forEach(k => LS.removeItem(k));
    saveProfiles(profiles().filter(p => p.id !== id));
    if (SS.getItem(SESSION) === id) SS.removeItem(SESSION);
    if (LS.getItem(REMEMBER) === id) LS.removeItem(REMEMBER);
  }
  function backup() {
    const p = current(); if (!p) return null;
    const data = {}; keysOf(p.id).forEach(k => data[k.slice(prefix(p.id).length)] = LS.getItem(k));
    return { app: "english-test-practice", version: 1, saved: new Date().toISOString(), profile: p, data };
  }
  // Restores a backup file as a profile on this device (replacing one with the same id).
  function restore(obj) {
    if (!obj || obj.app !== "english-test-practice" || !obj.profile || !obj.profile.id || typeof obj.data !== "object") throw new Error("That file isn't a backup from this site.");
    const p = { id: String(obj.profile.id).replace(/[^a-z0-9]/gi, ""), name: String(obj.profile.name || "Restored profile").slice(0, 40), created: obj.profile.created || new Date().toISOString(), pin: obj.profile.pin || null };
    keysOf(p.id).forEach(k => LS.removeItem(k));
    for (const [k, v] of Object.entries(obj.data)) if (/^etp-[a-z-]+$/.test(k) && typeof v === "string") LS.setItem(prefix(p.id) + k, v);
    const list = profiles().filter(x => x.id !== p.id); list.push(p); saveProfiles(list);
    return p;
  }
  // Usage of this browser's storage by the site, in KB (browsers allow about 5,000 KB).
  function usedKB() { let n = 0; for (let i = 0; i < LS.length; i++) { const k = LS.key(i); if (k.startsWith("etp")) n += k.length + (LS.getItem(k) || "").length; } return Math.round(n * 2 / 1024); }
  return { profiles, current, create, signIn, signOut, remove, backup, restore, store, usedKB };
})();
