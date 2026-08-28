import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import { kontakt } from "@/data/kontakt";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Impresszum",
  robots: { index: false, follow: true },
};

/*
  Az elektronikus kereskedelmi törvény (2001. évi CVIII.) 4. §-a szerinti
  kötelező tájékoztatás. Minden mező a cégjegyzékből vagy a cég saját korábbi
  oldaláról jön — kitalált adat egy sincs benne, mert pont ez az az oldal,
  ahol egy téves szám a legtöbbet ártana.
*/
export default function Impresszum() {
  const sorok: { cimke: string; ertek: string; href?: string }[] = [
    { cimke: "Cégnév", ertek: kontakt.cegTeljes },
    { cimke: "Rövidített név", ertek: kontakt.ceg },
    { cimke: "Székhely", ertek: kontakt.cim },
    { cimke: "Ügyvezető", ertek: kontakt.nev },
    { cimke: "Adószám", ertek: kontakt.adoszam },
    { cimke: "Cégjegyzékszám", ertek: kontakt.cegjegyzekszam },
    { cimke: "Fő tevékenység", ertek: kontakt.teaor },
    { cimke: "Alapítás", ertek: `${kontakt.alapitas}` },
    { cimke: "Telefon", ertek: kontakt.telefon, href: kontakt.telefonHref },
    { cimke: "E-mail", ertek: kontakt.email, href: kontakt.emailHref },
    { cimke: "Weboldal", ertek: site.domain, href: site.domain },
  ];

  return (
    <>
      <PageHero eyebrow="Jogi" cim="Impresszum" />
      <section className="section-y">
        <div className="container-site max-w-3xl">
          <dl className="divide-y divide-line border-y border-line">
            {sorok.map((s) => (
              <div key={s.cimke} className="grid gap-1 py-4 sm:grid-cols-[13rem_1fr] sm:gap-6">
                <dt className="font-mono text-[11px] uppercase tracking-[0.18em] text-slate">
                  {s.cimke}
                </dt>
                <dd className="text-[0.9375rem] font-medium">
                  {s.href ? (
                    <a
                      href={s.href}
                      className="-my-2 inline-flex min-h-11 items-center py-2 text-flare-deep"
                    >
                      {s.ertek}
                    </a>
                  ) : (
                    s.ertek
                  )}
                </dd>
              </div>
            ))}
          </dl>

          <p className="mt-8 text-sm text-slate">
            A tárhelyszolgáltató adatai a weboldal élesítésekor kerülnek ide.
          </p>
        </div>
      </section>
    </>
  );
}
