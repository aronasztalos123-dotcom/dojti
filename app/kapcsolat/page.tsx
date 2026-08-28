import type { Metadata } from "next";
import { Phone, Mail, MapPin, User, Clock } from "lucide-react";
import PageHero from "@/components/PageHero";
import QuoteForm from "@/components/QuoteForm";
import { kontakt } from "@/data/kontakt";
import { szovegek } from "@/data/szovegek";

export const metadata: Metadata = {
  title: "Kapcsolat",
  description: szovegek.oldalak.kapcsolat.lede,
};

export default function Kapcsolat() {
  const sorok = [
    { Ikon: User,   cimke: "Kapcsolattartó", ertek: kontakt.nev },
    { Ikon: Phone,  cimke: "Telefon",  ertek: kontakt.telefon, href: kontakt.telefonHref },
    { Ikon: Mail,   cimke: "E-mail",   ertek: kontakt.email,   href: kontakt.emailHref },
    { Ikon: Clock,  cimke: "Nyitvatartás", ertek: kontakt.nyitvatartas },
    { Ikon: MapPin, cimke: "Székhely", ertek: kontakt.cim },
  ];

  return (
    <>
      <PageHero
        eyebrow={szovegek.oldalak.kapcsolat.eyebrow}
        cim={szovegek.oldalak.kapcsolat.cim}
        lead={szovegek.oldalak.kapcsolat.lede}
      />

      <section className="section-y">
        <div className="container-site grid gap-14 lg:grid-cols-[1fr_380px] lg:items-start">
          <div id="ajanlatkeres" className="scroll-mt-28">
            <h2 className="font-display text-2xl font-bold">Árajánlatkérés</h2>
            <p className="mt-2 text-slate">
              A csillaggal jelölt mezők kitöltése kötelező.
            </p>
            <div className="mt-8">
              <QuoteForm />
            </div>
          </div>

          <aside className="rounded-card border border-line bg-surface p-7">
            <ul className="space-y-5">
              {sorok.map(({ Ikon, cimke, ertek, href }) => (
                <li key={cimke} className="flex gap-4">
                  <Ikon size={18} className="mt-1 shrink-0 text-flare-deep" aria-hidden="true" />
                  <div>
                    <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-slate">
                      {cimke}
                    </span>
                    {href ? (
                      <a
                        href={href}
                        /* -my-2 py-2 gets the link to a 44px tap target without
                           opening a gap in the list rhythm. */
                        className="-my-2 inline-flex min-h-11 items-center py-2 font-semibold hover:text-flare-deep"
                      >
                        {ertek}
                      </a>
                    ) : (
                      <span className="font-semibold">{ertek}</span>
                    )}
                  </div>
                </li>
              ))}
            </ul>

            {/* Cégadatok — the trust signal in this market. */}
            <div className="mt-7 border-t border-line pt-5 font-mono text-[11px] leading-relaxed text-slate">
              <p className="font-semibold text-ink">{kontakt.cegTeljes}</p>
              <p className="mt-2">Adószám: {kontakt.adoszam}</p>
              <p>Cégjegyzékszám: {kontakt.cegjegyzekszam}</p>
              <p>Fő tevékenység: {kontakt.teaor}</p>
            </div>

            <a
              href={kontakt.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex min-h-11 items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-flare-deep"
            >
              Facebook-oldalunk
            </a>
          </aside>
        </div>
      </section>

      {/* ── Térkép ──────────────────────────────────────────────────────────
          Kulcs nélküli Google-beágyazás a székhely koordinátájára. A
          `loading="lazy"` miatt csak akkor tölt, ha a látogató idáig görget —
          egy telefonos sürgősségi hívásnál soha nem fog. */}
      <section className="border-t border-line bg-surface">
        <div className="container-site py-12">
          <h2 className="font-mono text-[11px] uppercase tracking-[0.2em] text-slate">
            Székhelyünk
          </h2>
          <p className="mt-2 font-display text-xl font-bold">{kontakt.cim}</p>
          <p className="mt-2 max-w-xl text-sm text-slate">
            A munkát a helyszínen végezzük, a székhely nem ügyfélfogadásra
            szolgál. Kérjük, előre egyeztessen telefonon.
          </p>
          <div className="mt-6 overflow-hidden rounded-card border border-line bg-paper">
            <iframe
              title={`${kontakt.ceg}, ${kontakt.cim} a térképen`}
              src={`https://maps.google.com/maps?q=${kontakt.terkep.lat},${kontakt.terkep.lng}&z=15&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="block h-[320px] w-full border-0 md:h-[420px]"
            />
          </div>
        </div>
      </section>
    </>
  );
}
