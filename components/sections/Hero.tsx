"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Phone } from "lucide-react";
import { kontakt, bizalom } from "@/data/kontakt";
import { szovegek } from "@/data/szovegek";
import PillButton from "@/components/ui/PillButton";
import CountUp from "@/components/ui/CountUp";
import ReferenciaSor from "@/components/ReferenciaSor";
import RiserSchema from "@/components/ui/RiserSchema";
import { EASE } from "@/components/ui/Reveal";

/*
  H3 · fold, left-bias.

  Beats, in order, and no more: ügyelet bar → location rule → headline →
  lede+actions → the proof strip. Nothing else animates independently.

  Two departures from the template, both because this client has no photographs:
    · the scene is RiserSchema, an original drawing, not a photo placeholder;
    · the proof strip is ReferenciaSor (named buildings) instead of ContactSheet
      (photos). When the photos arrive, swap the import back — nothing else
      changes.

  No copy lives here — everything comes from data/szovegek.ts and
  data/kontakt.ts.
*/

/* Split on spaces first so punctuation stays welded to its word, then resolve
   the weight of each run inside a word.

   `|` is a hard break everywhere else on the site (see <Display>), so it has to
   be one here too — otherwise a pipe in the headline renders as a literal bar
   in the largest type on the page. */
function splitWords(headline: string) {
  let bold = false;
  return headline
    .split(/(\s+|\|)/)
    .filter((t) => t && !/^\s+$/.test(t))
    .map((token) =>
      token === "|"
        ? "break"
        : token.split("*").flatMap((run, i) => {
            if (i > 0) bold = !bold;
            return run ? [{ text: run, bold }] : [];
          }),
    );
}

