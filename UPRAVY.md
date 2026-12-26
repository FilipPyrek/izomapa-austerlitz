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
