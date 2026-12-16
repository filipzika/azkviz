/* ==========================================================
   Databáze otázek – jen pro čtení.
   Každé téma je jeden soubor otazky/*.json v repozitáři.
   Nové téma = nahrát nový .json soubor do složky otazky/ na GitHubu.
   Seznam souborů: na github.io přes GitHub API, jinak otazky/seznam.json
   (ten udržuje GitHub Action). Poslední načtené otázky si prohlížeč
   pamatuje, takže hra funguje i při otevření index.html bez internetu.
   ========================================================== */
const Otazky = (() => {
  const CACHE = 'azkviz-otazky-cache';
  const TYPES = { otazka: 'Běžná', anone: 'ANO / NE' };
  let list = [];                 // [{ id, name, file, questions }]
  let mode = 'nacitam';          // 'nacitam' | 'web' | 'offline'
  let error = '';
  const listeners = [];
  const notify = () => listeners.forEach(f => f());
  const isYesNo = a => /^\s*(ANO|NE)\b/i.test(a || '');

  function fromCache() {
    try { const c = JSON.parse(localStorage.getItem(CACHE)); if (Array.isArray(c)) list = c; } catch {}
  }
  function toCache() { try { localStorage.setItem(CACHE, JSON.stringify(list)); } catch {} }
  addEventListener('storage', e => { if (e.key === CACHE) { fromCache(); notify(); } });

  // Kde leží repozitář na GitHubu (jen na github.io).
  function repoInfo() {
    const gh = location.hostname.match(/^([^.]+)\.github\.io$/i);
    const repo = location.pathname.split('/').filter(Boolean)[0];
    return gh && repo ? { owner: gh[1], repo, folder: `https://github.com/${gh[1]}/${repo}/tree/main/otazky` } : null;
  }

  // Stabilní ID pro otázky zadané bez "id" (podle znění otázky).
  function hashId(file, text) {
    let h = 0; for (const ch of file + '|' + text) h = (h * 31 + ch.charCodeAt(0)) | 0;
    return file.replace(/\.json$/, '') + '-' + (h >>> 0).toString(36);
  }

  // Převede obsah souboru na téma; toleruje ručně psané soubory (chybějící id, typ, okruh).
  function toTheme(file, data) {
    const src = Array.isArray(data) ? { questions: data } : data;
    if (!src || !Array.isArray(src.questions)) return null;
    const seen = new Set();
    const questions = src.questions.filter(q => q && q.q && q.a).map(q => {
      const text = String(q.q).trim(), a = String(q.a).trim();
      let id = q.id ? String(q.id) : hashId(file, text);
      while (seen.has(id)) id += '_';
      seen.add(id);
      const type = q.type === 'anone' || q.type === 'otazka' ? q.type : (isYesNo(a) ? 'anone' : 'otazka');
      return { id, type, cat: String(q.cat || '').trim() || 'Obecné', q: text, a };
    });
    return { id: src.id || file.replace(/\.json$/, ''), name: src.name || file.replace(/\.json$/, ''), file, questions };
  }

  async function listFiles() {
    const ok = f => /\.json$/i.test(f) && f !== 'seznam.json';
    let files = [];
    const gh = repoInfo();
    if (gh) {
      try {
        const r = await fetch(`https://api.github.com/repos/${gh.owner}/${gh.repo}/contents/otazky`);
        if (r.ok) files = (await r.json()).map(f => f.name);
      } catch {}
    }
    try {
      const r = await fetch('otazky/seznam.json', { cache: 'no-store' });
      if (r.ok) files = files.concat(await r.json());
    } catch {}
    return [...new Set(files)].filter(ok).sort((a, b) => a.localeCompare(b));
  }

  async function reload() {
    if (!/^https?:$/.test(location.protocol)) { mode = 'offline'; return notify(); }
    try {
      const files = await listFiles();
      if (!files.length) throw new Error('Nenašel jsem žádné soubory s otázkami.');
      const loaded = await Promise.all(files.map(async file => {
        try {
          const r = await fetch('otazky/' + encodeURIComponent(file), { cache: 'no-store' });
          if (!r.ok) throw new Error(r.status);
          return { file, theme: toTheme(file, await r.json()) };
        } catch (e) { return { file, theme: null }; }
      }));
      const good = loaded.filter(x => x.theme && x.theme.questions.length).map(x => x.theme);
      const bad = loaded.filter(x => !x.theme).map(x => x.file);
      if (!good.length) throw new Error('Soubory s otázkami se nepodařilo načíst.');
      list = good; mode = 'web'; toCache();
      error = bad.length ? `Tyto soubory nejdou přečíst (chyba v JSON?): ${bad.join(', ')}` : '';
    } catch (e) { mode = 'offline'; error = e.message; }
    notify();
  }

  const theme = id => list.find(t => t.id === id);
  function find(qid) { for (const t of list) { const q = t.questions.find(x => x.id === qid); if (q) return q; } return null; }
  const themes = () => list;
  const all = () => list.flatMap(t => t.questions.map(q => ({ ...q, themeId: t.id, themeName: t.name })));
  function cats(themeId) {
    const qs = themeId ? (theme(themeId)?.questions || []) : list.flatMap(t => t.questions);
    return [...new Set(qs.map(q => q.cat).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'cs'));
  }
  function exportData(themeId) {
    const t = theme(themeId);
    return t ? { id: t.id, name: t.name, questions: t.questions } : { themes: list };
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
    TYPES, themes, theme, all, cats, isYesNo, find, exportData, colorFor, reload, repoInfo,
    status: () => ({ mode, error }),
    onChange: f => listeners.push(f),
  };
})();