export default function Hero() {
  const reduce = useReducedMotion();
  const section = useRef<HTMLElement>(null);
  const words = splitWords(szovegek.hero.cim);
  const foto = szovegek.hero.foto;

  /* The scene drifts slower than the copy as the fold scrolls away. */
  const { scrollYProgress } = useScroll({
    target: section,
    offset: ["start start", "end start"],
  });
  const sceneY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const copyY = useTransform(scrollYProgress, [0, 1], ["0%", "-6%"]);
  const copyFade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const rise = (delay: number) => ({
    initial: reduce ? { opacity: 0 } : { opacity: 0, y: 20 },
    animate: reduce ? { opacity: 1 } : { opacity: 1, y: 0 },
    transition: { duration: reduce ? 0.2 : 0.7, delay: reduce ? 0 : delay, ease: EASE },
  });

  return (
    <section
      ref={section}
      className="relative isolate flex min-h-[100svh] flex-col justify-end overflow-hidden bg-ink pb-12 pt-28 text-paper md:pt-32"
    >
      {/* ── The scene: one photograph, easing out of a slow push-in ───────── */}
      <motion.div
        aria-hidden="true"
        style={reduce ? undefined : { y: sceneY }}
        className="absolute inset-0 -z-20"
      >
        <motion.div
          initial={reduce || !foto ? undefined : { scale: 1.12 }}
          animate={reduce || !foto ? undefined : { scale: 1 }}
          transition={{ duration: 2.4, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0"
        >
          {foto ? (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              src={foto}
              alt=""
              className="size-full object-cover object-[center_42%] brightness-[0.95] contrast-[1.08] saturate-[0.9]"
            />
          ) : (
            /* No photo, and no stock. The riser drawing carries the fold. */
            <div className="size-full bg-ink">
              <RiserSchema className="size-full" />
            </div>
          )}
        </motion.div>

        {/* Sink the left half where the copy sits; keep the right half reading
            as a photograph — it is the first thing the page has to prove. */}
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/70 to-ink/25" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-transparent to-ink" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_74%_30%,var(--glow-hero),transparent_60%)]" />
      </motion.div>

      <motion.div
        style={reduce ? undefined : { y: copyY, opacity: copyFade }}
        className="container-site relative grid w-full grid-cols-1 items-end gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-14"
      >
        <div className="min-w-0">
          {/* beat 0 — the ügyelet line. THE ONLY PLACE --color-signal appears.
              A duguláselhárítás search is made in a panic, usually at night and
              usually on a phone, so the first readable thing on the page is the
              fact that someone will pick up. */}
          <motion.a
            {...rise(0)}
            href={kontakt.telefonHref}
            className="inline-flex min-h-11 items-center gap-3 border border-signal/40 bg-signal/10 px-4 py-2.5 transition-colors duration-200 hover:bg-signal/20"
          >
            <span aria-hidden="true" className="relative grid size-2.5 shrink-0 place-items-center">
              <span className="absolute inset-0 rounded-full bg-signal" />
              {!reduce && (
                <motion.span
                  className="absolute inset-0 rounded-full bg-signal"
                  animate={{ scale: [1, 2.6], opacity: [0.55, 0] }}
                  transition={{ duration: 1.9, repeat: Infinity, ease: "easeOut" }}
                />
              )}
            </span>
            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-signal">
              {szovegek.hero.ugyeletCimke}
            </span>
            <span className="text-[0.8125rem] font-semibold text-paper">
              {szovegek.hero.ugyeletSzoveg}
            </span>
          </motion.a>

          {/* beat 1 — the rule draws itself out of the town name */}
          <motion.p
            {...rise(0.1)}
            className="mt-6 flex flex-wrap items-center gap-3 font-mono text-[11px] font-medium uppercase tracking-[0.24em] text-flare"
          >
            {kontakt.varos}
            <motion.span
              aria-hidden="true"
              initial={reduce ? undefined : { scaleX: 0 }}
              animate={reduce ? undefined : { scaleX: 1 }}
              transition={{ duration: 1, delay: 0.35, ease: EASE }}
              className="h-px w-14 origin-left bg-flare/60"
            />
            <span className="tnum text-mist">{kontakt.alapitas} óta</span>
          </motion.p>

          {/* beat 2 — the headline, word by word */}
          <h1 className="display mt-6 max-w-[15ch] text-[2.75rem] sm:text-[4rem] lg:text-[5.25rem]">
            {words.map((runs, i) =>
              runs === "break" ? (
                <br key={i} />
              ) : (
              <motion.span
                key={i}
                initial={reduce ? { opacity: 0 } : { opacity: 0, y: 26 }}
                animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
                transition={{
                  duration: reduce ? 0.2 : 0.75,
                  delay: reduce ? 0 : 0.12 + i * 0.07,
                  ease: EASE,
                }}
                /* No whitespace-pre. The word gap is a margin instead, so that
                   `overflow-wrap: anywhere` can still break inside a long
                   Hungarian compound at 320px rather than overflowing it. */
                className="mr-[0.26em] inline-block"
              >
                {runs.map((r, j) =>
                  r.bold ? <strong key={j}>{r.text}</strong> : <span key={j}>{r.text}</span>,
                )}
              </motion.span>
              ),
            )}
          </h1>

          {/* beat 3 — lede and actions */}
          <motion.p {...rise(0.48)} className="mt-7 max-w-md text-[1.0625rem] leading-relaxed text-mist">
            {szovegek.hero.lede}
          </motion.p>

          <motion.div {...rise(0.58)} className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <PillButton href="/arkalkulator" size="lg">
              {szovegek.hero.ctaElsodleges}
            </PillButton>
            <PillButton
              href={kontakt.telefonHref}
              size="lg"
              variant="ghostDark"
              icon={<Phone size={14} strokeWidth={2.75} />}
              className="tnum"
            >
              {kontakt.telefon}
            </PillButton>
          </motion.div>
        </div>

        {/* One frosted plate — the only chip in the composition, annotating the
            scene rather than forming a second hero group. */}
        <motion.div
          {...rise(0.68)}
          className="glass flex items-center gap-4 rounded-plate px-6 py-4 lg:block lg:w-[14rem] lg:py-5"
        >
          <p className="font-display text-[2.25rem] font-extrabold leading-none tracking-[-0.04em] text-paper lg:text-[2.75rem]">
            <CountUp to={kontakt.tapasztalatEv} />
            <span className="text-flare"> év</span>
          </p>
          <p className="text-sm font-semibold leading-snug text-paper lg:mt-2">
            {szovegek.hero.tapasztalatCimke}
          </p>
        </motion.div>
      </motion.div>

      {/* beat 4 — the proof, in the first screen, running off the right edge */}
      <div className="container-site relative mt-10 w-full md:mt-14">
        <ReferenciaSor />
      </div>

      {/* Trust stats — quiet, on the fold's bottom rule */}
      <div className="container-site relative mt-10 w-full">
        <motion.dl
          {...rise(1.05)}
          className="grid grid-cols-2 gap-x-8 gap-y-4 border-t border-ink-line pt-6 sm:grid-cols-4"
        >
          {bizalom.map((b) => (
            <div key={b.cimke}>
              <dt className="font-display text-lg font-bold leading-none text-paper">{b.ertek}</dt>
              <dd className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-mist">
                {b.cimke}
              </dd>
            </div>
          ))}
        </motion.dl>
      </div>

      {/* Service area strip */}
      <div className="container-site relative mt-8 w-full">
        <div className="flex flex-wrap items-baseline gap-x-6 gap-y-2 border-t border-ink-line pt-5">
          <strong className="font-display text-sm">{szovegek.hero.teruletCimke}</strong>
          <p className="font-mono text-xs text-mist">{kontakt.megyek.join(" · ")}</p>
        </div>
      </div>
    </section>
  );
}
