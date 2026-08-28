# DOJ-TI Épületgépészet Kft. — build jegyzet

Next.js 16 demo a `_TEMPLATE` „Munkaterület" starterre építve.
Élesítés előtt a `../_TEMPLATE/docs/06-launch-checklist.md` végigmegy.

---

## Honnan jött minden adat

Az élő **dojtikft.hu 403-mal tiltja az automata lekérést** (Apache, bot-szűrés),
így a tartalom a **Wayback Machine 2021-12 / 2022-01 mentéseiből** jött vissza:

| Adat | Forrás |
|---|---|
| E-mail `dojti.kft@gmail.com` | archivált `index.php?id=5` `mailto:` |
| Facebook-oldal | archivált `<a href>` minden aloldalon |
| Referencialista (repülőtér, Lidl, Bonduelle, OBI, R&R, Feketeszakáll) | archivált `index.php?id=3` |
| Szolgáltatásszövegek, „falbontás nélkül", géppark, garancia | archivált `index.php?id=1` és `id=4` |
| Logó (kék vízcsepp + narancs láng) | archivált `3.png` |
| Régi arculati kék `#1a89b7` | archivált inline CSS |
| Cégnév, ügyvezető, székhely, TEÁOR 4322, adószám | nemzeticegtar.hu |
| Telefon, alapítás, 0–24, 5,0 / 7 vélemény | a brief |
| Minden kalkulátor- és táblázatár | joszaki.hu 2026-os árkalauz, forrásonként hivatkozva |

**Egyetlen adat sincs kitalálva.** Ami nem volt visszavezethető, az `undefined`
maradt vagy `TODO(ügyfél)` jelölést kapott.

---

## Amit meg kell kérdezni tőlük (a bevezető híváson)

1. **Fotók.** Ez a legfontosabb. Jelenleg **nulla** saját munkafotó van — a régi
   oldalon is vásárolt stockképek voltak (szerszámok fadeszkán), azokat nem
   használtuk fel. A `data/galeria.ts` nyolc `cimke` mezője és a
   `data/szolgaltatasok.ts` hat `kepAlt` mezője **maga a fotólista**: ezt a
   tizennégy képet kell elkérni. Telefonnal készült képek is tökéletesen jók.
2. **Cégjegyzékszám.** `15-09-073366`-ot a nemzeticegtar azonosítójából
   olvastuk ki. Cégkivonaton megerősítendő.
3. **Tényleg 0–24?** A Google szerint igen, és az egész oldal pozicionálása
   erre épül. Ha valójában nem éjjel-nappal hívható, a hero sürgősségi sávját,
   a `bizalom` tömböt és a GYIK két válaszát is át kell írni.
4. **Saját árlista.** A kalkulátor és a két ártáblázat most piaci átlagárakkal
   számol, és ez ki is van írva. A saját tételes díjaikkal ez sokkal erősebb —
   cserélni egy fájlban lehet (`data/kalkulator.ts`, `data/aloldalak.ts`).
5. **Referenciák részletei.** Melyik helyszínen mi volt a munka, melyik évben,
   és melyik nevet szabad kiírni. `data/referenciak.ts` → `munka` mező.
6. **Gázszerelői jogosultsági / nyilvántartási szám.** Amíg nincs meg, a
   gázszerelés szövegében egyetlen jogosultsági állítás sem szerepel.
7. **Google-vélemények.** Kiírhatók-e szó szerint, és aktuális-e az 5,0 / 7.
8. **Székhely.** A cégtár egy helyen `4405 Nyíregyháza, Kulcsár utca 10/F`-et is
   mutat, a saját oldaluk és a fő cégtári adat `4400 Kulcsár utca 10.`. A
   `4400`-as változatot használjuk; megerősítendő.
9. **Adatvédelem:** őrzési idő és az adatfeldolgozók (e-mail, tárhely).
10. **Facebook URL** megerősítése (`/epuletgepeszetnyiregyhaza/`).

---

## Amit ez az oldal tud, és a mostani nem

**A referencialistát kiírja a nyitóképernyőn.** A Liszt Ferenc Repülőtér, a
Lidl, a Bonduelle és az OBI ott van a jelenlegi oldalukon is — a harmadik
aloldal alján, egy felsorolásban, amíg senki nem görget odáig. Ez az egyetlen
dolog, amivel egy nyíregyházi vízszerelő piacon nem lehet versenyezni, és
jelenleg gyakorlatilag el van rejtve. Ez az a mondat, amivel a link kimegy.

---

## Build-döntések

