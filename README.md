# Hexkvíz

Vědomostní hra pro dva týmy na trojúhelníkové desce z 28 hexagonů, inspirovaná formátem AZ-kvízu.
Běží lokálně v prohlížeči. K ukládání otázek do souborů (a na GitHub) potřebuje Python.

Hra má **dvě okna**:

| Okno | Soubor | Kde | Co ukazuje |
|---|---|---|---|
| Moderátor | `index.html` | tvůj monitor | otázku, správnou odpověď, desku na klikání, ovládání |
| Projektor | `projektor.html` | projektor | desku, týmy, skóre, kdo je na tahu, časovač |

## Spuštění

1. Spusť **`spustit.bat`** (dvojklikem). Otevře se okno serveru a v prohlížeči hra
   na `http://localhost:8765`. Okno serveru nech během hry otevřené.
2. Klikni na **📽 Otevřít projektor** (nebo klávesa `P`).
3. Nové okno přetáhni na projektor a stiskni v něm `F` (nebo dvojklik) – celá obrazovka.
4. Dole u moderátora musí svítit **✓ Projektor připojen**.

> Pokud prohlížeč okno zablokuje, povol vyskakovací okna. Server potřebuje
> [Python](https://www.python.org/downloads/) (místo `spustit.bat` lze i `python server.py`).

### Bez instalace – GitHub Pages

Hra běží i na **https://filipzika.github.io/azkviz/** – stačí otevřít v prohlížeči, nic se
nespouští. Otázky načte ze složky `otazky/` na GitHubu, ale **jen pro čtení**: přidávat,
upravovat a importovat otázky jde jen ve hře spuštěné přes `spustit.bat`. Po pushi se změny
na Pages objeví zhruba do minuty.

| Spuštění | Hrát | Upravovat a importovat otázky |
|---|---|---|
| `spustit.bat` | ✔ | ✔ (uloží se do souborů a na GitHub) |
| GitHub Pages | ✔ | ✘ jen čtení |
| dvojklik na `index.html` | ✔ (kopie otázek z posledního spuštění) | ✘ |

Zvuky hraje okno projektoru – prohlížeč je povolí až po prvním kliknutí do toho okna.

## Pravidla

Podle herního řádu AZ-kvízu (body 7–11 a 21):

- O tom, kdo začíná, rozhoduje **los** (nebo ho zvolíš v dialogu Nová hra).
- Tým na tahu si vybere číslo pole, moderátor na něj klikne.
- **Kdo získá pole, předává tah soupeři** – další pole vybírá vždy tým, který pole nezískal.
  Když pole zčerná, tahy se prostě střídají.
- **Limit na výběr pole** (v TV 5 s): kdo nevybere včas, ztrácí tah – právo volby má soupeř.
  Odpočet běží od druhého tahu, první výběr hry je bez limitu.
- **Prázdné pole** → běžná otázka.
  - **Správně** (`1`) → pole získá tým na tahu.
  - **Špatně** (`2`) → soupeř odpovídat nechce, pole zčerná.
  - **Chce odpovídat druhý tým** (`3`) → soupeř odpovídá (bez možnosti opravy):
    správně → pole je jeho, špatně → pole zčerná.
    (Šanci pro soupeře lze vypnout v nastavení, pak tlačítko 3 zmizí.)
- **Černé pole** → otázka ANO / NE. Správně → pole získá tým na tahu, špatně → získá ho soupeř.
- Vyhrává tým, jehož souvislá řada polí spojí **všechny tři strany** trojúhelníku.
- **Limit hry** (v TV 7:30) se spustí výběrem prvního pole. Po vypršení se rozečtená otázka
  dohraje (včetně šance pro soupeře) a vyhrává tým s **více poli**. Při shodě následuje
  **rozstřel ANO / NE**: odpovídá tým, který dřív zmáčkne (bzučák, zvednutá ruka…); správně → vyhrává,
  špatně → vyhrává soupeř. Když nezmáčkne nikdo, prohrává tým, který by volil další pole.

Limit hry, limit na výběr pole a kdo začíná se volí v dialogu **Nová hra**.

## Ovládání moderátora

| Klávesa | Akce |
|---|---|
| klik na pole | tým si vybral toto pole (vytáhne se otázka) |
| pravé tlačítko / Shift + klik | ruční úprava pole |
| `1` / `2` | správně / špatně (špatně = černé pole); v rozstřelu: dřív zmáčkl tým 1 / tým 2 |
| `3` | chce odpovídat druhý tým; v rozstřelu: nikdo nezmáčkl |
| `T` | spustit / pozastavit časovač (odpověď i výběr pole) |
| `R` | časovač znovu od začátku |
| `G` | pozastavit / spustit čas hry (nebo klik na hodiny) |
| `N` | jiná otázka (stávající zůstane použitá) |
| `O` | ukázat / skrýt správnou odpověď na projektoru |
| `Esc` | zrušit výběr pole |
| `Mezerník` | přepnout tým na tahu |
| `Ctrl + Z` | zpět |
| `L` | správa otázek |
| `S` | nastavení |
| `P` | otevřít projektor |

**Otázky se neopakují** – každá otevřená otázka se označí jako použitá a nevrátí se ani v další hře.
Obnovit je lze v Nastavení → *Obnovit všechny otázky*.

## Nová hra a výběr otázek

Při spuštění (a po kliknutí na **Nová hra**) se otevře dialog, kde nastavíš jména a barvy týmů,
kdo začíná (los), **limit hry** a **limit na výběr pole** (obojí lze i bez limitu)
a vybereš, **ze kterých témat a okruhů** se budou otázky losovat. Kliknutím na okruh
(např. *Myš*) ho vypneš / zapneš. Dialog ukazuje, kolik volných otázek bude ve hře, a umí
vrátit do hry už použité otázky z vybraných témat.

## Správa otázek

Tlačítko **Správa otázek** (`L`) – otázky jsou rozdělené do **témat** (např. *Počítačové periferie*),
každá otázka má **okruh** (Monitor, Myš…) a **typ**:

- **Běžná** – pro prázdná pole,
- **ANO / NE** – pro černá pole, odpověď musí začínat slovem ANO nebo NE.

Ve správě můžeš:

- přidávat, upravovat (✎) a mazat (🗑) otázky, přesunout otázku do jiného tématu,
- vytvářet, přejmenovávat a mazat témata,
- hromadně vložit otázky, jedna na řádek: `Okruh | Otázka | Odpověď`,
- hledat a filtrovat podle typu, okruhu a stavu, vracet použité otázky do hry (↺),
- **Import** – každý importovaný soubor `.json` se uloží jako **nové téma = nový soubor**
  ve složce `otazky/` (lze vybrat víc souborů najednou),
- **Export** tématu nebo všech témat do `.json` (záloha, sdílení s kolegy).

### Kde jsou otázky uložené

Každé téma je jeden soubor ve složce [`otazky/`](otazky/), např. `otazky/periferie.json`:

```json
{
  "id": "periferie",
  "name": "Počítačové periferie",
  "questions": [
    { "id": "s1-0", "type": "otazka", "cat": "Obecně", "q": "Znění otázky", "a": "Odpověď" },
    { "id": "yn-0", "type": "anone",  "cat": "Monitor", "q": "Otázka ANO / NE?", "a": "ANO" }
  ]
}
```

Každou změnu (import, úprava, smazání) zapíše server do souborů, **sám ji commitne a pošle
na GitHub** (`git push`) – změny během pár sekund se spojí do jednoho commitu. Stav ukládání
ukazuje lišta nahoře ve Správě otázek. Když push selže (třeba bez internetu), změna zůstane
uložená lokálně v gitu a odešle se s další změnou, případně ručně přes `git push`.

Soubor `otazky/seznam.json` je seznam souborů s otázkami pro GitHub Pages – server ho udržuje sám.
Server při spuštění stáhne změny z GitHubu (`git pull`), takže otázky přidané jinde nepřepíše.
Na jiném počítači stačí repozitář naklonovat a spustit `spustit.bat`.
Soubory v `otazky/` jde upravovat i ručně – po uložení klikni ve Správě otázek na **⟳ Načíst znovu**.

Seznam použitých otázek a nastavení si pamatuje prohlížeč (localStorage).

## Nastavení

Čas na odpověď, čas pro soupeře, čas na ANO/NE, automatický start časovače, šance pro soupeře,
zvuky a zobrazení znění otázky na projektoru.

## Struktura

```
index.html        moderátor
projektor.html    projektor
spustit.bat       spuštění hry (server + prohlížeč)
server.py         lokální server: hra, soubory otázek, commit a push na GitHub
otazky/           otázky – každé téma jeden .json soubor
js/databaze.js    databáze otázek (čtení a zápis přes server, import/export)
js/spravce.js     okno Správa otázek
js/deska.js       deska, výpočet výhry, vykreslení
css/              styly
stare-verze/      předchozí jednookenní verze hry
```
