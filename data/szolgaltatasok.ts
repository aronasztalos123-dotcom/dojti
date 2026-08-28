/*
  ════════════════════════════════════════════════════════════════════════════
  VÁLTOZÓ — 3/5.  Szolgáltatások, folyamat, GYIK.
  ════════════════════════════════════════════════════════════════════════════

  A sorrend nem ábécé és nem is a cég belső logikája: a hívás sürgőssége szerint
  megy. Aki most keres rá, annak folyik valami. A duguláselhárítás áll elöl,
  utána a víz és a csőtörés, és csak a végén a tervezhető munkák.

  Egyik szolgáltatáshoz sincs fotó. Az ügyfélnek egyetlen saját munkafotója
  sincs — a régi oldalán is stockképek voltak. A `kep` mezők ezért undefined-ok,
  és a `kepAlt` szövegek egyben a fotólista, amit be kell kérni tőlük.

  Az árak forrása a data/kalkulator.ts fejlécében van felsorolva.
*/

export interface Szolgaltatas {
  slug: string;
  cim: string;
  rovid: string;
  leiras: string;
  pontok: readonly string[];
  kep?: string;
  kepAlt: string;
  arTol?: string;
  /** Ha van hozzá önálló SEO-aloldal, ide kerül az útvonala. */
  oldal?: string;
}

export const szolgaltatasok: Szolgaltatas[] = [
  {
    slug: "dugulaselharitas",
    cim: "Duguláselhárítás",
    rovid: "Falbontás nélkül, saját géppel, az év minden napján.",
    leiras:
      "A dugulást korszerű technológiával és saját gépparkkal szüntetjük meg, a fal megbontása nélkül. Ha a lefolyó rendszeresen visszajön, kamerával megnézzük, mi okozza, mert az újra eldugult cső nem megoldás, csak halasztás. A duguláselhárításra garanciát vállalunk.",
    pontok: [
      "Mosogató, kád, WC, padlóösszefolyó és gerincvezeték",
      "Kamerás csővizsgálat a visszatérő dugulásoknál",
      "0–24 ügyelet Nyíregyházán és a vármegyében",
    ],
    kep: undefined,
    kepAlt: "gépi duguláselhárítás munka közben",
    arTol: "15 000 Ft-tól/alkalom",
    oldal: "/dugulaselharitas",
  },
  {
    slug: "vizszereles",
    cim: "Vízszerelés és csőtörés",
    rovid: "Csaptelep-cserétől a falban futó csőtörés javításáig.",
    leiras:
      "Új vízvezeték kiépítését, vizesblokkok kialakítását és csapadékvíz-elvezetést egyaránt vállalunk, lakosságnak, társasházaknak és cégeknek. Csőtörésnél a szakaszt lokalizáljuk, mielőtt bármit megbontanánk. Az elhasználódott régi csővezetékek cseréjét is elvégezzük.",
    pontok: [
      "Csaptelep, WC, mosdó, kád és zuhanykabin beépítése",
      "Beázás és csőtörés megszüntetése, régi csőhálózat cseréje",
      "Komplett vizesblokk kiépítése új építésnél",
    ],
    kep: undefined,
    kepAlt: "új vízvezeték-kiépítés vagy csőtörés javítása",
    arTol: "12 000 Ft-tól/db",
  },
  {
    slug: "futesszereles",
    cim: "Fűtésszerelés",
    rovid: "Radiátorcsere, áthelyezés, szelepcsere, rendszerbővítés.",
    leiras:
      "Régi radiátorok cseréjét, áthelyezését és átalakítását vállaljuk, ahol kell, hegesztéssel is. A fűtésrendszer nem két évre készül, hanem több évtizedre, ezért a cserénél a rendszer egészét nézzük meg, nem csak a leszerelendő darabot.",
    pontok: [
      "Radiátorcsere mérethelyes és eltérő típusra is",
      "Termosztatikus szelep és tartókonzol cseréje",
      "Rendszer leengedése, visszatöltése, légtelenítés, nyomáspróba",
    ],
    kep: undefined,
    kepAlt: "radiátorcsere vagy fűtésrendszer szerelése",
    arTol: "22 000 Ft-tól/radiátor",
  },
  {
    slug: "gazszereles",
    cim: "Gázszerelés",
    rovid: "Gázkészülékek és gázvezeték szerelése épületgépészként.",
    leiras:
      "A cég fő tevékenysége a TEÁOR 4322 szerint víz-, gáz-, fűtés- és légkondicionáló-szerelés, 2008 óta. Gázmunkánál a kivitelezés a szolgáltatói eljárásrend szerint megy, tervezéssel és a szükséges dokumentációval együtt.",
    pontok: [
      "Gázkészülék cseréje és bekötése",
      "Gázvezeték szerelése, átalakítása",
      "Épületgépészeti tervek készítése a kivitelezéshez",
    ],
    kep: undefined,
    kepAlt: "gázkészülék bekötése vagy gázvezeték szerelése",
    /* TODO(ügyfél): a gázszerelői nyilvántartási/jogosultsági szám. Amíg nincs
       meg, a szövegben egyetlen jogosultsági állítás sem szerepelhet. */
  },
  {
    slug: "klimaszereles",
    cim: "Klímaszerelés",
    rovid: "Telepítés, áttelepítés, karbantartás és javítás.",
    leiras:
      "Split és multi split klímák telepítését, meglévő készülékek áttelepítését és éves karbantartását vállaljuk lakásban, irodában és üzletben. Telepítés előtt megnézzük, hova kerülhet a kültéri egység és hol vezethető a csövezés, ez dönti el az árat, nem a készülék ára.",
    pontok: [
      "Split és multi split telepítés, előcsövezés",
      "Beltéri és kültéri egység áthelyezése",
      "Éves karbantartás, tisztítás, hibakeresés",
    ],
    kep: undefined,
    kepAlt: "klíma kültéri egység telepítése",
    arTol: "59 000 Ft-tól/készülék",
    oldal: "/klimaszereles",
  },
  {
    slug: "felujitas",
    cim: "Felújítás és tervezés",
    rovid: "A fürdőszoba-felújítás gépészeti része, a tervtől az átadásig.",
    leiras:
      "Lakásfelújításnál a konyhai blokk és a komplett fürdőszoba átalakítását vállaljuk, a szükséges bontással együtt. Ha még csak elképzelés van, megtervezzük, és ugyanaz a csapat kivitelezi is. Megújuló energiaforrást hasznosító rendszerek telepítésével és szaktanácsadással is foglalkozunk.",
    pontok: [
      "Komplett fürdőszoba gépészete: mosdó, kád, WC, tartály",
      "Épületgépészeti tervek készítése",
      "Megújuló energiás rendszerek telepítése",
    ],
    kep: undefined,
    kepAlt: "elkészült fürdőszoba-felújítás",
  },
];

