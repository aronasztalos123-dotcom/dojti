import { Phone, ArrowRight } from "lucide-react";
import Eyebrow from "@/components/ui/Eyebrow";
import Display from "@/components/ui/Display";
import Reveal from "@/components/ui/Reveal";
import PillButton from "@/components/ui/PillButton";
import { kontakt } from "@/data/kontakt";
import type { Aloldal } from "@/data/aloldalak";

/*
  A két SEO-aloldal közös törzse. A sorrend az, ahogy a látogató gondolkodik:

    1. „Ez az én problémám?"   — a mikor-hívjon lista
    2. „Mit csinálnak vele?"    — a tartalom
    3. „Mennyibe kerül?"        — a tájékoztató árlista
    4. „Van még kérdésem"       — GYIK

  A harmadik lépés az, amiért az egész oldal létezik: a versenytársak
  kivétel nélkül „egyedi árajánlat"-ot írnak, és a látogató pont ezért kattint
  tovább. Egy valós sáv itt többet ér, mint bármi más az oldalon.

  Sávritmus: surface → paper → surface → (a Faq és a CtaClose jön utána).
*/
export default function AloldalTartalom({
  adat,
  arCim,
}: {
  adat: Aloldal;
  /** Az árlista címe, mert a két oldalon más a munka neve. */
  arCim: string;
}) {
  return (
    <>
      {/* ── 1. Mikor hívjon ─────────────────────────────────────────────── */}
      <section className="section-y-sm bg-surface">
        <div className="container-site grid gap-10 lg:grid-cols-[minmax(0,26rem)_1fr] lg:gap-16">
          <div>
            <Eyebrow>Mikor hívjon</Eyebrow>
            <Display as="h2" text="Ha *ezek közül* bármelyik igaz" size="lg" className="mt-5" />
          </div>
          <ul className="space-y-0 self-center">
            {adat.mikor.map((m, i) => (
              <li key={m}>
                <Reveal delay={i * 0.05}>
                  <p className="flex gap-4 border-b border-line py-4 text-[1.0625rem] text-text">
                    <span
                      aria-hidden="true"
                      className="tnum mt-1 shrink-0 font-mono text-[11px] text-flare-deep"
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {m}
                  </p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── 2. Mit tartalmaz ────────────────────────────────────────────── */}
      <section className="section-y bg-paper">
        <div className="container-site">
          <Eyebrow>Amit a munka tartalmaz</Eyebrow>
          <div className="mt-10 grid gap-x-12 gap-y-10 md:grid-cols-2">
            {adat.tartalom.map((t, i) => (
              <Reveal key={t.cim} delay={i * 0.06}>
                <div className="border-t-2 border-ink pt-5">
                  <h3 className="font-display text-xl font-bold">{t.cim}</h3>
                  <p className="mt-2.5 text-slate">{t.leiras}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── 3. Árak ─────────────────────────────────────────────────────── */}
      <section className="section-y bg-ink text-paper">
        <div className="container-site">
          <div className="max-w-3xl">
            <Eyebrow tone="onDark" variant="rule">
              Tájékoztató árak
            </Eyebrow>
            <Display as="h2" text={arCim} size="lg" className="mt-5 text-paper" />
          </div>

          {/* Leíráslista, nem táblázat.

              Táblázatként az árat egy `min-width` tartotta olvashatóan, ami
              375px-en azt jelentette, hogy a munka neve látszik és az ÁR
              kicsúszik a vízszintes görgetőbe — pont az az adat, amiért az
              egész oldal létezik. Így a két érték egymás alá kerül a
              telefonon, és egy sorba rendeződik szélesebb kijelzőn. */}
          <dl className="mt-10 border-t border-ink-line">
            {adat.arak.map((a) => (
              <div
                key={a.munka}
                className="flex flex-col gap-1 border-b border-ink-line/60 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
              >
                <dt className="text-[0.9375rem] font-semibold text-paper">
                  {a.munka}
                  {a.megjegyzes && (
                    <span className="mt-0.5 block text-[0.8125rem] font-normal text-mist">
                      {a.megjegyzes}
                    </span>
                  )}
                </dt>
                <dd className="tnum shrink-0 font-mono text-[0.9375rem] text-flare sm:text-right">
                  {a.ar}
                </dd>
              </div>
            ))}
          </dl>

          <p className="mt-6 max-w-2xl text-[0.9375rem] text-mist">{adat.arMegjegyzes}</p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <PillButton
              href={kontakt.telefonHref}
              size="lg"
              icon={<Phone size={14} strokeWidth={2.75} />}
              className="tnum"
            >
              {kontakt.telefon}
            </PillButton>
            <PillButton
              href="/arkalkulator"
              size="lg"
              variant="ghostDark"
              icon={<ArrowRight size={14} strokeWidth={2.75} />}
            >
              Kiszámolom a saját munkámat
            </PillButton>
          </div>
        </div>
      </section>
    </>
  );
}
