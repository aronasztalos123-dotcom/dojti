/*
  ════════════════════════════════════════════════════════════════════════════
  SZÖVEGEK — minden címsor, felvezető és gombfelirat az oldalon.
  ════════════════════════════════════════════════════════════════════════════

  KÉT JELÖLÉS működik minden `cim` mezőben (a <Display>-en mennek át):
    *kiemelés*   a szövegrész 300-ról 800-ra ugrik a soron belül
    |            kemény sortörés

  Megszólítás végig magázó, Ön/Önök. Ez a szakma és ez a korosztály.
*/

export const szovegek = {
  /* ── Kezdőlap ──────────────────────────────────────────────────────── */
  hero: {
    /* 6 szó. Megnevezi a szakmát és a helyet, nem kategóriát. */
    cim: "Nyíregyháza *gépészete*, éjjel is",
    lede: "Víz, gáz, fűtés, klíma és falbontás nélküli duguláselhárítás Nyíregyházán és Szabolcs-Szatmár-Bereg vármegyében. 2008 óta, garanciával.",
    /* Nincs saját fotójuk. A hero hátterét a RiserSchema rajza adja. */
    foto: undefined as string | undefined,
    ctaElsodleges: "Árat számolok",
    tapasztalatCimke: "éve nyíregyházi gépészet",
    teruletCimke: "Munkaterületünk",
    /* A sürgősségi sáv. Az egyetlen hely, ahol a jelzősárga megjelenik. */
    ugyeletCimke: "0–24 ügyelet",
    ugyeletSzoveg: "Dugulás vagy csőtörés? Hívjon most.",
  },

  /* ── Referenciasor a heróban ───────────────────────────────────────── */
  referencia: {
    eyebrow: "Ahol eddig dolgoztunk",
    zaras: "Ugyanaz a csapat, ugyanaz a mérce.",
  },

  /* ── Probléma → válasz ─────────────────────────────────────────────── */
  kockazat: {
    eyebrow: "Amit a hívás előtt érdemes tudni",
    cim: "A dugulás nem *nyolctól négyig* van",
  },

  /* ── Szolgáltatások ────────────────────────────────────────────────── */
  szolgaltatasok: {
    eyebrow: "Amit vállalunk",
    cim: "Egy épület *minden vezetéke*,|egy csapattól",
    linkCimke: "Árat számolok",
  },

  /* ── Folyamat ──────────────────────────────────────────────────────── */
  folyamat: {
    eyebrow: "Hogyan dolgozunk",
    cim: "A hívástól *a lezárt munkáig*",
  },

  /* ── Galéria ───────────────────────────────────────────────────────── */
  galeria: {
    eyebrow: "Referenciák",
    cim: "Amit a fal *mögött* hagyunk",
    linkCimke: "Összes referencia",
  },

  /* ── GYIK ──────────────────────────────────────────────────────────── */
  gyik: {
    eyebrow: "Gyakori kérdések",
    cim: "Amit a legtöbben *megkérdeznek*",
  },

  /* ── Záró CTA ──────────────────────────────────────────────────────── */
  zaras: {
    cim: "Ha most folyik,|akkor most *hívjon*",
    lede: "Az ügyelet a nap huszonnégy órájában elérhető. Nem sürgős munkára küldjön üzenetet: felmérés díjmentes, az árajánlatot két munkanapon belül visszaküldjük.",
    ctaElsodleges: "Hívom a +36 30 998 4180 számot",
    ctaEmail: "Inkább írok egy üzenetet",
  },

  /* ── Aloldalak fejlécei ────────────────────────────────────────────── */
  oldalak: {
    szolgaltatasok: {
      eyebrow: "Szolgáltatások",
      cim: "Víz, gáz, fűtés, klíma,|*egy kézben*",
      lede: "Hatféle munka, amit Nyíregyházán és a vármegyében vállalunk, mindegyik mellett azzal, hogy pontosan mit takar.",
    },
    galeria: {
      eyebrow: "Referenciák",
      cim: "Épületek, amiknek a *gépészetét* ránk bízták",
      lede: "A repülőtértől a nyíregyházi fürdőszobáig. A fotógaléria most készül, a listát addig is vállaljuk.",
    },
    arkalkulator: {
      eyebrow: "Árkalkulátor",
      cim: "Mennyibe kerül *a munka*?",
      lede: "Tájékoztató becslés piaci átlagárakból. A pontos ár a díjmentes helyszíni felmérés után derül ki.",
    },
    kapcsolat: {
      eyebrow: "Kapcsolat",
      cim: "Hívjon, vagy *írjon*, mindkettő működik",
      lede: "Sürgős esetben a telefon a gyorsabb. Az űrlapra két munkanapon belül válaszolunk.",
    },
    dugulas: {
      eyebrow: "Duguláselhárítás Nyíregyháza",
      cim: "Dugulás *falbontás nélkül*, az év minden napján",
      lede: "Saját géppark, korszerű technológia, garancia. Nyíregyháza és Szabolcs-Szatmár-Bereg vármegye, 0–24.",
    },
    klima: {
      eyebrow: "Klímaszerelés Nyíregyháza",
      cim: "Klímatelepítés *és karbantartás* Nyíregyházán",
      lede: "Telepítés, áttelepítés, éves karbantartás és javítás lakásban, irodában és üzletben.",
    },
  },

  /* ── Lábléc ────────────────────────────────────────────────────────── */
  footer: {
    oldalakCim: "Oldalak",
    teruletCim: "Munkaterület",
    kredit: "Készítette az AronDigital",
  },
} as const;
