/*
  ════════════════════════════════════════════════════════════════════════════
  VÁLTOZÓ — 1/5.  DOJ-TI Épületgépészet Kft.
  ════════════════════════════════════════════════════════════════════════════

  Források:
    - dojtikft.hu, a Wayback Machine 2021-12 / 2022-01 mentéseiből
      (az élő oldal 403-mal tiltja az automata lekérést)
    - nemzeticegtar.hu/doj-ti-epuletgepeszet-kft-c1509073366.html
    - Google Cégprofil (értékelés, 0-24 nyitvatartás) — az ügyféltől megerősítendő

  Minden érték visszavezethető ezek valamelyikére. Ami nem, az nincs itt.
*/

export const kontakt = {
  /** Ügyvezető. A cégtárban: Dojcsák Tiborné (szül. Káviczki Margit). */
  nev: "Dojcsák Tiborné",
  ceg: "DOJ-TI Épületgépészet Kft.",
  /** Teljes cégnév — az impresszumban és a láblécben. */
  cegTeljes:
    "DOJ-TI ÉPÜLETGÉPÉSZET Kereskedelmi és Szolgáltató Korlátolt Felelősségű Társaság",
  szakma: "Víz · Gáz · Fűtés · Klíma",

  telefon: "+36 30 998 4180",
  telefonHref: "tel:+36309984180",
  email: "dojti.kft@gmail.com",
  emailHref: "mailto:dojti.kft@gmail.com",

  cim: "4400 Nyíregyháza, Kulcsár utca 10.",
  varos: "Nyíregyháza",
  /* A Google Térkép koordinátája a székhelyre. */
  terkep: { lat: 47.9382, lng: 21.7302 },

  adoszam: "14508288-2-15",
  /* A cégjegyzékszám a nemzeticegtar azonosítójából (c1509073366) olvasható ki.
     TODO(ügyfél): megerősíteni a cégkivonaton, mielőtt élesbe megy. */
  cegjegyzekszam: "15-09-073366",
  /* TEÁOR 4322 — Víz-, gáz-, fűtés-, légkondicionáló-szerelés. Cégtár. */
  teaor: "4322 · Víz-, gáz-, fűtés-, légkondicionáló-szerelés",

  /* A Google cégprofil szerint 0-24. Ez a legerősebb differenciálónk,
     ezért külön is megerősítendő a bevezető hívásnál.
     TODO(ügyfél): tényleg éjjel-nappal hívható a szám? */
  nyitvatartas: "Éjjel-nappal hívható",
  megyek: ["Nyíregyháza", "Szabolcs-Szatmár-Bereg"],

  facebook: "https://www.facebook.com/epuletgepeszetnyiregyhaza/",

  alapitas: 2008,
  tapasztalatEv: 17,
} as const;

/*
  A négy bizalmi adat a hero alján. Mindegyik ellenőrizhető.
  Nincs köztük "több éves tapasztalat" és nincs kitalált ügyfélszám.
*/
export const bizalom = [
  { ertek: "2008", cimke: "óta a szakmában" },
  { ertek: "0–24", cimke: "hívható ügyelet" },
  { ertek: "Falbontás", cimke: "nélküli duguláselhárítás" },
  { ertek: "Garancia", cimke: "a duguláselhárításra" },
] as const;

/*
  A probléma-beat. Ezek nem általános félelemkeltések: mindhárom abból jön,
  ami egy dugulásnál vagy csőtörésnél a gyakorlatban tényleg elromlik.
*/
export const kockazatok = [
  {
    cim: "Este nyolckor senki nem veszi fel",
    leiras:
      "A dugulás és a csőtörés nem munkaidőben történik. Mire reggel valaki visszahív, a víz már a szomszédnál is lent van, és a kárból biztosítási ügy lett.",
  },
  {
    cim: "Feltörik a falat, aztán maguk után hagyják",
    leiras:
      "Sok helyen a legrövidebb út a csőhöz a csempén keresztül vezet. A dugulás megszűnik, marad egy kibontott fal, amit már másik szakemberrel kell helyrehozatni.",
  },
  {
    cim: "Megszűnik a dugulás, két hét múlva visszajön",
    leiras:
      "Ha csak átnyomják, a lerakódás a csőben marad. Aki nem nézi meg, mi okozta, az ugyanazt a munkát fogja kiszámlázni másodszor is.",
  },
] as const;

/*
  A válaszok. 1 felel az 1-esre, és így tovább — a párosítás maga az érv.
*/
export const igeretek = [
  {
    cim: "A telefon éjjel is cseng",
    leiras:
      "Az ügyelet a nap huszonnégy órájában elérhető a +36 30 998 4180 számon, az év minden napján. Nyíregyházán és Szabolcs-Szatmár-Bereg vármegyében.",
  },
  {
    cim: "Falbontás nélkül, saját géppel",
    leiras:
      "A duguláselhárítást korszerű technológiával és saját gépparkkal végezzük, bontás nélkül. A csempe ott marad, ahol volt.",
  },
  {
    cim: "Garanciát vállalunk rá",
    leiras:
      "A duguláselhárításra garanciát adunk. Ahol a visszatérő dugulás mögött elhasználódott csővezeték áll, azt megmondjuk, és megadjuk a cseréjének az árát is.",
  },
] as const;