- **Koncepció: „Gerincvezeték".** A sablon fotós heroja helyett saját rajzú
  izometrikus felszállóvezeték-vázlat (`components/ui/RiserSchema.tsx`), a
  fotós kontaktlap helyett megnevezett referenciák
  (`components/ReferenciaSor.tsx`). Mindkettő azért, mert fotó nincs, és stock
  nem kerül az oldalra. Fotók érkezésekor a Hero egy import cseréjével
  visszakapja a `ContactSheet`-et.
- **Palettája a saját logójuk.** Vízcsepp-kék a `flare` (`#22b8f0`), mély kék a
  `flare-deep` (`#0d5a85`). Az `ink` és a `surface` hidegre hangolva, mert a
  brief kék-fehéret kért, és meleg keret alatt a hideg akcentus hex-cserének
  látszik.
- **A logó lángsárgája (`--color-signal`, `#fb9619`) pontosan egy helyen
  jelenik meg: a 0–24 ügyeleti sávon.** Sehol máshol. Nem második akcentus,
  hanem az egyetlen szín, ami mást mond, mint a kék.
- **Két SEO-aloldal:** `/dugulaselharitas` és `/klimaszereles`, mindkettő saját
  ártáblázattal és `FAQPage` strukturált adattal. Indoklás a
  `data/aloldalak.ts` fejlécében.
- **A kalkulátor darab-alapú, nem m²-es.** A sablon m² modellje ehhez a
  szakmához használhatatlan; a `Blokk` most saját `egyseg`-et deklarál.
- **`aggregateRating` szándékosan nincs a JSON-LD-ben.** Az 5,0 / 7 a Google
  saját profilján áll; a saját oldalunkról visszaküldeni megtévesztő lenne.
  Idézzük, nem állítjuk.

---

## Sablonhibák, amiket itt javítottunk

Érdemes visszaportolni a `_TEMPLATE/starter`-be:

1. Négy beégetett `rgba(242,92,5,…)` narancs literál (Hero, CtaClose, PageHero,
   PillButton) → `--glow-*` tokenek.
2. Nincs `accent-color` → minden bepipált checkbox rendszerkék volt.
3. `CountUp` `useInView` margója `-15%` → telefonon a hero számláló örökre
   0-n maradt. Fix `-40px`.
4. `Navbar` `backdrop-blur-xl` nyitott menü mellett → a `fixed` fiók
   80px-re esett össze telefonon. Nyitva `bg-ink`, blur nélkül.
5. `Eyebrow` `mark` és `index` variánsa világos sávon is `flare`-t használt
   (2,29:1) → tone-tudatos.
6. A hero saját szótördelője nem ismerte a `|` kemény sortörést, és
   `whitespace-pre`-vel hosszú magyar összetett szó nem tört 320px-en.
7. `Kalkulator` három helyen beégetett „m²"-t → `egysegCimke[b.egyseg]`.
   A mennyiség 0-ról indult, így „0 Ft"-tal nyitott.
8. `GalleryPreview.slice(0, 6)` egy árva csempét hagy a 4 oszlopos rácsban
   (5 a helyes), és a sötét feliratfátyol a világos üres helyet szürkére
   mosta és megduplázta a feliratot.
9. `Figure` üres állapota lapos szürke doboz volt; itt sraffozott,
   sarokcímkés helyfoglalás, és a `GalleryGrid` is ezt használja a saját,
   gyengébb helyőrzője helyett. `w-full` nélkül `h-full` mellett kilógott.
10. Érintőfelületek 44px alatt: kalkulátor „Kell" kapcsoló, tételek,
    beviteli mezők, galéria szűrőfülek, kapcsolat tel/mailto linkek.
11. A fókuszgyűrű egyetlen színnel készült; világos sávon a világos akcentus
    láthatatlan. Kétszínű: `flare-deep` kontúr + `flare` halo.

---

## Ellenőrzött, nem csak leírt

Böngészőben végigfuttatva (Playwright, Chromium):

- `npm run build` tiszta — 14 útvonal, nincs típushiba
- Minden útvonal 200
- Nulla vízszintes túlcsordulás **320 / 375 / 768 / 1280 / 1920** px-en,
  mind a kilenc oldalon
- Nulla konzolhiba egyik oldalon sem
- A mobil menüfiók 700px magas 375px-en (nem 65)
- A hero számláló 17-et mutat mobilon is
- Kalkulátor: 1 db → 22 500 Ft, 2 db → 45 000 Ft
- JSON-LD parse-olható: `Plumber` a fő oldalakon, `FAQPage` a két SEO-aloldalon
- `ő` és `ű` a Bricolage / Public Sans latin-ext vágatában
- Minden `<a>` és `<button>` ≥44px magas 375px-en
