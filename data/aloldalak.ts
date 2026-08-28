/*
  ════════════════════════════════════════════════════════════════════════════
  SEO-ALOLDALAK — duguláselhárítás és klímaszerelés.
  ════════════════════════════════════════════════════════════════════════════

  Miért kap ez a két szolgáltatás önálló oldalt, a többi négy pedig nem:

  „duguláselhárítás Nyíregyháza" és „klímaszerelés Nyíregyháza" külön keresések,
  külön szándékkal. Az első pánikban történik, telefonról, éjjel; a második
  nyugodtan, tervezve, tavasszal. Egy közös szolgáltatásoldal egyiket sem
  szolgálja ki jól, és a Google sem tud egy aloldalt két kulcsszóra rangsorolni
  úgy, mint kettőt egyre.

  A többi négy szakma marad a /szolgaltatasok oldalon: ott a keresési szándék
  nem válik szét ennyire élesen.

  Az árak forrása azonos a kalkulátoréval, lásd data/kalkulator.ts fejléc.
*/

export interface ArSor {
  munka: string;
  ar: string;
  megjegyzes?: string;
}

export interface Aloldal {
  /** Amikor a látogató hívjon, nem amikor mi ráérünk. */
  mikor: readonly string[];
  /** Mit tartalmaz a munka, pontokban. */
  tartalom: readonly { cim: string; leiras: string }[];
  /** Tájékoztató árak. Mindig „-tól" vagy sáv, sosem fix szám. */
  arak: readonly ArSor[];
  arMegjegyzes: string;
  gyik: readonly { kerdes: string; valasz: string }[];
}

export const dugulasOldal: Aloldal = {
  mikor: [
    "A mosogató vagy a kád lassan folyik le, vagy egyáltalán nem",
    "A WC visszajön, vagy a padlóösszefolyón feljön a víz",
    "Szagos a lefolyó, pedig a szifon tele van",
    "Már harmadszor dugul el ugyanaz a pont fél éven belül",
    "Társasházban egyszerre több lakásban áll a víz, ilyenkor a gerinc a hibás",
  ],
  tartalom: [
    {
      cim: "Falbontás nélkül",
      leiras:
        "A dugulást gépi úton, a meglévő tisztítónyíláson vagy a szaniteren keresztül szüntetjük meg. A csempéhez nem nyúlunk. Ha kivételesen mégis bontásra lenne szükség, azt előre megmondjuk, és Ön dönt róla.",
    },
    {
      cim: "Saját géppark",
      leiras:
        "Nem bérelt gépre várunk. A spirálgéptől a magasnyomású mosóig a saját eszközeinkkel dolgozunk, ezért nem a beszerzés szabja meg, mikor tudunk kimenni.",
    },
    {
      cim: "Kamerás csővizsgálat",
      leiras:
        "Visszatérő dugulásnál a cső belsejét megnézzük. Így derül ki, hogy gyökér, zsírlerakódás, letört cső vagy rossz lejtés okozza, enélkül ugyanazt a munkát fizetné ki másodszor is.",
    },
    {
      cim: "Garanciával",
      leiras:
        "A duguláselhárításra garanciát vállalunk. Ha a vizsgálat után az derül ki, hogy a csővezeték maga elhasználódott, megmondjuk, és megadjuk a cseréjének az árát is.",
    },
  ],
  arak: [
    { munka: "Kád-, zuhany- vagy mosogatólefolyó", ar: "15 000 – 32 000 Ft" },
    { munka: "Mosdó, piszoár", ar: "20 000 – 25 000 Ft" },
    { munka: "Mosógép lefolyója", ar: "14 000 – 32 000 Ft" },
    { munka: "Padlóösszefolyó", ar: "15 000 – 25 000 Ft" },
    { munka: "WC-dugulás, a csésze lejövetele nélkül", ar: "20 000 – 30 000 Ft" },
    { munka: "WC-dugulás, a csésze lejövetelével", ar: "25 000 – 45 000 Ft" },
    { munka: "Gerinc- vagy fővezeték, 5 fm-ig", ar: "25 000 – 40 000 Ft" },
    { munka: "Gerincvezeték, teljes szakasz", ar: "25 000 – 75 000 Ft" },
    { munka: "Kamerás csővizsgálat", ar: "35 000 Ft körül" },
    { munka: "Kiszállási díj", ar: "0 – 15 000 Ft", megjegyzes: "Távolság és időpont szerint" },
  ],
  arMegjegyzes:
    "Tájékoztató piaci sávok a JóSzaki 2026-os árkalauzából, bruttó értékben. Nem a DOJ-TI tételes díjszabása: a pontos árat a helyszínen mondjuk meg, mielőtt bármihez hozzákezdenénk.",
  gyik: [
    {
      kerdes: "Éjjel is kimennek Nyíregyházán?",
      valasz:
        "Az ügyelet a nap huszonnégy órájában elérhető a +36 30 998 4180 számon, az év minden napján. Éjszakai és ünnepnapi kiszállásnál a piacon jellemzően magasabb díj érvényes; ezt a hívásnál előre megmondjuk.",
    },
    {
      kerdes: "Mennyi idő alatt érnek ide?",
      valasz:
        "Nyíregyházán belül a leggyorsabban. A pontos időt a hívásnál mondjuk meg, mert az attól függ, hol tart éppen a csapat, nem ígérünk olyan időt, amit nem tudunk tartani.",
    },
    {
      kerdes: "Tényleg nem kell feltörni a csempét?",
      valasz:
        "A duguláselhárításnál nem. Ezért van saját géppark és korszerű technológia. Bontásra csak akkor kerülne sor, ha a cső maga sérült, azt viszont előre közöljük, és az Ön jóváhagyása nélkül nem kezdjük el.",
    },
    {
      kerdes: "Társasházban ki fizeti a gerincvezeték dugulását?",
      valasz:
        "A lakáson belüli szakasz a tulajdonosé, a közös gerincvezeték a társasházé. A kamerás vizsgálat pont ezt dönti el: megmutatja, hol van a dugulás, és ezzel a közös képviselő felé is bizonyítható.",
    },
    {
      kerdes: "Mit tegyek, amíg megérkeznek?",
      valasz:
        "Ne öntsön lefolyótisztítót a rendszerbe: ha nem folyik le, a maró szer ott marad a csőben, és a szerelőt is veszélyezteti. Zárja el a vizet az érintett ponton, és ha feljön a víz, emelje ki, amit tud a padlóról.",
    },
  ],
};

