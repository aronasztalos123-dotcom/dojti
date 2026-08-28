/*
  ════════════════════════════════════════════════════════════════════════════
  VÁLTOZÓ — 5/5.  Árkalkulátor.
  ════════════════════════════════════════════════════════════════════════════

  MODELL — nem m², hanem darab.
  Az épületgépészet nem felületre megy: egy eldugult lefolyó, egy cserélendő
  radiátor, egy klíma beltéri egység. A blokkok szorzója ezért darabszám, és
  minden blokk maga mondja meg az egységét (`egyseg`). A sablon m²-alapú
  modellje ehhez a szakmához használhatatlan lett volna.

  ÁRAK — egyetlen szám sem az ügyfél saját ára.
  A DOJ-TI nem publikál árlistát, ezért itt piaci átlagárak állnak, a JóSzaki
  2026-os árkalauzából, jellemzően a „típikus" oszlopból. Ez tájékoztató
  becslés, és az összegzőben ki is van írva. Amint az ügyfél megadja a saját
  tételes díjait, ezek egy az egyben cserélhetők.

  Források (lekérve: 2026-08-28):
    - https://joszaki.hu/arak/dugulaselharitas
    - https://joszaki.hu/arak/vizszereles
    - https://joszaki.hu/arak/radiator-csereje
    - https://joszaki.hu/arak/klima-telepites

  A JóSzaki árai bruttó, lakossági árak. A készülék és a szaniter ára nem
  szerepel benne — azt a látogató írja be (`ar: "sajat"`), mert az kizárólag a
  választott terméktől függ, és megtippelni annyi lenne, mint kitalálni.

  TODO(ügyfél): saját tételes díjszabás bekérése, és hogy a kiszállási díj
  beleszámít-e a munkadíjba.
*/

export type Egyseg = "m2" | "fm" | "db" | "ora" | "alkalom";

export const egysegCimke: Record<Egyseg, string> = {
  m2: "m²",
  fm: "fm",
  db: "db",
  ora: "óra",
  alkalom: "alkalom",
};

export interface Tetel {
  id: string;
  cimke: string;
  sugo?: string;
  /** Ft egységenként, vagy "sajat", ha a látogató adja meg a termék árát. */
  ar: number | "sajat";
  kapcsolhato?: boolean;
  alapbolBe?: boolean;
}

export interface Kiegeszito {
  id: string;
  cimke: string;
  egyseg: Egyseg;
  ar: number;
  sugo?: string;
}

export interface Blokk {
  kulcs: string;
  sorszam: string;
  cim: string;
  osszefoglalo: string;
  /** Amivel a tételek szorzódnak, pl. „Eldugult lefolyók". */
  teruletCimke: string;
  /** A szorzó egysége. A tételek árai is ebben értendők. */
  egyseg: Egyseg;
  teruletSugo?: string;
  alapbolBe?: boolean;
  tetelek: Tetel[];
  kiegeszitok: Kiegeszito[];
}

export const kalkulatorBevezeto = {
  cim: "Állítsa össze a munkát",
  leiras:
    "Kapcsolja be, amire szüksége van, és adja meg a darabszámot. A becslés piaci átlagárakból számol, bruttó értékben, a pontos árat a helyszínen mondjuk meg.",
} as const;

