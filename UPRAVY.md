# Úpravy forku Slavkovsko

Tento soubor zapisuje větší změny oproti upstreamu https://github.com/adamklatovsky/izomapa. Každá odrážka má datum z gitu. Při mergi upstreamu tyto změny zachovej.

- 2026-12-26: Fork začal trackovat hotovou mapu: `site/`, `mesto.json` a malé soubory města potřebné k rebuildu (`assets/dmp_vysky.json`, `assets/hriste.json`, `assets/zabaged.json`, schválený model zámku v `pamatky/`). `build/`, `data/` a `data_*` zůstávají ignorované.
- 2026-12-26: Do `CLAUDE.md` přibyla sekce o forku Slavkov u Brna: co se commituje, co zůstává ignorované a že úpravy mají jít později dobře sloučit s upstreamem.
- 2026-12-26: Mapa pokrývá Slavkov u Brna, Němčany, Hodějice, Holubice, Křenovice, Nížkovice, Hrušky a Vážany nad Litavou (17 čtverců). Potoky jsou zapnuté.
- 2026-12-26: Texty mapy jsou „Slavkov u Brna a okolí“ a „Izometrické Slavkovsko“. Veřejná adresa je https://austerlitz-izomapa.pyrek.cz.
- 2026-12-26: Přibyla veřejná konfigurace Cloudflare Workeru v `wrangler.jsonc` (bez hesel) a zapnutá hlášení nepřesností i anonymní statistika návštěv.
- 2026-12-26: Observability mělo vypnuté ukládání Workers Logs a zapnuté invocation logs.
- 2026-12-26: Workers Logs se znovu zapnuly, invocation logs zůstaly zapnuté.
- 2026-12-26: Zapnuli se chodci a skutečná letadla nad mapou.
- 2026-12-26: Založen tento soubor `UPRAVY.md` a do `CLAUDE.md` přibyla povinnost ho při větších změnách doplňovat a při mergi upstreamu ho číst.
- 2026-12-26: Mapa odkazuje na sousední izomapy Rousínov (https://rousinov.skoula.cz/) a Brno (https://brno2000.cz/).
- 2026-12-26: Zapnulo se počasí a vítr z Open-Meteo, živé sypače ŘSD, autobusy IDS JMK z oficiálního GTFS KORDIS a hustota aut ze sčítání ŘSD 2025 pro Jihomoravský kraj. Vlaky zůstaly vypnuté: GTFS nemá tvary tras.
- 2026-12-26: Zapnuly se doplňky Rallye, Najdeš to?, ptáci, rybáři, pole a sport. Volavky mají rákosí z ortofota. Železniční přejezdy jsou z OpenStreetMap.
- 2026-12-26: Barvy střech jsou z ortofota ČÚZK a tvary střech z DMP OK a DMR 5G. Dlaždice se kvůli tomu překreslily. Vánoční strom, stáda a zapsané příběhy míst zatím v mapě nejsou.
- 2026-12-26: Na začátek `README.md` přibyla sekce „Izometrické Slavkovsko“ se zdroji tohoto forku. Původní text izomapy zůstal pod ní. `CLAUDE.md` říká, že tato sekce má při mergi zůstat nahoře. Popis mapy už netvrdí, že mapa nemá živý provoz: jezdí autobusy IDS JMK.
- 2026-12-26: Do mapy přibyly příběhy míst v `mista.json` a vánoční strom na Palackého náměstí před Společenským domem (`assets/vanoce.json`). Městské opevnění není zapsané, protože bod z Wikipedie na ortofotu neukazuje zachovaný úsek hradby.
- 2026-12-26: Vánoční strom je na bodu, který zadal Filip: 49.153912, 16.876198. Na třech pastvinách, které označil, jsou ilustrační stáda po šesti koních (`assets/upresneni.json`): 49.145946, 16.911885; 49.170063, 16.923980; 49.168802, 16.925809. Počet koní Filip neznal, proto je počet jen ilustrační.
- 2026-12-26: Na bodu 49.14770276457663, 16.88222198476273 je kluziště 30 × 15 m a na bodu 49.15419621949664, 16.876525711419056 šest vánočních stánků na Palackého náměstí (`assets/vanoce.json`).
- 2026-12-26: Stáda koní na stejných třech pastvinách jsou větší: 18 koní v okruhu 55 m, 14 koní v okruhu 42 m a 18 koní v okruhu 24 m. Třetí okruh zůstal menší, protože bod je asi 25 m od okraje pastviny.
- 2026-12-26: Fotbalové hřiště u bodu 49.15720766695866, 16.873892918185508 má v doplňku sport dresy SK Slavkov u Brna (modrá a bílá, poloměr 70 m).
- 2026-12-26: Doplněk Najdeš to? je v místní stavbě vypnutý a z náhledu odstraněný.
- 2026-12-26: Přibyla vrstva Obchody a služby: 107 komerčních míst ve Slavkově jako ikony kategorií, hledání podle názvu a společná karta domu s více provozovnami. Příběhy v `mista.json` zůstaly. Šest míst dál než 10 m od budovy v mapě není.
- 2026-12-26: U domu s příběhem stojí ikona provozovny nad názvem místa a klik na ikonu otevře příběh i provozovnu. Nápis provozovny po najetí myší má stejnou velikost, styl a výšku jako název místa.
- 2026-12-26: Klik na budovu, na název místa i na ikonu otevře stejnou kartu se všemi dostupnými údaji. Provozovny jsou v kartě vždy s ikonou, názvem a typem. Ikony na mapě jsou o 15 % větší.
- 2026-12-26: Nová karta už nepřenáší seznam provozoven z předchozího domu.
- 2026-12-26: U provozovny na kartě je kategorie, adresa budovy jen jednou dole.
- 2026-12-26: Na začátek `README.md` přibyla adresa projektu https://austerlitz-izomapa.pyrek.cz/. V „O projektu“ i na obrazovce „O mapě“ (`web/app.html`) je sekce „Izometrické Slavkovsko“ jako jeden odstavec: odkaz na web kurátora je na jménu Filip Pýrek, kontaktní věta je v první osobě s e-mailem izomapa@pyrek.cz, open-source odkaz i věta o zdrojích mapy mají odkaz na slově GitHubu. Samotná URL v textu nejsou. První odstavec „O projektu“ odkazuje na katalog map. V „O projektu“ je sekce nad „Co je izometrie?“. Na obrazovce „O mapě“ je pod sekcí Ovládání.
- 2026-12-26: Náhled při sdílení používá schválený obrázek `site/og.png` (1200×630). V `web/app.html` a sestavené stránce jsou title, description, canonical, Open Graph a Twitter tagy s texty „Izometrické Slavkovsko“ a „izometrická mapa Slavkova u Brna a okolí“.
- 2026-12-27: Karta domu s obchodem nebo službou v lokálním náhledu znovu nabízí Přemodelovat a Do památek, stejně jako karta běžné budovy.
