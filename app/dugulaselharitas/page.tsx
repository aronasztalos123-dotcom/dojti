import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import HeroActions from "@/components/HeroActions";
import AloldalTartalom from "@/components/AloldalTartalom";
import Faq from "@/components/sections/Faq";
import CtaClose from "@/components/sections/CtaClose";
import { dugulasOldal } from "@/data/aloldalak";
import { szovegek } from "@/data/szovegek";
import { kontakt } from "@/data/kontakt";
import { site } from "@/data/site";

/*
  Önálló oldal, mert a „duguláselhárítás Nyíregyháza" keresés önálló szándék:
  pánikban van, telefonon van, és egy dolgot akar tudni — jönnek-e most, és
  mennyibe kerül. Lásd data/aloldalak.ts.
*/
export const metadata: Metadata = {
  title: "Duguláselhárítás Nyíregyháza – falbontás nélkül, 0–24",
  description:
    "Falbontás nélküli duguláselhárítás Nyíregyházán és Szabolcs-Szatmár-Bereg vármegyében, saját gépparkkal, garanciával. Éjjel-nappal hívható: +36 30 998 4180.",
  alternates: { canonical: "/dugulaselharitas" },
};

/* A GYIK strukturált adata: ez az, amiből a Google a kiemelt választ szedi. */
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: dugulasOldal.gyik.map((q) => ({
    "@type": "Question",
    name: q.kerdes,
    acceptedAnswer: { "@type": "Answer", text: q.valasz },
  })),
};

export default function Dugulaselharitas() {
  return (
    <>
      <PageHero
        eyebrow={szovegek.oldalak.dugulas.eyebrow}
        cim={szovegek.oldalak.dugulas.cim}
        lead={szovegek.oldalak.dugulas.lede}
      >
        <HeroActions surgos />
      </PageHero>
      <AloldalTartalom adat={dugulasOldal} arCim="Mennyibe kerül *egy dugulás*?" />
      <Faq
        tetelek={dugulasOldal.gyik}
        eyebrow="Duguláselhárítás, gyakori kérdések"
        cim="Amit *dugulás előtt* érdemes tudni"
      />
      <CtaClose />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <span className="sr-only">
        {kontakt.ceg} · {site.domain}
      </span>
    </>
  );
}
