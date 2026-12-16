/* ==========================================================
   Databáze otázek.
   Zdrojem jsou soubory otazky/*.json (jedno téma = jeden soubor),
   které čte a zapisuje lokální server (server.py / spustit.bat).
   Server změny commitne a pošle na GitHub.
   Na statickém webu (GitHub Pages) se soubory jen čtou podle
   otazky/seznam.json. Bez obojího zůstane kopie z prohlížeče.
   ========================================================== */
const Otazky = (() => {
  const CACHE = 'azkviz-otazky-cache';
  const TYPES = { otazka: 'Běžná', anone: 'ANO / NE' };
  let list = [];                 // [{ id, name, file, questions }]
  let mode = 'nacitam';          // 'nacitam' | 'server' | 'web' (jen čtení) | 'offline'
  let git = null;                // stav ukládání na GitHub ze serveru
  let error = '';                // poslední chyba zápisu
  let pending = 0;               // rozběhnuté zápisy
  const listeners = [];
  const canServe = /^https?:$/.test(location.protocol);

  const clone = o => JSON.parse(JSON.stringify(o));
  const newId = p => p + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  const slug = s => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
    .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60) || 'tema';
  const notify = () => listeners.forEach(f => f());

  // ---------- načtení ----------
  function fromCache() {
    try { const c = JSON.parse(localStorage.getItem(CACHE)); if (Array.isArray(c)) list = c; } catch {}
  }
  function toCache() { try { localStorage.setItem(CACHE, JSON.stringify(list)); } catch {} }

  const toThemes = soubory => soubory.filter(s => s.data && Array.isArray(s.data.questions)).map(s => ({
    id: s.data.id || s.soubor.replace(/\.json$/, ''),
    name: s.data.name || s.soubor,
    file: s.soubor,
    questions: s.data.questions,
  }));
  const brokenMsg = soubory => {
    const b = soubory.filter(s => !s.data || !Array.isArray(s.data.questions)).map(s => s.soubor);
    return b.length ? `Nepodařilo se načíst: ${b.join(', ')}` : '';
  };

  // 1) lokální server (spustit.bat) – čtení i zápis
  async function loadServer() {
    const r = await fetch('api/otazky', { cache: 'no-store' });
    if (!r.ok || !(r.headers.get('content-type') || '').includes('json')) throw new Error(r.status);
    const data = await r.json();
    list = toThemes(data.soubory); error = brokenMsg(data.soubory); git = data.git;
  }

  // 2) statický web (GitHub Pages apod.) – jen čtení souborů otazky/*.json
  async function loadStatic() {
    const ok = f => /^[a-z0-9][a-z0-9-]*\.json$/.test(f) && f !== 'seznam.json';
    let files = [];
    try { const r = await fetch('otazky/seznam.json', { cache: 'no-store' }); if (r.ok) files = await r.json(); } catch {}
    // na github.io se složka projde i přes GitHub API (najde i soubory nahrané přes web)
    const gh = location.hostname.match(/^([^.]+)\.github\.io$/i);
    const repo = location.pathname.split('/').filter(Boolean)[0];
    if (gh && repo) {
      try {
        const r = await fetch(`https://api.github.com/repos/${gh[1]}/${repo}/contents/otazky`);
        if (r.ok) files = [...files, ...(await r.json()).map(f => f.name)];
      } catch {}
    }
    files = [...new Set(files)].filter(ok).sort();
    if (!files.length) throw new Error('Žádné soubory s otázkami.');
    const soubory = await Promise.all(files.map(async soubor => {
      try { const r = await fetch('otazky/' + soubor, { cache: 'no-store' }); return { soubor, data: r.ok ? await r.json() : null }; }
      catch { return { soubor, data: null }; }
    }));
    const themesFound = toThemes(soubory);
    if (!themesFound.length) throw new Error('Žádné otázky.');
    list = themesFound; error = brokenMsg(soubory); git = null;
  }

  async function reload() {
    if (!canServe) { mode = 'offline'; return notify(); }
    try { await loadServer(); mode = 'server'; toCache(); }
    catch {
      try { await loadStatic(); mode = 'web'; toCache(); }
      catch { mode = 'offline'; }
    }
    notify();
  }

  // ---------- zápis na server ----------
  async function call(method, file, body) {
    pending++; notify();
    try {
      const r = await fetch('api/otazky/' + encodeURIComponent(file), {
        method, headers: { 'Content-Type': 'application/json' },
        body: body ? JSON.stringify(body) : undefined,
      });
      const res = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(res.chyba || r.status);
      git = res.git || git; error = '';
      watchGit();
    } catch (e) {
      error = `Uložení ${file} selhalo (${e.message}). Běží server (spustit.bat)?`;
    } finally { pending--; notify(); }
  }
  const writeTheme = t => call('PUT', t.file, { id: t.id, name: t.name, questions: t.questions });

  let gitTimer = null;
  function watchGit() {
    clearTimeout(gitTimer);
    if (git?.stav !== 'ceka') return;
    gitTimer = setTimeout(async () => {
      try { git = (await (await fetch('api/stav', { cache: 'no-store' })).json()).git; notify(); } catch {}
      watchGit();
    }, 1500);
  }

  const canEdit = () => mode === 'server';
  function changed(...ts) {
    if (!canEdit()) return false;
    toCache(); notify();
    ts.filter(Boolean).forEach(writeTheme);
    return true;
  }
  function uniqueFile(base) {
    const used = new Set([...list.map(t => t.file), 'seznam.json']);
    let name = `${slug(base)}.json`, n = 2;
    while (used.has(name)) name = `${slug(base)}-${n++}.json`;
    return name;
  }
  function uniqueName(name) {
    const used = new Set(list.map(t => t.name));
    let out = name, n = 2;
    while (used.has(out)) out = `${name} (${n++})`;
    return out;
  }

  addEventListener('storage', e => { if (e.key === CACHE) { fromCache(); notify(); } });

  const theme = id => list.find(t => t.id === id);
  function locate(qid) {
    for (const t of list) { const i = t.questions.findIndex(q => q.id === qid); if (i >= 0) return { t, i, q: t.questions[i] }; }
    return null;
  }

  // ---------- čtení ----------
  const themes = () => list;
  const all = () => list.flatMap(t => t.questions.map(q => ({ ...q, themeId: t.id, themeName: t.name })));
  function cats(themeId) {
    const qs = themeId ? (theme(themeId)?.questions || []) : list.flatMap(t => t.questions);
    return [...new Set(qs.map(q => q.cat).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'cs'));
  }
  const isYesNo = a => /^\s*(ANO|NE)\b/i.test(a);

  // ---------- témata ----------
  function addTheme(name) {
    if (!canEdit()) return null;
    name = uniqueName(name.trim() || 'Nové téma');
    const t = { id: newId('t'), name, file: uniqueFile(name), questions: [] };
    list.push(t); changed(t); return t.id;
  }
  function renameTheme(id, name) { const t = theme(id); if (t && name.trim() && canEdit()) { t.name = name.trim(); changed(t); } }
  function deleteTheme(id) {
    const t = theme(id); if (!t || !canEdit()) return;
    list = list.filter(x => x !== t); toCache(); notify();
    call('DELETE', t.file);
  }

  // ---------- otázky ----------
  function normalize(f) {
    return { type: f.type === 'anone' ? 'anone' : 'otazka', cat: (f.cat || '').trim() || 'Obecné', q: (f.q || '').trim(), a: (f.a || '').trim() };
  }
  function addQuestion(themeId, f) {
    const t = theme(themeId); if (!t || !canEdit()) return null;
    const q = { id: newId('q'), ...normalize(f) };
    t.questions.push(q); changed(t); return q.id;
  }
  function addMany(themeId, items) {
    const t = theme(themeId); if (!t || !canEdit()) return 0;
    for (const f of items) t.questions.push({ id: newId('q'), ...normalize(f) });
    changed(t); return items.length;
  }
  function updateQuestion(qid, f, themeId) {
    const loc = locate(qid); if (!loc || !canEdit()) return;
    Object.assign(loc.q, normalize(f));
    const target = themeId && themeId !== loc.t.id ? theme(themeId) : null;
    if (target) { loc.t.questions.splice(loc.i, 1); target.questions.push(loc.q); }
    changed(loc.t, target);
  }
  function deleteQuestion(qid) {
    const loc = locate(qid); if (!loc || !canEdit()) return;
    loc.t.questions.splice(loc.i, 1); changed(loc.t);
  }

  // ---------- import / export ----------
  function exportData(themeId) {
    const t = theme(themeId);
    if (t) return { id: t.id, name: t.name, questions: clone(t.questions) };
    return { format: 'hexkviz-otazky', version: 2, themes: list.map(x => ({ id: x.id, name: x.name, questions: clone(x.questions) })) };
  }
  // Každé importované téma se uloží jako nový soubor v otazky/.
  function importData(data, fileName) {
    if (!canEdit()) throw new Error('Import funguje jen při spuštění přes spustit.bat (server).');
    const ts = Array.isArray(data) ? data : Array.isArray(data?.themes) ? data.themes
      : Array.isArray(data?.questions) ? [data] : null;
    if (!ts) throw new Error('Soubor neobsahuje žádné otázky.');
    const ids = new Set(list.flatMap(t => t.questions.map(q => q.id)));
    const created = [];
    for (const src of ts) {
      if (!src || !Array.isArray(src.questions)) continue;
      const qs = src.questions.filter(q => q?.q).map(q => {
        const id = q.id && !ids.has(q.id) ? q.id : newId('q');
        ids.add(id);
        return { id, ...normalize(q) };
      });
      if (!qs.length) continue;
      const base = src.name || (fileName || 'Importované téma').replace(/\.json$/i, '');
      const name = uniqueName(base);
      const id = src.id && !theme(src.id) ? src.id : newId('t');
      const t = { id, name, file: uniqueFile(name), questions: qs };
      list.push(t); created.push(t);
    }
    if (!created.length) throw new Error('Soubor neobsahuje žádné otázky.');
    changed(...created);
    return created.map(t => ({ name: t.name, file: t.file, questions: t.questions.length }));
  }

  // ---------- barvy okruhů ----------
  const FIXED = { 'Obecně': '#7f8c8d', 'Obecné': '#7f8c8d', 'Monitor': '#2f5fb3', 'Projektor': '#8e44ad', 'Myš': '#16a085', 'Klávesnice': '#d35400', 'Zvuk': '#c0392b' };
  const PALETTE = ['#2f5fb3', '#8e44ad', '#16a085', '#d35400', '#c0392b', '#27ae60', '#b7950b', '#1f8a9e', '#a23d7a', '#5d6d7e'];
  function colorFor(cat) {
    if (FIXED[cat]) return FIXED[cat];
    let h = 0; for (const ch of String(cat)) h = (h * 31 + ch.charCodeAt(0)) | 0;
    return PALETTE[Math.abs(h) % PALETTE.length];
  }

  fromCache();
  reload();
  return {
    TYPES, themes, theme, all, cats, isYesNo, find: id => locate(id)?.q,
    addTheme, renameTheme, deleteTheme,
    addQuestion, addMany, updateQuestion, deleteQuestion,
    exportData, importData, colorFor, reload, canEdit,
    status: () => ({ mode, git, error, pending }),
    onChange: f => listeners.push(f),
  };
})();
