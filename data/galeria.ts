/*
  ════════════════════════════════════════════════════════════════════════════
  VÁLTOZÓ — 4/5.  Fotók.
  ════════════════════════════════════════════════════════════════════════════

  SAJÁT FOTÓ VAGY SEMMILYEN.

  A DOJ-TI-nek jelenleg egyetlen saját munkafotója sincs kint sehol. A régi
  dojtikft.hu-n három kép volt, mindhárom vásárolt stock (szerszámok fadeszkán,
  szaniter fehér háttéren) — ezek nem az ő munkájuk, tehát nem kerülnek ide.

  Ezért minden `src` undefined, és minden slot feliratozott helyőrzőként jelenik
  meg. A `cimke` mezők nem díszítés: ez a fotólista, amit be kell kérni. Nyolc
  telefonnal készült kép elég, és többet ér bármilyen stocknál.

  Öt elem `kiemelt: true` — a sablonban ezek töltenék a hero kontaktlapját. Itt
  a hero helyette a referencialistát mutatja (components/ReferenciaSor.tsx),
  mert az van meg valóban. Amint megjönnek a fotók, a Hero egy sor cserével
  visszakapja a ContactSheet-et.
*/

export type Kategoria = "dugulas" | "viz-futes" | "klima" | "furdoszoba";

export const kategoriaCimkek: Record<Kategoria, string> = {
  dugulas: "Duguláselhárítás",
  "viz-futes": "Víz és fűtés",
  klima: "Klíma",
  furdoszoba: "Fürdőszoba-felújítás",
};

export interface GaleriaElem {
  id: string;
  cimke: string;
  kategoria: Kategoria;
  src?: string;
  alt?: string;
  kiemelt?: boolean;
}

export const galeriaElemek: GaleriaElem[] = [
  { id: "munka-1", cimke: "Gépi duguláselhárítás munka közben", kategoria: "dugulas", src: undefined, alt: "duguláselhárító gép a lefolyónál", kiemelt: true },
  { id: "munka-2", cimke: "Kamerás csővizsgálat képernyője", kategoria: "dugulas", src: undefined, alt: "csőkamera monitorképe", kiemelt: true },
  { id: "munka-3", cimke: "Elkészült fürdőszoba, gépészet átadva", kategoria: "furdoszoba", src: undefined, alt: "kész fürdőszoba a felújítás után", kiemelt: true },
  { id: "munka-4", cimke: "Új vizesblokk kiállásai falban", kategoria: "viz-futes", src: undefined, alt: "bekötött vízvezetékek a falban, burkolás előtt", kiemelt: true },
  { id: "munka-5", cimke: "Klíma kültéri egység felszerelve", kategoria: "klima", src: undefined, alt: "kültéri egység konzolon", kiemelt: true },
  { id: "munka-6", cimke: "Radiátorcsere, régi és új", kategoria: "viz-futes", src: undefined, alt: "kicserélt radiátor" },
  { id: "munka-7", cimke: "Csőtörés javítása falon belül", kategoria: "viz-futes", src: undefined, alt: "lokalizált és javított csőszakasz" },
  { id: "munka-8", cimke: "Ipari helyszín gépészeti szerelése", kategoria: "viz-futes", src: undefined, alt: "csarnok vagy üzem gépészeti vezetékei" },
];

/** A hero kontaktlapja ezeket venné. Öt a helyes szám. */
export const kiemeltMunkak = galeriaElemek.filter((e) => e.kiemelt).slice(0, 5);
