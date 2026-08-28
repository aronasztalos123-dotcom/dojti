# Style lock — DOJ-TI Épületgépészet Kft.

Az alap a `../_TEMPLATE/.tastemaker/style-lock.md`. Ez a fájl csak azt rögzíti,
ami ezen a buildben eltér, és miért. Ami nincs itt, az változatlan.

---

## Koncepció: „Gerincvezeték"

A sablon koncepciója („Munkaterület") arra épül, hogy a szakmát a kész munka
fotója adja el. Ennek az ügyfélnek tizenhét év alatt egyetlen publikált saját
fotója sincs, a régi oldalán is vásárolt stock volt. A koncepció tétele
érvényben marad — a bizonyíték az első képernyőben van, és kifut a jobb szélen
—, csak a bizonyíték médiuma más:

- **Referenciasor fotósor helyett.** Megnevezett épületek: Liszt Ferenc
  Repülőtér, Lidl, Bonduelle, OBI, R&R Software, Feketeszakáll Kalandpark. Ez
  a saját oldaluk harmadik aloldalának alján áll ma, felsorolásban. Egy
  nyíregyházi vízszerelő piacon ez az egyetlen dolog, amit nem lehet lemásolni.
- **Rajz fotó helyett.** Izometrikus felszállóvezeték-vázlat SVG-ben. Nyíltan
  rajz, tehát semmit nem állít arról, hogy ez az ő munkájuk lenne. A
  csomópontokon lassan araszoló szaggatott vonal az áramlás — ez az oldal
  egyetlen ambient animációja, és `prefers-reduced-motion` alatt megáll.

Fotók érkezésekor a Hero egy import cseréjével visszakapja a `ContactSheet`-et;
a `data/galeria.ts` öt `kiemelt: true` eleme már ki van jelölve hozzá.

---

## Paletta

A logóból mintázva (kék vízcsepp + narancs gázláng a betűkben).

| Token | Érték | Szerep |
|---|---|---|
| `--color-ink` | `#0d1215` | keret, hidegre hangolva |
| `--color-ink-raised` | `#161d21` | emelt sötét felület |
| `--color-paper` | `#ffffff` | világos sáv |
| `--color-surface` | `#edf2f5` | hideg papír |
| `--color-line` | `#dbe3e8` | vonal világos sávon |
| `--color-text` | `#131a1e` | szöveg |
| `--color-slate` | `#4e5a62` | másodlagos szöveg |
| `--color-mist` | `#9ba8b0` | szöveg sötét sávon |
| `--color-flare` | `#22b8f0` | kitöltés **ink** felirattal |
| `--color-flare-bright` | `#5acbf7` | hover |
| `--color-flare-deep` | `#0d5a85` | kitöltés **fehér** felirattal, ÉS az akcentus mint szöveg világos sávon |
| `--color-signal` | `#fb9619` | **kizárólag** a 0–24 ügyeleti jelölés |
| `--color-steel` | `#8aa5b4` | halk másodlagos sötét sávon |
| `--color-steel-ink` | `#4c6675` | halk másodlagos világos sávon |

### Kontraszt-mátrix (WCAG AA, ≥4.5:1 kell)

| | ink | ink-raised | paper | surface |
|---|---|---|---|---|
| text | – | – | **17.59** | **15.59** |
| slate | – | – | **7.09** | **6.28** |
| mist | **7.74** | **7.00** | 2.44 | 2.16 |
| flare | **8.24** | **7.45** | 2.29 | 2.03 |
| flare-bright | **10.16** | **9.19** | 1.86 | 1.64 |
| flare-deep | 2.53 | 2.29 | **7.45** | **6.61** |
| steel | **7.29** | **6.59** | 2.59 | 2.29 |
| steel-ink | 3.11 | 2.81 | **6.06** | **5.37** |
| signal | **8.50** | **7.69** | 2.22 | 1.96 |
| paper | **18.84** | **17.05** | – | – |
| ink | – | – | **18.84** | **16.71** |

Gomb-párosítások: `flare` + ink felirat **8.24** · `flare-bright` + ink **10.16**
· `flare-deep` + fehér **7.45** · `ink` + paper **18.84** · `signal` + ink **8.50**.

**A két tiltott párosítás:**
- `flare` **soha nem szöveg** világos sávon (2.29:1). Világoson `flare-deep`.
  Ez kiterjed a kis kitöltésekre is — az `Eyebrow` pöttye és sorszáma
  tone-tudatos, mert egy 10px-es folt ugyanúgy olvasandó, mint a szöveg.
- `steel-ink` **soha nem sötét sávon** (3.11:1).

---

## A sárga szabálya

`--color-signal` **egyetlen** helyen jelenik meg: a hero ügyeleti sávján és a
`/dugulaselharitas` fejlécének ügyeleti sorában. Sehol máshol — a navigációban,
a gombokon, az ikonokon, a logón sem. A logóban is van láng, de a navigációs
jel kékben van rajzolva, hogy a sárga ne kopjon el.

Ha valaha `signal`-t adsz egy új elemhez, előbb kérdezd meg: ez a 0–24
ügyeletről szól? Ha nem, kék.

---

## Fókuszgyűrű

Kétszínű, mert a sablon egyszínű gyűrűje egy világos akcentusnál eltűnik a
világos sávokon:

```
outline: 2px solid var(--color-flare-deep);
box-shadow: 0 0 0 5px rgba(34, 184, 240, 0.42);
```

A kontúr viszi a világos sávokat, a halo a sötéteket.

---

## Ami változatlan

Típus (Bricolage Grotesque 300/800 · Public Sans · IBM Plex Mono, mind
`latin-ext`-tel), a súlyugrás mint típusszignatúra, a 2px-es rádiusz, a pill
csak gombokra, a mozgás (négy hero-ütem, 22px reveal, egyetlen scroll-kötött
elem a folyamat vonala), a sávritmus és a makrostruktúra.