export const klimaOldal: Aloldal = {
  mikor: [
    "Új klímát venne, de nem tudja, hova kerülhet a kültéri egység",
    "Megvan a készülék, csak a beszerelés kell hozzá",
    "Költözik, és a meglévő klímát vinné magával",
    "A klíma szagos vagy nem hűt úgy, mint tavaly",
    "Két éve nem volt karbantartva, ilyenkor romlik el, nem a nyár közepén",
  ],
  tartalom: [
    {
      cim: "Telepítés előtt felmérés",
      leiras:
        "A klíma árát nem a készülék szabja meg, hanem az, hol lesz a kültéri egység és hogyan vezethető a cső. Ezt előre megnézzük, és az ajánlat már ezzel együtt készül, nem a szerelés napján derül ki, hogy födémet kell átfúrni.",
    },
    {
      cim: "Split és multi split",
      leiras:
        "Egy beltéri egységtől a többhelyiséges rendszerig. Ha a burkolás még hátravan, előcsövezéssel a csövek a falban futnak, és a szerelés után semmi nem látszik belőlük.",
    },
    {
      cim: "Áttelepítés",
      leiras:
        "Meglévő készülék leszerelése, elszállítása és újra beüzemelése az új helyen, hűtőközeg-kezeléssel. Költözésnél ez általában olcsóbb, mint új készüléket venni.",
    },
    {
      cim: "Éves karbantartás",
      leiras:
        "Szűrő- és hőcserélő-tisztítás, hűtőközeg-szint és kondenzvíz-elvezetés ellenőrzése. Ez az a munka, amit mindenki elhalaszt, és amitől a készülék évekkel tovább bírja.",
    },
  ],
  arak: [
    { munka: "Split klíma alapszerelés, munkadíj", ar: "53 500 – 70 000 Ft", megjegyzes: "2–3 m csövezésig" },
    { munka: "Alapszerelés anyagdíja", ar: "22 000 – 35 000 Ft" },
    { munka: "Multi split, beltéri egységenként", ar: "80 000 – 95 000 Ft" },
    { munka: "Csőhossz 3 méter felett", ar: "6 200 – 23 000 Ft / fm" },
    { munka: "Előcsövezés falban", ar: "10 000 – 38 000 Ft / fm" },
    { munka: "Vasalt beton vagy födém átfúrása", ar: "15 000 – 30 000 Ft" },
    { munka: "Külön elektromos betáplálás kiépítése", ar: "45 000 – 55 000 Ft" },
    { munka: "Beltéri egység áthelyezése", ar: "25 400 – 31 750 Ft" },
    { munka: "Kültéri egység áthelyezése", ar: "31 750 – 44 450 Ft" },
    { munka: "Kiszállási díj", ar: "4 000 – 12 700 Ft" },
  ],
  arMegjegyzes:
    "Tájékoztató piaci sávok a JóSzaki 2026-os árkalauzából, bruttó értékben, a készülék ára nélkül. Nem a DOJ-TI tételes díjszabása, a pontos ár a díjmentes felmérés után derül ki.",
  gyik: [
    {
      kerdes: "Mennyibe kerül egy klíma beszerelése?",
      valasz:
        "A szerelés munkadíja és anyagdíja együtt jellemzően 75 000 – 105 000 Ft körül van egy split készüléknél, 2–3 méteres csövezéssel. Efölött a csőhossz, a födémátfúrás és az esetleges külön áramkör jön hozzá. A készülék ára ebben nincs benne.",
    },
    {
      kerdes: "Vehetem én a klímát, vagy Önöktől kell?",
      valasz:
        "Beköthetjük azt is, amit Ön vásárolt. Annyit érdemes tudni, hogy nem a szerelőnél vett készülék bekötése a piacon jellemzően drágább, és a készülékgarancia ilyenkor a kereskedőnél marad, nem nálunk.",
    },
    {
      kerdes: "Kell engedély klímatelepítéshez?",
      valasz:
        "Családi háznál általában nem. Társasházban viszont a kültéri egység homlokzatra szerelése a közös tulajdont érinti, ezért a társasház hozzájárulása kell hozzá, érdemes ezt a megrendelés előtt beszerezni.",
    },
    {
      kerdes: "Milyen gyakran kell karbantartani?",
      valasz:
        "Évente egyszer, jellemzően tavasszal, az első bekapcsolás előtt. A szűrőt Ön is tisztíthatja havonta; a hőcserélő, a kondenzvíz-elvezetés és a hűtőközeg ellenőrzése az, amihez szerelő kell.",
    },
    {
      kerdes: "Milyen területen vállalnak klímaszerelést?",
      valasz:
        "Nyíregyháza és Szabolcs-Szatmár-Bereg vármegye. Több készülék egyszerre történő telepítésénél ezen kívül is egyeztethetünk.",
    },
  ],
};
