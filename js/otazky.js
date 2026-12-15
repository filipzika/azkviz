content = r'''/* ==========================================================
   VÝCHOZÍ OTÁZKY
   Témata → otázky. Typ 'otazka' = běžná otázka, 'anone' = otázka
   ANO / NE pro černá pole (odpověď začíná ANO nebo NE).
   ========================================================== */
const VYCHOZI_TEMATA = [
  {
    id: "popkultura",
    name: "Známé filmy, seriály a videohry",
    questions: [
      // FILMY
      { id: "film-0", type: "otazka", cat: "Filmy", q: "Jak se jmenuje škola čar a kouzel, kterou navštěvuje Harry Potter?", a: "Bradavice (Hogwarts)" },
      { id: "film-1", type: "otazka", cat: "Filmy", q: "Kdo režíroval film Titanic z roku 1997?", a: "James Cameron" },
      { id: "film-2", type: "otazka", cat: "Filmy", q: "Jak se jmenuje archeolog a dobrodruh s kloboukem a bičem?", a: "Indiana Jones" },
      { id: "film-3", type: "otazka", cat: "Filmy", q: "Ve kterém filmovém světě vystupuje Darth Vader?", a: "Star Wars (Hvězdné války)" },
      { id: "film-4", type: "otazka", cat: "Filmy", q: "Jak se jmenuje hobit, který nese Prsten do Mordoru?", a: "Frodo Pytlík" },
      { id: "film-5", type: "otazka", cat: "Filmy", q: "Který herec ztvárnil Jacka Sparrowa v sérii Piráti z Karibiku?", a: "Johnny Depp" },
      { id: "film-6", type: "otazka", cat: "Filmy", q: "Jak se jmenuje sněhulák z animovaného filmu Ledové království?", a: "Olaf" },
      { id: "film-7", type: "otazka", cat: "Filmy", q: "Jak se jmenuje dinosauří park ve filmu Stevena Spielberga?", a: "Jurský park (Jurassic Park)" },
      { id: "film-8", type: "otazka", cat: "Filmy", q: "Který superhrdina je alter egem Bruce Waynea?", a: "Batman" },
      { id: "film-9", type: "otazka", cat: "Filmy", q: "Jak se jmenuje zelený zlobr z filmové série studia DreamWorks?", a: "Shrek" },
      { id: "film-10", type: "otazka", cat: "Filmy", q: "Kdo je hlavním protivníkem Avengers ve filmu Avengers: Endgame?", a: "Thanos" },
      { id: "film-11", type: "otazka", cat: "Filmy", q: "Jak se jmenuje robot, který zůstane na Zemi ve stejnojmenném animovaném filmu?", a: "WALL-E" },
      { id: "film-12", type: "otazka", cat: "Filmy", q: "Ve kterém filmu zazní slavná věta „I'll be back“?", a: "Terminátor" },
      { id: "film-13", type: "otazka", cat: "Filmy", q: "Jak se jmenuje leví princ z animovaného filmu Lví král?", a: "Simba" },
      { id: "film-14", type: "otazka", cat: "Filmy", q: "Který herec ztvárnil hlavní roli ve filmu Forrest Gump?", a: "Tom Hanks" },
      { id: "film-15", type: "otazka", cat: "Filmy", q: "Jak se jmenuje planeta, na které se odehrává většina filmu Avatar?", a: "Pandora" },
      { id: "film-16", type: "otazka", cat: "Filmy", q: "Která filmová série sleduje agenta s krycím jménem 007?", a: "James Bond" },
      { id: "film-17", type: "otazka", cat: "Filmy", q: "Jak se jmenuje klaunský padouch, který je úhlavním nepřítelem Batmana?", a: "Joker" },
      { id: "film-18", type: "otazka", cat: "Filmy", q: "Kdo režíroval film E.T. – Mimozemšťan?", a: "Steven Spielberg" },
      { id: "film-19", type: "otazka", cat: "Filmy", q: "Jak se jmenuje princezna, kterou ve filmu Princezna nevěsta hledá Westley?", a: "Buttercup" },
      { id: "film-20", type: "otazka", cat: "Filmy", q: "Jak se jmenuje kovbojská hračka z filmové série Toy Story?", a: "Woody" },
      { id: "film-21", type: "otazka", cat: "Filmy", q: "Který herec hraje Iron Mana v marvelovských filmech?", a: "Robert Downey Jr." },
      { id: "film-22", type: "otazka", cat: "Filmy", q: "Jak se jmenuje hotel, ve kterém se odehrává horor Osvícení?", a: "Overlook Hotel" },
      { id: "film-23", type: "otazka", cat: "Filmy", q: "Který český režisér natočil oscarový film Kolja?", a: "Jan Svěrák" },
      { id: "film-24", type: "otazka", cat: "Filmy", q: "Jak se jmenuje hlavní postava filmové série Hunger Games?", a: "Katniss Everdeen" },
      { id: "film-25", type: "otazka", cat: "Filmy", q: "Jak se jmenuje animovaný film, ve kterém se emoce hlavní hrdinky jmenují Radost, Smutek či Vztek?", a: "V hlavě (Inside Out)" },
      { id: "film-26", type: "otazka", cat: "Filmy", q: "Kdo ztvárnil hlavní roli ve filmu Gladiátor z roku 2000?", a: "Russell Crowe" },
      { id: "film-27", type: "otazka", cat: "Filmy", q: "Jak se jmenuje kouzelný koberec v animovaném filmu Aladin?", a: "Létající koberec" },
      // SERIÁLY
      { id: "serial-0", type: "otazka", cat: "Seriály", q: "Ve kterém městě žijí přátelé ze seriálu Přátelé (Friends)?", a: "V New Yorku" },
      { id: "serial-1", type: "otazka", cat: "Seriály", q: "Jak se jmenuje kavárna, ve které se často scházejí postavy seriálu Přátelé?", a: "Central Perk" },
      { id: "serial-2", type: "otazka", cat: "Seriály", q: "Jak se jmenuje kontinent, na kterém se odehrává většina seriálu Hra o trůny?", a: "Západozemí (Westeros)" },
      { id: "serial-3", type: "otazka", cat: "Seriály", q: "Jakou přezdívku má hlavní postava seriálu Perníkový táta (Breaking Bad)?", a: "Heisenberg" },
      { id: "serial-4", type: "otazka", cat: "Seriály", q: "Jak se jmenuje městečko, ve kterém se odehrává seriál Stranger Things?", a: "Hawkins" },
      { id: "serial-5", type: "otazka", cat: "Seriály", q: "Jak se jmenuje hlavní hrdina seriálu Mandalorian?", a: "Din Djarin" },
      { id: "serial-6", type: "otazka", cat: "Seriály", q: "Jak se jmenuje malá zelená postava známá jako Baby Yoda?", a: "Grogu" },
      { id: "serial-7", type: "otazka", cat: "Seriály", q: "Jak se jmenuje rodina ze seriálu Simpsonovi?", a: "Simpsonovi" },
      { id: "serial-8", type: "otazka", cat: "Seriály", q: "Jak se jmenuje soused Simpsonových, který často říká „Čau, sousede“?", a: "Ned Flanders" },
      { id: "serial-9", type: "otazka", cat: "Seriály", q: "Který seriál sleduje životní příběh britské královny Alžběty II.?", a: "The Crown" },
      { id: "serial-10", type: "otazka", cat: "Seriály", q: "Jak se jmenuje lékařská postava, kterou hraje Hugh Laurie v seriálu Dr. House?", a: "Dr. Gregory House" },
      { id: "serial-11", type: "otazka", cat: "Seriály", q: "Jak se jmenuje hlavní hrdina seriálu Dexter, který pracuje jako krevní analytik?", a: "Dexter Morgan" },
      { id: "serial-12", type: "otazka", cat: "Seriály", q: "Jak se jmenuje fiktivní kancelářská firma v seriálu Kancl (The Office, americká verze)?", a: "Dunder Mifflin" },
      { id: "serial-13", type: "otazka", cat: "Seriály", q: "Která postava ze seriálu Teorie velkého třesku je teoretický fyzik a často říká „Bazinga“?", a: "Sheldon Cooper" },
      { id: "serial-14", type: "otazka", cat: "Seriály", q: "Jak se jmenuje město, ve kterém žije detektiv Colombo?", a: "Los Angeles" },
      { id: "serial-15", type: "otazka", cat: "Seriály", q: "Jak se jmenuje hlavní postava seriálu Červený trpaslík, která se probudí po miliony let?", a: "Dave Lister" },
      { id: "serial-16", type: "otazka", cat: "Seriály", q: "Jak se jmenuje hospoda ze seriálu Jak jsem poznal vaši matku?", a: "MacLaren's Pub" },
      { id: "serial-17", type: "otazka", cat: "Seriály", q: "Jak se jmenuje zaklínač v seriálu Zaklínač (The Witcher)?", a: "Geralt z Rivie" },
      { id: "serial-18", type: "otazka", cat: "Seriály", q: "Jak se jmenuje hlavní hrdinka seriálu Wednesday?", a: "Wednesday Addamsová" },
      { id: "serial-19", type: "otazka", cat: "Seriály", q: "Jak se jmenuje animovaný seriál o čtyřech chlapcích z Colorada?", a: "Městečko South Park (South Park)" },
      { id: "serial-20", type: "otazka", cat: "Seriály", q: "Která postava seriálu Star Trek je kapitánem lodi Enterprise v původním seriálu?", a: "James T. Kirk" },
      { id: "serial-21", type: "otazka", cat: "Seriály", q: "Jak se jmenuje detektivní seriál, ve kterém vystupuje Sherlock Holmes v moderním Londýně a hraje ho Benedict Cumberbatch?", a: "Sherlock" },
      { id: "serial-22", type: "otazka", cat: "Seriály", q: "Jak se jmenuje český seriál z nemocničního prostředí, který se odehrává v kamenické nemocnici?", a: "Ordinace v růžové zahradě 2" },
      { id: "serial-23", type: "otazka", cat: "Seriály", q: "Který seriál sleduje přeživší letecké havárie na tajemném ostrově?", a: "Ztraceni (Lost)" },
      { id: "serial-24", type: "otazka", cat: "Seriály", q: "Jak se jmenuje šéf policie Jim Hopper v seriálu Stranger Things?", a: "Jim Hopper" },
      { id: "serial-25", type: "otazka", cat: "Seriály", q: "Jak se jmenuje hlavní postava seriálu Mr. Robot?", a: "Elliot Alderson" },
      { id: "serial-26", type: "otazka", cat: "Seriály", q: "Který seriál se odehrává v nemocnici Sacred Heart a sleduje J. D. a jeho kolegy?", a: "Scrubs (Scrubs: Doktůrci)" },
      // VIDEOHRY
      { id: "hra-0", type: "otazka", cat: "Videohry", q: "Jak se jmenuje instalatérská postava společnosti Nintendo, která zachraňuje princeznu Peach?", a: "Mario" },
      { id: "hra-1", type: "otazka", cat: "Videohry", q: "Jak se jmenuje Mariův bratr v zelené čepici?", a: "Luigi" },
      { id: "hra-2", type: "otazka", cat: "Videohry", q: "Jak se jmenuje modrý ježek od společnosti Sega?", a: "Sonic" },
      { id: "hra-3", type: "otazka", cat: "Videohry", q: "Jak se jmenuje hrdina herní série The Legend of Zelda?", a: "Link" },
      { id: "hra-4", type: "otazka", cat: "Videohry", q: "Jak se jmenuje princezna, jejíž jméno nese série The Legend of Zelda?", a: "Zelda" },
      { id: "hra-5", type: "otazka", cat: "Videohry", q: "Jak se jmenuje hlavní postava série Tomb Raider?", a: "Lara Croftová" },
      { id: "hra-6", type: "otazka", cat: "Videohry", q: "Jak se jmenuje hlavní hrdina série God of War?", a: "Kratos" },
      { id: "hra-7", type: "otazka", cat: "Videohry", q: "Jak se jmenuje herní svět tvořený bloky, ve kterém hráči těží suroviny a staví?", a: "Minecraft" },
      { id: "hra-8", type: "otazka", cat: "Videohry", q: "Jak se jmenuje zelený protivník v Minecraftu, který po přiblížení exploduje?", a: "Creeper" },
      { id: "hra-9", type: "otazka", cat: "Videohry", q: "Jak se jmenuje hlavní postava série Grand Theft Auto V, kterou lze ovládat společně s dalšími dvěma protagonisty a která žije v Los Santos?", a: "Michael De Santa (dalšími protagonisty jsou Franklin a Trevor)" },
      { id: "hra-10", type: "otazka", cat: "Videohry", q: "Jak se jmenuje postapokalyptická herní série od studia Naughty Dog s Ellie a Joelem?", a: "The Last of Us" },
      { id: "hra-11", type: "otazka", cat: "Videohry", q: "Jak se jmenuje hlavní hrdina série Halo?", a: "Master Chief (John-117)" },
      { id: "hra-12", type: "otazka", cat: "Videohry", q: "Jak se jmenuje battle royale hra, ve které hráči staví konstrukce a tančí emoce?", a: "Fortnite" },
      { id: "hra-13", type: "otazka", cat: "Videohry", q: "Jak se jmenuje česká herní série, ve které hráč vede středověkého Jindřicha ze Skalice?", a: "Kingdom Come: Deliverance" },
      { id: "hra-14", type: "otazka", cat: "Videohry", q: "Která česká firma vytvořila sérii Mafia?", a: "Illusion Softworks (později 2K Czech)" },
      { id: "hra-15", type: "otazka", cat: "Videohry", q: "Jak se jmenuje hlavní hrdina série The Witcher?", a: "Geralt z Rivie" },
      { id: "hra-16", type: "otazka", cat: "Videohry", q: "Jak se jmenuje herní série s virtuálními kapesními příšerkami, jako jsou Pikachu a Eevee?", a: "Pokémon" },
      { id: "hra-17", type: "otazka", cat: "Videohry", q: "Jak se jmenuje žlutý maskot Pokémonů, který umí elektrické útoky?", a: "Pikachu" },
      { id: "hra-18", type: "otazka", cat: "Videohry", q: "Jak se jmenuje organizace, proti které bojuje agent 47 v sérii Hitman?", a: "V jednotlivých dílech se liší; agent 47 pracuje jako nájemný zabiják pro ICA" },
      { id: "hra-19", type: "otazka", cat: "Videohry", q: "Jak se jmenuje hlavní postava série Assassin's Creed, která je asasínem v renesanční Itálii?", a: "Ezio Auditore da Firenze" },
      { id: "hra-20", type: "otazka", cat: "Videohry", q: "Jak se jmenuje město, ve kterém se odehrává první díl hry BioShock?", a: "Rapture" },
      { id: "hra-21", type: "otazka", cat: "Videohry", q: "Jak se jmenuje herní série závodů, jejíž díly se odehrávají na festivalu Horizon?", a: "Forza Horizon" },
      { id: "hra-22", type: "otazka", cat: "Videohry", q: "Jak se jmenuje hlavní postava hry Red Dead Redemption 2?", a: "Arthur Morgan" },
      { id: "hra-23", type: "otazka", cat: "Videohry", q: "Jak se jmenuje populární týmová taktická střílečka od společnosti Valve?", a: "Counter-Strike (např. Counter-Strike 2)" },
      { id: "hra-24", type: "otazka", cat: "Videohry", q: "Jak se jmenuje herní série, ve které hráč buduje civilizaci a postupuje dějinami?", a: "Civilization (Sid Meier's Civilization)" },
      { id: "hra-25", type: "otazka", cat: "Videohry", q: "Jak se jmenuje hlavní hrdinka hry Horizon Zero Dawn?", a: "Aloy" },
      { id: "hra-26", type: "otazka", cat: "Videohry", q: "Jak se jmenuje herní série, ve které se hráč ujímá role velitele Sheparda a cestuje galaxií?", a: "Mass Effect" },
      { id: "hra-27", type: "otazka", cat: "Videohry", q: "Jak se jmenuje postava z herní série Mortal Kombat, která používá ledové schopnosti?", a: "Sub-Zero" },
      // ANO / NE
      { id: "yn-0", type: "anone", cat: "Filmy", q: "Získal film Titanic jedenáct Oscarů?", a: "ANO" },
      { id: "yn-1", type: "anone", cat: "Filmy", q: "Je Voldemort hlavním protivníkem Harryho Pottera?", a: "ANO" },
      { id: "yn-2", type: "anone", cat: "Filmy", q: "Hraje Tom Cruise hlavní roli ve filmové sérii Mission: Impossible?", a: "ANO" },
      { id: "yn-3", type: "anone", cat: "Filmy", q: "Odehrává se film Hledá se Nemo převážně v Atlantickém oceánu?", a: "NE – v Tichém oceánu" },
      { id: "yn-4", type: "anone", cat: "Filmy", q: "Je Shrek člověk?", a: "NE – je to zlobr" },
      { id: "yn-5", type: "anone", cat: "Filmy", q: "Ztvárnil Leonardo DiCaprio Jacka ve filmu Titanic?", a: "ANO" },
      { id: "yn-6", type: "anone", cat: "Filmy", q: "Je Darth Vader otcem Luka Skywalkera?", a: "ANO" },
      { id: "yn-7", type: "anone", cat: "Filmy", q: "Je film Coco příběhem zasazeným do světa mexického svátku Día de Muertos?", a: "ANO" },
      { id: "yn-8", type: "anone", cat: "Seriály", q: "Pracuje Walter White na začátku seriálu Perníkový táta jako učitel chemie?", a: "ANO" },
      { id: "yn-9", type: "anone", cat: "Seriály", q: "Je Joey Tribbiani jednou z hlavních postav seriálu Přátelé?", a: "ANO" },
      { id: "yn-10", type: "anone", cat: "Seriály", q: "Odehrává se seriál Hra o trůny v současném New Yorku?", a: "NE – ve fiktivním fantasy světě" },
      { id: "yn-11", type: "anone", cat: "Seriály", q: "Je Sheldon Cooper postavou ze seriálu Teorie velkého třesku?", a: "ANO" },
      { id: "yn-12", type: "anone", cat: "Seriály", q: "Je seriál Stranger Things zasazen převážně do 80. let 20. století?", a: "ANO" },
      { id: "yn-13", type: "anone", cat: "Seriály", q: "Je Geralt z Rivie hlavní postavou seriálu Zaklínač?", a: "ANO" },
      { id: "yn-14", type: "anone", cat: "Videohry", q: "Vytvořila společnost Nintendo postavu Maria?", a: "ANO" },
      { id: "yn-15", type: "anone", cat: "Videohry", q: "Je Minecraft původně hra zaměřená na fotbal?", a: "NE – jde o sandboxovou hru" },
      { id: "yn-16", type: "anone", cat: "Videohry", q: "Je Lara Croft hlavní postavou série Tomb Raider?", a: "ANO" },
      { id: "yn-17", type: "anone", cat: "Videohry", q: "Vystupuje Pikachu ve světě Pokémonů?", a: "ANO" },
      { id: "yn-18", type: "anone", cat: "Videohry", q: "Odehrává se Kingdom Come: Deliverance ve fantasy světě s draky a magií?", a: "NE – v realisticky pojatém středověkém Čechách" },
      { id: "yn-19", type: "anone", cat: "Videohry", q: "Je Fortnite známý také herním režimem battle royale?", a: "ANO" }
    ]
  }
];
'''
path = "/mnt/data/otazky_filmy_serialy_videohry.js"
with open(path, "w", encoding="utf-8") as f:
    f.write(content)
import re, os
print("Soubor vytvořen:", path)
print("Běžné otázky:", len(re.findall(r'type: "otazka"', content)))
print("Ano/ne otázky:", len(re.findall(r'type: "anone"', content)))
print("Celkem:", len(re.findall(r'type: "(?:otazka|anone)"', content)))