/*
  A munka menete. Igével kezd, és van vége — ez a rész annak szól, aki attól
  fél, hogy félkész munkával marad ott.
*/
export const folyamat = [
  {
    cim: "Felveszi valaki a telefont",
    leiras:
      "Elmondja, mi a baj. Sürgős esetben ott a helyszínen döntjük el, mi kell hozzá; tervezhető munkánál időpontot egyeztetünk a felmérésre.",
    ido: "0–24",
  },
  {
    cim: "Felmérjük a helyszínen",
    leiras:
      "Megnézzük a rendszert, nem csak a hibás pontot. Visszatérő dugulásnál kamerával, hogy ne találgatni kelljen.",
    ido: "Díjmentes",
  },
  {
    cim: "Megkapja az árat, mielőtt kezdenénk",
    leiras:
      "Tételes ajánlat, amiben benne van az anyag és a munkadíj is. Amíg nem mondja rá, hogy rendben, nem nyúlunk semmihez.",
    ido: "2 munkanapon belül",
  },
  {
    cim: "Elvégezzük és átadjuk",
    leiras:
      "A munkaterületet takarítva adjuk vissza. A duguláselhárításra garanciát vállalunk, és megmondjuk, mit érdemes legközelebb máshogy csinálni.",
    ido: "Egyeztetés szerint",
  },
] as const;

/*
  Hét kérdés. Az első az árról szól — ezt a versenytársak kihagyják, és pont ez
  hozza a hívást.
*/
export const gyik = [
  {
    kerdes: "Mennyibe kerül egy duguláselhárítás?",
    valasz:
      "Attól függ, hol van a dugulás és mivel lehet elérni. Piaci átlagár szerint egy kád- vagy mosogatólefolyó 15 000–32 000 Ft, egy WC csésze lejövetele nélkül 20 000–30 000 Ft, egy gerincvezeték-szakasz 25 000–75 000 Ft alkalmanként. A kamerás csővizsgálat 35 000 Ft körül van. A pontos árat a helyszínen mondjuk meg, mielőtt bármihez hozzákezdenénk, az árkalkulátorral előre becsülhet.",
  },
  {
    kerdes: "Tényleg éjjel is hívhatom Önöket?",
    valasz:
      "Az ügyelet a nap huszonnégy órájában elérhető a +36 30 998 4180 számon. Dugulás és csőtörés nem várja meg a hétfő reggelt, és a legtöbb kár abból lesz, hogy órákig nem történik semmi.",
  },
  {
    kerdes: "Fel kell törni a falat vagy a csempét?",
    valasz:
      "Duguláselhárításnál nem. Falbontás nélkül, korszerű technológiával és saját gépparkkal dolgozunk. Ha a vizsgálat után kiderül, hogy a cső maga sérült és cserélni kell, azt előre megmondjuk, és nem kezdünk hozzá az Ön jóváhagyása nélkül.",
  },
  {
    kerdes: "Van garancia a munkára?",
    valasz:
      "A duguláselhárításra garanciát vállalunk. Egyéb munkáknál a garancia hossza a beépített anyagtól és a munka jellegétől függ; a felmérés után az ajánlatban írásban is szerepel.",
  },
  {
    kerdes: "Milyen területen dolgoznak?",
    valasz:
      "Nyíregyháza és Szabolcs-Szatmár-Bereg vármegye. Nagyobb, tervezett kivitelezésnél ezen kívül is egyeztethetünk, a cég dolgozott már budapesti és tiszalöki helyszínen is.",
  },
  {
    kerdes: "Csak lakásokban vállalnak munkát?",
    valasz:
      "Nem. 2008 óta lakosságnak, lakóközösségeknek és társasházaknak, valamint vállalkozásoknak és közületeknek is dolgozunk, családi háztól csarnokig.",
  },
  {
    kerdes: "Mennyi idő alatt kapok árajánlatot?",
    valasz:
      "Tervezhető munkánál a díjmentes helyszíni felmérés után két munkanapon belül. Sürgős hibánál nem várunk ajánlatra: a helyszínen mondjuk meg az árat, és Ön dönt.",
  },
] as const;
