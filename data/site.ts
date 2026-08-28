/*
  ════════════════════════════════════════════════════════════════════════════
  VÁLTOZÓ — 2/5.  Domain, SEO, navigáció.
  ════════════════════════════════════════════════════════════════════════════
*/

export const site = {
  domain: "https://dojtikft.hu",
  nev: "DOJ-TI Épületgépészet",
  /* A két legerősebb keresés a címben: duguláselhárítás + a város. */
  cim: "Duguláselhárítás és épületgépészet Nyíregyházán | DOJ-TI Kft.",
  leiras:
    "Víz-, gáz-, fűtés- és klímaszerelés, valamint falbontás nélküli duguláselhárítás Nyíregyházán és Szabolcs-Szatmár-Bereg vármegyében, 2008 óta. Éjjel-nappal hívható ügyelet: +36 30 998 4180.",
  kulcsszavak: [
    "duguláselhárítás Nyíregyháza",
    "falbontás nélküli duguláselhárítás",
    "vízszerelő Nyíregyháza",
    "gázszerelő Nyíregyháza",
    "fűtésszerelés Nyíregyháza",
    "klímaszerelés Nyíregyháza",
    "épületgépészet Nyíregyháza",
    "csőtörés javítás Nyíregyháza",
  ],
  /* A cég fő TEÁOR-ja 4322 (víz-, gáz-, fűtés-, légkondicionáló-szerelés),
     amire a schema.org Plumber a legszűkebb pontos típus. */
  schemaType: "Plumber",
} as const;

/* Öt tétel. A két SEO-aloldal (dugulás, klíma) a Szolgáltatásokból nyílik. */
export const menu = [
  { cimke: "Szolgáltatások", href: "/szolgaltatasok" },
  { cimke: "Duguláselhárítás", href: "/dugulaselharitas" },
  { cimke: "Referenciák", href: "/galeria" },
  { cimke: "Árkalkulátor", href: "/arkalkulator" },
  { cimke: "Kapcsolat", href: "/kapcsolat" },
] as const;
