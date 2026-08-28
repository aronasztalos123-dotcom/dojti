import { Star } from "lucide-react";
import Eyebrow from "@/components/ui/Eyebrow";
import Display from "@/components/ui/Display";
import Reveal from "@/components/ui/Reveal";
import { velemenyek, ertekeles } from "@/data/referenciak";
import { kontakt } from "@/data/kontakt";

/*
  A vélemények szekció, paper sávon — a Process (ink) és a Galéria (surface)
  között, hogy a világos sávokból ne legyen három egymás után.

  A sablon szabálya az, hogy kitalált vélemény nincs. Ez mind a három valódi, a
  Google cégprofilról, szó szerint. Épp ezért nincs alájuk név és arckép
  találva: annyit tudunk róluk, amennyi ki van írva, és annyit is állítunk.

  Három rövid mondat. Nem tesszük hosszabbá és nem szépítjük — a rövidség és a
  nyersesség pont az, amitől valódinak látszanak.
*/
export default function Velemenyek() {
  return (
    <section className="section-y bg-paper">
      <div className="container-site">
        <div className="max-w-3xl">
          <Eyebrow>Vélemények</Eyebrow>
          <Display
            as="h2"
            text="Amit *az ügyfelek* írtak"
            size="lg"
            className="mt-5"
          />
        </div>

        {/* Az értékelés maga is adat: a mono és a tabular számok ide valók. */}
        <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 border-y border-line py-4">
          <span aria-hidden="true" className="flex gap-1 text-flare-deep">
            {Array.from({ length: 5 }, (_, i) => (
              <Star key={i} size={16} fill="currentColor" strokeWidth={0} />
            ))}
          </span>
          <p className="tnum font-mono text-[11px] uppercase tracking-[0.18em] text-slate">
            {ertekeles.atlag} / 5 · {ertekeles.darab} Google-vélemény
          </p>
        </div>

        <ul className="mt-10 grid gap-6 md:grid-cols-3">
          {velemenyek.map((v, i) => (
            <li key={v.szoveg} className="flex">
              <Reveal delay={i * 0.08} className="flex w-full">
                <blockquote className="flex w-full flex-col justify-between border-t-2 border-flare-deep bg-surface p-6">
                  <p className="font-display text-lg leading-snug font-medium text-text">
                    „{v.szoveg}"
                  </p>
                  <footer className="mt-6 font-mono text-[10px] uppercase tracking-[0.18em] text-slate">
                    {v.forras}
                  </footer>
                </blockquote>
              </Reveal>
            </li>
          ))}
        </ul>

        <p className="mt-8 text-sm text-slate">
          A véleményeket a {kontakt.ceg} Google cégprofiljáról idézzük, szó
          szerint, rövidítés nélkül.
        </p>
      </div>
    </section>
  );
}
