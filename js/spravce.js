/* ==========================================================
   Otázky – okno pro prohlížení témat a otázek (jen čtení).
   Otázky se přidávají nahráním .json souboru do složky otazky/
   na GitHubu. Tady jde hledat, filtrovat a vracet použité
   otázky zpět do hry.
   Spravce.init({ getUsed, unuse, onClose }) a Spravce.open(themeId?).
   ========================================================== */
const Spravce = (() => {
  let opts = { getUsed: () => ({}), unuse: () => {} };
  let cur = null;          // vybrané téma
  const F = { text: '', type: '', cat: '', state: '' };
  const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  const html = `
  <div class="modal" id="mSpravce">
    <div class="card sp">
      <div class="head">
        <h2>Otázky</h2>
        <div class="row">
          <button class="grey" id="spReload" title="Znovu načte otázky ze složky otazky/">⟳ Načíst znovu</button>
          <button class="grey" data-close>Zavřít<kbd>Esc</kbd></button>
        </div>
      </div>
      <div class="sp-status" id="spStatus"></div>
      <div class="sp-body">
        <aside>
          <div class="sp-themes" id="spThemes"></div>
          <details class="sp-help">
            <summary>Jak přidat otázky</summary>
            <p>Každé téma je jeden soubor <code>.json</code> ve složce <code>otazky/</code> na GitHubu.
              Nové téma přidáš tak, že soubor nahraješ do této složky (<b>Add file → Upload files</b>).
              Po chvíli se objeví ve hře – stačí stránku obnovit.</p>
            <pre>{
  "name": "Název tématu",
  "questions": [
    { "cat": "Okruh", "q": "Otázka?", "a": "Odpověď" },
    { "cat": "Okruh", "q": "Otázka ANO / NE?", "a": "ANO" }
  ]
}</pre>
            <p>Otázka s odpovědí začínající <b>ANO</b> nebo <b>NE</b> se použije na černá pole.</p>
            <p id="spRepoLink"></p>
          </details>
        </aside>
        <section id="spMain">
          <div class="sp-theme-head">
            <h3 id="spThemeName"></h3>
            <code id="spThemeFile" title="Soubor, ve kterém je téma uložené"></code>
          </div>
          <div class="sp-filter">
            <input id="flText" placeholder="🔍 Hledat v otázkách a odpovědích">
            <select id="flType"><option value="">Všechny typy</option><option value="otazka">Běžné</option><option value="anone">ANO / NE</option></select>
            <select id="flCat"></select>
            <select id="flState"><option value="">Použité i volné</option><option value="free">Jen volné</option><option value="used">Jen použité</option></select>
            <span id="flCount"></span>
          </div>
          <div class="scroll sp-table"><table>
            <thead><tr><th>Typ</th><th>Okruh</th><th>Otázka</th><th>Odpověď</th><th>Stav</th></tr></thead>
            <tbody id="spRows"></tbody>
          </table></div>
        </section>
        <section id="spEmpty" class="sp-empty hidden">Zatím se nenačetly žádné otázky.</section>
      </div>
    </div>
  </div>`;
  document.body.insertAdjacentHTML('beforeend', html);
  const $ = id => document.getElementById(id);
  $('mSpravce').querySelector('[data-close]').onclick = close;

  function renderStatus() {
    const s = Otazky.status(), el = $('spStatus');
    const n = Otazky.themes().length;
    let cls = 'ok', text;
    if (s.mode === 'nacitam') { cls = 'wait'; text = 'Načítám otázky…'; }
    else if (s.mode === 'offline') {
      cls = 'bad';
      text = `Otázky se nepodařilo načíst${s.error ? ` (${esc(s.error)})` : ''}. ${n ? 'Používám kopii z minula.' : ''} Otevři hru na GitHub Pages.`;
    } else {
      text = `Načteno ${n} témat ze složky otazky/.` + (s.error ? ` ⚠ ${esc(s.error)}` : '');
      if (s.error) cls = 'wait';
    }
    el.className = 'sp-status ' + cls;
    el.innerHTML = text;
    const gh = Otazky.repoInfo();
    $('spRepoLink').innerHTML = gh ? `<a href="${esc(gh.folder)}" target="_blank" rel="noopener">Otevřít složku otazky/ na GitHubu ↗</a>` : '';
  }

  function render() {
    renderStatus();
    const themes = Otazky.themes();
    if (!themes.find(t => t.id === cur)) cur = themes[0]?.id || null;
    const used = opts.getUsed();
    $('spThemes').innerHTML = themes.map(t => {
      const n = t.questions.filter(q => q.type === 'otazka').length, y = t.questions.length - n;
      const free = t.questions.filter(q => !(q.id in used)).length;
      return `<button class="sp-theme ${t.id === cur ? 'on' : ''}" data-t="${esc(t.id)}">
        <b>${esc(t.name)}</b><small>${n} běžných · ${y} ANO/NE · ${free} volných</small></button>`;
    }).join('');
    $('spThemes').querySelectorAll('[data-t]').forEach(b => b.onclick = () => { cur = b.dataset.t; F.cat = ''; render(); });
    $('spMain').classList.toggle('hidden', !cur);
    $('spEmpty').classList.toggle('hidden', !!cur);
    if (!cur) return;

    const t = Otazky.theme(cur);
    $('spThemeName').textContent = t.name;
    $('spThemeFile').textContent = `otazky/${t.file}`;
    const cats = Otazky.cats(cur);
    $('flCat').innerHTML = `<option value="">Všechny okruhy</option>` + cats.map(c => `<option ${c === F.cat ? 'selected' : ''}>${esc(c)}</option>`).join('');

    const needle = F.text.toLowerCase();
    const rows = t.questions.filter(q =>
      (!F.type || q.type === F.type) && (!F.cat || q.cat === F.cat) &&
      (!F.state || (F.state === 'used') === (q.id in used)) &&
      (!needle || (q.q + ' ' + q.a + ' ' + q.cat).toLowerCase().includes(needle)));
    $('flCount').textContent = `${rows.length} z ${t.questions.length}`;
    $('spRows').innerHTML = rows.map(q => {
      const u = q.id in used;
      return `<tr class="${u ? 'used' : ''}">
        <td><span class="sp-type ${q.type}">${q.type === 'anone' ? 'ANO/NE' : 'Běžná'}</span></td>
        <td><span class="cat" style="background:${Otazky.colorFor(q.cat)}">${esc(q.cat)}</span></td>
        <td>${esc(q.q)}</td><td><b>${esc(q.a)}</b></td>
        <td>${u ? `použitá <button class="mini" data-unuse="${esc(q.id)}" title="Vrátit otázku do hry">↺</button>` : 'volná'}</td>
      </tr>`;
    }).join('') || `<tr><td colspan="5" class="sp-none">Žádné otázky neodpovídají filtru.</td></tr>`;
    $('spRows').querySelectorAll('[data-unuse]').forEach(b => b.onclick = () => { opts.unuse(b.dataset.unuse); render(); });
  }

  $('flText').oninput = () => { F.text = $('flText').value; render(); };
  $('flType').onchange = () => { F.type = $('flType').value; render(); };
  $('flCat').onchange = () => { F.cat = $('flCat').value; render(); };
  $('flState').onchange = () => { F.state = $('flState').value; render(); };
  $('spReload').onclick = () => Otazky.reload();

  Otazky.onChange(() => { if ($('mSpravce').classList.contains('open')) render(); });

  function open(themeId) { if (themeId) cur = themeId; render(); $('mSpravce').classList.add('open'); }
  function close() { $('mSpravce').classList.remove('open'); opts.onClose?.(); }
  return { init: o => Object.assign(opts, o), open, close, isOpen: () => $('mSpravce').classList.contains('open') };
})();
