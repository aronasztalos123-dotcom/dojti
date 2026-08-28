"use client";

import { motion, useReducedMotion } from "framer-motion";
import { referenciak, referenciaTipusok } from "@/data/referenciak";
import { szovegek } from "@/data/szovegek";
import { EASE } from "@/components/ui/Reveal";

/*
  A SZÁNDÉKOS SZABÁLYSÉRTÉS — a sablonban ez a kontaktlap helye.

  Ott öt munkafotó ül az első képernyőben, egy sávban, ami szándékosan kifut a
  jobb oldali képernyőszélen. A tétel ugyanaz marad: a bizonyíték nem várhat az
  oldal aljáig, és a túlcsordulás azt mondja, van még.

  Csak a rakomány más. Fotó nincs; megnevezhető épület van, és abból olyan is,
  amit egy nyíregyházi egyszemélyes vízszerelő soha nem tud kiírni. Egy
  repülőtér gépészetéhez odaengedik őket, és ugyanaz a csapat jön ki egy
  eldugult mosogatóhoz. Ez az érv.

  Alatta a lakossági sor. Enélkül a lista pont az ellenkezőjét éri el: a
  látogató azt hiszi, ide egy fürdőszobával nem érdemes telefonálni.

  Forrás és a bekérendő részletek: data/referenciak.ts.
*/
export default function ReferenciaSor() {
  const reduce = useReducedMotion();

  return (
    <div>
      <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-steel">
        {szovegek.referencia.eyebrow}
      </p>

      {/* -mr kifuttatja a sávot a konténerből: ez az egyetlen elem az oldalon,
          ami átlépi a rácsot. */}
      <div className="no-scrollbar -mr-5 mt-3 flex snap-x snap-mandatory gap-3 overflow-x-auto pb-1 md:-mr-10">
        {referenciak.map((r, i) => (
          <motion.div
            key={r.id}
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 20 }}
            animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.85 + i * 0.07, ease: EASE }}
            className="relative flex w-[62vw] shrink-0 snap-start flex-col justify-between border border-ink-line bg-ink-raised/70 p-4 sm:w-[36vw] lg:w-[15.5rem]"
          >
            {/* Munkakönyvi sorszám. Itt a számozás nem díszítés: ez egy lista,
                és a sorrend azt mondja meg, mi a legnagyobb léptékű. */}
            <span className="tnum font-mono text-[10px] tracking-[0.18em] text-steel">
              {String(i + 1).padStart(2, "0")}
            </span>
            <span className="mt-6 block">
              <span className="block font-display text-[0.9375rem] font-bold leading-snug text-paper">
                {r.nev}
              </span>
              <span className="mt-1.5 block font-mono text-[10px] uppercase tracking-[0.14em] text-mist">
                {r.tipus}
              </span>
              {r.munka && (
                <span className="mt-2 block text-[0.8125rem] leading-snug text-mist">
                  {r.munka}
                </span>
              )}
            </span>
          </motion.div>
        ))}
      </div>

      <motion.p
        initial={reduce ? { opacity: 0 } : { opacity: 0, y: 12 }}
        animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 1.3, ease: EASE }}
        className="mt-4 text-[0.8125rem] text-mist"
      >
        <span className="text-paper">{referenciaTipusok.join(" · ")}</span>
        {`. ${szovegek.referencia.zaras}`}
      </motion.p>
    </div>
  );
}
