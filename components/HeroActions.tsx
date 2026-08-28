import { Phone, ArrowRight } from "lucide-react";
import PillButton from "@/components/ui/PillButton";
import { kontakt } from "@/data/kontakt";

/*
  A két SEO-aloldal fejlécének akciósora.

  A /szolgaltatasok és a /kapcsolat fejléce szándékosan üres marad: oda a
  keresésből érkező látogató már döntéssel jön. A duguláselhárítás-oldalra
  viszont pánikban érkezik, és a telefonszámnak az első képernyőn kell lennie —
  ha lejjebb kell érte görgetnie, addigra visszalépett a találati listára.
*/
export default function HeroActions({ surgos = false }: { surgos?: boolean }) {
  return (
    <div className="flex flex-col gap-4">
      {surgos && (
        <p className="flex items-center gap-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-signal">
          <span aria-hidden="true" className="size-2 rounded-full bg-signal" />
          Éjjel-nappal hívható ügyelet
        </p>
      )}
      <div className="flex flex-col gap-3 sm:flex-row">
        <PillButton
          href={kontakt.telefonHref}
          size="lg"
          icon={<Phone size={14} strokeWidth={2.75} />}
          className="tnum"
        >
          {kontakt.telefon}
        </PillButton>
        <PillButton
          href="/kapcsolat#ajanlatkeres"
          size="lg"
          variant="ghostDark"
          icon={<ArrowRight size={14} strokeWidth={2.75} />}
        >
          Árajánlatot kérek
        </PillButton>
      </div>
    </div>
  );
}
