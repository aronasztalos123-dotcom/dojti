/*
  ════════════════════════════════════════════════════════════════════════════
  REFERENCIÁK — a hero bizonyítéka, fotók helyett.
  ════════════════════════════════════════════════════════════════════════════

  Ez a fájl a sablontól való egyetlen tartalmi eltérés, és megvan rá az oka.

  A sablon a hero első képernyőjébe öt saját munkafotót tesz. Ennek az ügyfélnek
  egyetlen saját fotója sincs — a régi oldalán is csak vásárolt stockképek
  voltak (szerszámok fadeszkán). Stock helyett inkább semmit.

  Viszont van valamijük, ami a legtöbb egyszemélyes vízszerelőnél nincs: egy
  megnevezhető referencialista ipari és kiskereskedelmi léptékű épületekkel.
  Egy repülőtér gépészetéhez engedik oda őket, és ugyanaz a csapat jön ki
  kidugítani egy nyíregyházi fürdőszobát. Ez az érv, és az első képernyőbe
  való — ezért kapja meg a kontaktlap helyét.

  Forrás: dojtikft.hu „Referenciák" oldal, Wayback Machine 2021-12-25 mentés.
  Szó szerint az ő saját felsorolásuk, semmi nincs hozzátéve.

  TODO(ügyfél): melyik referenciánál mi volt pontosan a munka és melyik évben?
  Egy-egy mondat mindegyikhez sokat érne — és megkérdezni, hogy melyik nevet
  szabad kiírni. A `munka` mezőt addig hagyd üresen.
*/

export interface Referencia {
  id: string;
  /** A megbízó vagy a létesítmény neve, ahogy ők írták. */
  nev: string;
  /** Rövid besorolás — ez adja a listának a ritmusát. */
  tipus: string;
  /** Mit csináltak ott. Csak akkor töltsd ki, ha az ügyfél megmondta. */
  munka?: string;
}

export const referenciak: Referencia[] = [
  { id: "ref-1", nev: "Liszt Ferenc Nemzetközi Repülőtér", tipus: "Budapest · légikikötő" },
  { id: "ref-2", nev: "Lidl Magyarország Zrt.", tipus: "Kiskereskedelmi lánc" },
  { id: "ref-3", nev: "Bonduelle Central Europe Kft.", tipus: "Élelmiszeripari üzem" },
  { id: "ref-4", nev: "OBI Áruház", tipus: "Áruház" },
  { id: "ref-5", nev: "R&R Software", tipus: "Irodaház" },
  { id: "ref-6", nev: "Feketeszakáll Kalandpark", tipus: "Tiszalök · szabadidőpark" },
];

/*
  A lakossági oldal. A referencialista fölé kell, különben a látogató azt hiszi,
  ide egy eldugult mosogatóval nem érdemes telefonálni.
*/
export const referenciaTipusok = [
  "Családi házak",
  "Társasházak, lakóközösségek",
  "Csarnokok",
  "Kisebb és nagyobb felújítások",
] as const;

/*
  Google-vélemények. Szó szerint, ahogy a cégprofilon állnak.
  TODO(ügyfél): megerősíteni, hogy kiírhatjuk-e őket, és az értékelés
  (5,0 · 7 vélemény) aktuális-e a link kiküldésekor.
*/
export interface Velemeny {
  szoveg: string;
  forras: string;
}

export const velemenyek: Velemeny[] = [
  { szoveg: "Csak ajánlani tudom! Gyors segítség, precíz és hozzáértő szakértelemmel.", forras: "Google-vélemény" },
  { szoveg: "Megbízható, pontos és precíz munkát kaptam.", forras: "Google-vélemény" },
  { szoveg: "Korrekt, gyors munka.", forras: "Google-vélemény" },
];

export const ertekeles = { atlag: "5,0", darab: 7 } as const;
