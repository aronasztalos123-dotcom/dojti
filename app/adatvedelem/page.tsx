import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import { kontakt } from "@/data/kontakt";

export const metadata: Metadata = {
  title: "Adatvédelmi tájékoztató",
  robots: { index: false, follow: true },
};

/*
  Required once the quote form is live — it collects personal data, so GDPR
  applies. Keep it short and true. TODO: have the client confirm the retention
  period and any processors (email provider, analytics) before launch.
*/
export default function Adatvedelem() {
  return (
    <>
      <PageHero eyebrow="Jogi" cim="Adatvédelmi tájékoztató" />
      <section className="section-y">
        <div className="container-site max-w-3xl space-y-6 text-slate">
          <p>
            <strong className="text-ink">Adatkezelő:</strong> {kontakt.cegTeljes},{" "}
            {kontakt.cim}. Adószám: {kontakt.adoszam}.
          </p>
          <h2 className="pt-4 font-display text-xl font-bold text-ink">
            Milyen adatokat kezelünk?
          </h2>
          <p>
            Az árajánlatkérő űrlapon megadott név, telefonszám, e-mail cím,
            település és az üzenet szövege. Ezeket kizárólag az árajánlat
            elkészítéséhez és a kapcsolatfelvételhez használjuk.
          </p>
          <h2 className="pt-4 font-display text-xl font-bold text-ink">
            Meddig őrizzük?
          </h2>
          {/* TODO(ügyfél): megerősíteni az őrzési időt és a felhasznált
              adatfeldolgozókat (e-mail szolgáltató, tárhely) élesítés előtt. */}
          <p>
            A megkereséstől számított egy évig, hogy egy visszatérő kérdésnél a
            korábbi ajánlat előkereshető legyen. Ezután töröljük.
          </p>
          <h2 className="pt-4 font-display text-xl font-bold text-ink">Jogai</h2>
          <p>
            Kérheti adatai törlését, helyesbítését vagy a kezelés korlátozását a{" "}
            <a
              href={kontakt.emailHref}
              className="-my-2 inline-flex min-h-11 items-center py-2 font-semibold text-flare-deep"
            >
              {kontakt.email}
            </a>{" "}
            címen.
          </p>
        </div>
      </section>
    </>
  );
}
