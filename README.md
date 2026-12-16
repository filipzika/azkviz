# Hexkvíz

Vědomostní hra pro dva týmy na trojúhelníkové desce z 28 hexagonů, inspirovaná formátem AZ-kvízu.
Běží v prohlížeči, nic se neinstaluje.

Hra má **dvě okna**:

| Okno | Soubor | Kde | Co ukazuje |
|---|---|---|---|
| Moderátor | `index.html` | tvůj monitor | otázku, správnou odpověď, desku na klikání, ovládání |
| Projektor | `projektor.html` | projektor | desku, týmy, skóre, kdo je na tahu, časovač |

## Spuštění

1. Otevři **https://filipzika.github.io/azkviz/** (nejlépe Chrome nebo Edge).
2. Klikni na **📽 Otevřít projektor** (nebo klávesa `P`).
3. Nové okno přetáhni na projektor a stiskni v něm `F` (nebo dvojklik) – celá obrazovka.
4. Dole u moderátora musí svítit **✓ Projektor připojen**.

> Pokud prohlížeč okno zablokuje, povol vyskakovací okna. Prohlížeč si pamatuje poslední
> načtené otázky, takže hra jde v nouzi otevřít i dvojklikem na `index.html` bez internetu.

Zvuky hraje okno projektoru – prohlížeč je povolí až po prvním kliknutí do toho okna.

## Pravidla

Podle herního řádu AZ-kvízu (body 7–11 a 21):

- O tom, kdo začíná, rozhoduje **los** (nebo ho zvolíš v dialogu Nová hra).
- Tým na tahu si vybere číslo pole, moderátor na něj klikne.
- **Kdo získá pole, předává tah soupeři** – další pole vybírá vždy tým, který pole nezískal.
  Když druhý tým odpoví špatně (pole zčerná), vybírá znovu tým, který měl otázku původně.
  Když pole zčerná po špatné odpovědi bez druhého týmu, tahy se prostě střídají.
- **Čas na výběr pole** (v TV 5 s): po vypršení jen zazní signál, tah se sám nepřepíná –
  případně ho přepneš Mezerníkem. Odpočet běží od druhého tahu, první výběr hry je bez limitu.
- **Prázdné pole** → běžná otázka.
  - **Správně** (`1`) → pole získá tým na tahu.
  - **Špatně** (`2`) → soupeř odpovídat nechce, pole zčerná.
  - **Chce odpovídat druhý tým** (`3`) → soupeř odpovídá (bez možnosti opravy):
    správně → pole je jeho, špatně → pole zčerná.
    (Šanci pro soupeře lze vypnout v nastavení, pak tlačítko 3 zmizí.)
- **Černé pole** → otázka ANO / NE. Správně → pole získá tým na tahu, špatně → získá ho soupeř.
- Vyhrává tým, jehož souvislá řada polí spojí **všechny tři strany** trojúhelníku.
- **Čas na hru** (v TV 7:30) se spustí výběrem prvního pole. Po vypršení se rozečtená otázka
  dohraje (včetně šance pro soupeře) a vyhrává tým s **více poli**. Při shodě následuje
  **rozstřel ANO / NE**: odpovídá tým, který dřív zmáčkne (bzučák, zvednutá ruka…); správně → vyhrává,
  špatně → vyhrává soupeř. Když nezmáčkne nikdo, prohrává tým, který by volil další pole.

Čas na hru, čas na výběr pole (obojí i **∞ neomezeně** nebo vlastní hodnota) a kdo začíná se volí v dialogu **Nová hra**.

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
| `L` | přehled otázek |
| `S` | nastavení |
| `P` | otevřít projektor |

## Nová hra a výběr otázek

Při spuštění (a po kliknutí na **Nová hra**) se otevře dialog, kde nastavíš jména a barvy týmů,
kdo začíná (los), **čas na hru** a **čas na výběr pole** (obojí i neomezeně nebo vlastní)
a vybereš, **ze kterých témat a okruhů** se budou otázky losovat. Kliknutím na okruh
(např. *Myš*) ho vypneš / zapneš. Dialog ukazuje, kolik volných otázek bude ve hře, a umí
vrátit do hry už použité otázky z vybraných témat.

## Otázky

Každé **téma je jeden soubor** `.json` ve složce [`otazky/`](otazky/). Ve hře se témata a okruhy
vybírají v dialogu **Nová hra**, tlačítko **Otázky** (`L`) je ukáže v přehledu (hledání, filtry,
vracení použitých otázek do hry ↺).

### Jak přidat nové téma

1. Připrav soubor, např. `chemie.json`:

   ```json
   {
     "name": "Chemie",
     "questions": [
       { "cat": "Prvky", "q": "Jakou značku má zlato?", "a": "Au" },
       { "cat": "Prvky", "q": "Je vodík nejlehčí prvek?", "a": "ANO" }
     ]
   }
   ```

   - `name` – název tématu ve hře, `cat` – okruh (lze vynechat), `q` – otázka, `a` – odpověď,
   - otázka s odpovědí začínající **ANO** nebo **NE** se použije na **černá pole**,
   - volitelně jde u otázky uvést `"id"` a `"type": "otazka"` / `"anone"`.
2. Na GitHubu otevři složku **otazky** → **Add file → Upload files** → nahraj soubor → **Commit changes**.
3. Do minuty se téma objeví ve hře (obnov stránku, případně Ctrl + F5).

Upravit nebo smazat téma = upravit / smazat jeho soubor na GitHubu (ikona tužky / koše).
Soubor `otazky/seznam.json` udržuje sám GitHub (Action *Seznam otázek*), neupravuj ho.

> Pozor na platný JSON: uvozovky `"`, čárky mezi otázkami, za poslední otázkou čárka není.
> Soubor s chybou hra přeskočí a v přehledu otázek napíše, který to je.

**Otázky se neopakují** – použité otázky si pamatuje prohlížeč. Vrátit je jde v přehledu
otázek (↺), v dialogu Nová hra, nebo v Nastavení → *Obnovit všechny otázky*.

## Nastavení

Čas na odpověď, čas pro soupeře, čas na ANO/NE, automatický start časovače, šance pro soupeře,
zvuky a zobrazení znění otázky na projektoru.

## Struktura

```
index.html        moderátor
projektor.html    projektor
otazky/           otázky – každé téma jeden .json soubor
js/databaze.js    načítání otázek ze složky otazky/
js/spravce.js     okno Otázky (přehled)
js/deska.js       deska, výpočet výhry, vykreslení
css/              styly
stare-verze/      předchozí jednookenní verze hry
```