export const blokkok: Blokk[] = [
  {
    kulcs: "dugulas",
    sorszam: "01",
    cim: "Duguláselhárítás",
    osszefoglalo: "Gépi tisztítás falbontás nélkül, lefolyónként.",
    teruletCimke: "Eldugult pontok",
    egyseg: "db",
    teruletSugo:
      "Hány helyen áll a víz? Egy mosogató és egy WC két külön pont, akkor is, ha ugyanabban a lakásban van.",
    alapbolBe: true,
    tetelek: [
      {
        id: "d-alap",
        cimke: "Gépi duguláselhárítás",
        sugo: "Mosogató, kád, mosdó, mosógép vagy padlóösszefolyó.",
        ar: 22500, // JóSzaki: kád/zuhany és mosogató lefolyó, típikus
      },
      {
        id: "d-wc",
        cimke: "WC-dugulás felára",
        sugo: "Ha az eldugult pont WC. A csésze lejövetele nélkül.",
        ar: 3500, // 26 000 (WC típikus) − 22 500 alaptétel
        kapcsolhato: true,
        alapbolBe: false,
      },
      {
        id: "d-gerinc",
        cimke: "Gerinc- vagy fővezeték-szakasz",
        sugo: "Ha nem az egyes lefolyó, hanem a közös vezeték dugult el.",
        ar: 30000, // JóSzaki: gerinc/fővezeték 5 fm-ig, típikus
        kapcsolhato: true,
        alapbolBe: false,
      },
    ],
    kiegeszitok: [
      {
        id: "d-kamera",
        cimke: "Kamerás csővizsgálat",
        egyseg: "alkalom",
        ar: 35000,
        sugo: "Visszatérő dugulásnál. Megmutatja, mi okozza, enélkül csak tippelni lehet.",
      },
      {
        id: "d-szivattyu",
        cimke: "Vízszivattyúzás (2 óra)",
        egyseg: "alkalom",
        ar: 27500,
        sugo: "Ha a víz már kifolyt és el kell szivattyúzni.",
      },
      {
        id: "d-kiszallas",
        cimke: "Kiszállási díj",
        egyseg: "alkalom",
        ar: 9500,
        sugo: "Nyíregyházán belül. Távolabb a megtett kilométer szerint.",
      },
    ],
  },
  {
    kulcs: "viz",
    sorszam: "02",
    cim: "Vízszerelés, szaniter",
    osszefoglalo: "Csaptelep, WC, mosdó, kád és zuhanykabin cseréje.",
    teruletCimke: "Cserélendő berendezések",
    egyseg: "db",
    teruletSugo: "Csaptelep, WC-csésze, mosdó, kád, zuhanykabin, darabra.",
    alapbolBe: false,
    tetelek: [
      {
        id: "v-alap",
        cimke: "Szaniter- vagy csaptelepcsere munkadíja",
        sugo: "Régi leszerelése, új beépítése, tömítés, próba.",
        ar: 15000, // JóSzaki: csaptelep cseréje, típikus
      },
      {
        id: "v-flex",
        cimke: "Sarokszelep és flexibilis bekötés cseréje",
        sugo: "Régi bekötésnél szinte mindig kell.",
        ar: 6000, // 19 500–27 500 flexeléssel, a 15 000-hez képest
        kapcsolhato: true,
        alapbolBe: true,
      },
      {
        id: "v-termek",
        cimke: "A berendezés ára",
        sugo: "Ezt Ön írja be: a választott csaptelep vagy szaniter darabára. A terméket nem árazzuk meg Ön helyett.",
        ar: "sajat",
        kapcsolhato: true,
        alapbolBe: false,
      },
    ],
    kiegeszitok: [
      {
        id: "v-csotores",
        cimke: "Csőtörés javítása falon belül",
        egyseg: "alkalom",
        ar: 75000,
        sugo: "Szakasz lokalizálása, bontás, javítás, helyreállítás nélkül.",
      },
      {
        id: "v-bojler",
        cimke: "Bojlercsere (max. 150 l)",
        egyseg: "db",
        ar: 30000,
        sugo: "Munkadíj. A készülék ára nincs benne.",
      },
      {
        id: "v-kiallas",
        cimke: "Új vízhálózati kiállás kiépítése",
        egyseg: "db",
        ar: 40000,
        sugo: "Új vizesblokknál, kiállásonként.",
      },
      {
        id: "v-kiszallas",
        cimke: "Kiszállási díj",
        egyseg: "alkalom",
        ar: 9000,
        sugo: "Nyíregyházán belül.",
      },
    ],
  },
  {
    kulcs: "futes",
    sorszam: "03",
    cim: "Fűtésszerelés",
    osszefoglalo: "Radiátorcsere, áthelyezés, szelepcsere.",
    teruletCimke: "Érintett radiátorok",
    egyseg: "db",
    teruletSugo: "Hány radiátort cserélne vagy helyezne át?",
    alapbolBe: false,
    tetelek: [
      {
        id: "f-alap",
        cimke: "Radiátorcsere, mérethelyes",
        sugo: "Azonos méretű és típusú radiátorra, a meglévő bekötésre.",
        ar: 22000, // JóSzaki: radiátor csere mérethelyes, típikus
      },
      {
        id: "f-elteroe",
        cimke: "Eltérő méret vagy típus felára",
        sugo: "Ha a bekötést is át kell alakítani.",
        ar: 16500, // 38 500 (eltérő típikus) − 22 000
        kapcsolhato: true,
        alapbolBe: false,
      },
      {
        id: "f-szelep",
        cimke: "Termosztatikus szelep cseréje",
        ar: 13750, // JóSzaki: termo radiátorszelep csere, típikus
        kapcsolhato: true,
        alapbolBe: true,
      },
      {
        id: "f-termek",
        cimke: "A radiátor ára",
        sugo: "Ezt Ön írja be: a választott radiátor darabára.",
        ar: "sajat",
        kapcsolhato: true,
        alapbolBe: false,
      },
    ],
    kiegeszitok: [
      {
        id: "f-leenged",
        cimke: "Rendszer leengedése és visszatöltése",
        egyseg: "alkalom",
        ar: 43000,
        sugo: "Társasházban jellemzően szükséges. Egy alkalom, nem radiátoronként.",
      },
      {
        id: "f-kiszallas",
        cimke: "Kiszállási díj",
        egyseg: "alkalom",
        ar: 7500,
        sugo: "Nyíregyházán belül.",
      },
    ],
  },
  {
    kulcs: "klima",
    sorszam: "04",
    cim: "Klímaszerelés",
    osszefoglalo: "Split klíma telepítése, beltéri egységenként.",
    teruletCimke: "Beltéri egységek",
    egyseg: "db",
    teruletSugo: "Hány helyiségbe kerülne klíma?",
    alapbolBe: false,
    tetelek: [
      {
        id: "k-munka",
        cimke: "Alapszerelés munkadíja",
        sugo: "2–3 m csövezésig, beüzemeléssel.",
        ar: 59000, // JóSzaki: alapszerelés munkadíj, típikus
      },
      {
        id: "k-anyag",
        cimke: "Alapszerelés anyagdíja",
        sugo: "Cső, szigetelés, konzol, kondenzvíz-elvezetés.",
        ar: 29000, // JóSzaki: alapszerelés anyagdíj, típikus
        kapcsolhato: true,
        alapbolBe: true,
      },
      {
        id: "k-keszulek",
        cimke: "A klímakészülék ára",
        sugo: "Ezt Ön írja be. Egy 3,5 kW-os inverteres split jellemzően 200 000–400 000 Ft.",
        ar: "sajat",
        kapcsolhato: true,
        alapbolBe: false,
      },
    ],
    kiegeszitok: [
      {
        id: "k-cso",
        cimke: "Csőhossz 3 méter felett",
        egyseg: "fm",
        ar: 11250,
        sugo: "Csak a 3 métert meghaladó szakaszra.",
      },
      {
        id: "k-fodem",
        cimke: "Vasalt beton vagy födém átfúrása",
        egyseg: "db",
        ar: 22500,
      },
      {
        id: "k-aram",
        cimke: "Külön elektromos betáplálás kiépítése",
        egyseg: "db",
        ar: 50000,
        sugo: "Ha a helyiségben nincs megfelelő kör.",
      },
      {
        id: "k-athelyez",
        cimke: "Meglévő klíma áthelyezése",
        egyseg: "db",
        ar: 29500,
        sugo: "Leszerelés, áttelepítés, újra beüzemelés.",
      },
    ],
  },
];
