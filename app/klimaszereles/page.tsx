import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import HeroActions from "@/components/HeroActions";
import AloldalTartalom from "@/components/AloldalTartalom";
import Faq from "@/components/sections/Faq";
import CtaClose from "@/components/sections/CtaClose";
import { klimaOldal } from "@/data/aloldalak";
import { szovegek } from "@/data/szovegek";

/*
  A klímaszerelés a dugulás ellentéte: nyugodt, tervezett keresés, jellemzően
  tavasszal. Ezért itt a felmérés és az ártáblázat viszi a súlyt, nem a
  sürgősség. Lásd data/aloldalak.ts.
*/
export const metadata: Metadata = {
  title: "Klímaszerelés Nyíregyháza – telepítés, áttelepítés, karbantartás",
  description:
    "Split és multi split klíma telepítése, áttelepítése és éves karbantartása Nyíregyházán és Szabolcs-Szatmár-Bereg vármegyében. Díjmentes felmérés, tájékoztató árak.",
  alternates: { canonical: "/klimaszereles" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: klimaOldal.gyik.map((q) => ({
    "@type": "Question",
    name: q.kerdes,
    acceptedAnswer: { "@type": "Answer", text: q.valasz },
  })),
};

export default function Klimaszereles() {
  return (
    <>
      <PageHero
        eyebrow={szovegek.oldalak.klima.eyebrow}
        cim={szovegek.oldalak.klima.cim}
        lead={szovegek.oldalak.klima.lede}
      >
        <HeroActions />
      </PageHero>
      <AloldalTartalom adat={klimaOldal} arCim="Mennyibe kerül *egy klíma beszerelése*?" />
      <Faq
        tetelek={klimaOldal.gyik}
        eyebrow="Klímaszerelés, gyakori kérdések"
        cim="Amit *telepítés előtt* érdemes tudni"
      />
      <CtaClose />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
