import { Camera } from "lucide-react";
import { cn } from "@/lib/cn";

/**
 * The one image wrapper. Every photo on the site goes through it, so the whole
 * set shares one grade, one radius and one aspect discipline.
 *
 * A plain image tag, not next/image: demo builds hotlink the client's existing
 * photos and next/image would need every host whitelisted. Width/height are
 * explicit so nothing reflows as images land.
 */

/*
  THE EMPTY STATE MATTERS MORE THAN USUAL ON THIS BUILD.

  DOJ-TI has no work photos at all, so this component renders fourteen times on
  a site with zero images — six service bands and eight gallery tiles. A flat
  grey box with centre-set 10px type fourteen times reads as an unfinished site.

  So the empty slot is drawn as a reservation on a drawing: hatched ground, a
  corner tag, and the caption set as the shot to be taken. It looks deliberate,
  it stays honest (it never pretends to be a photograph), and the label doubles
  as the list of pictures to ask the client for.
*/
function EmptySlot({
  alt,
  ratio,
  className,
}: {
  alt: string;
  ratio: string;
  className?: string;
}) {
  return (
    <div
      style={{ aspectRatio: ratio }}
      className={cn(
        /* w-full matters: with only aspect-ratio set, a parent passing h-full
           makes the box derive its WIDTH from its height and overflow the
           column. */
        "relative w-full overflow-hidden border border-line bg-surface",
        className,
      )}
    >
      {/* 45° hatch. Low contrast on purpose — it is a texture on a drawing,
          not a pattern in its own right. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.55]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(45deg, var(--color-line) 0 1px, transparent 1px 11px)",
        }}
      />
      {/* Corner tag, top-left, like a drawing's revision mark.
          „Fotóhely", not „Fotó hiányzik": on a site with fourteen of these the
          second wording reads as a defect fourteen times. This one reads as a
          reserved slot, which is what it is, and the caption below says which
          shot belongs in it. */}
      <span
        aria-hidden="true"
        className="absolute left-0 top-0 bg-flare-deep px-2 py-1 font-mono text-[9px] font-semibold uppercase tracking-[0.18em] text-paper"
      >
        Fotóhely
      </span>
      <div className="absolute inset-0 grid place-items-center p-5">
        <span className="max-w-[22rem] text-center">
          <Camera
            size={20}
            strokeWidth={1.75}
            aria-hidden="true"
            className="mx-auto text-slate"
          />
          <span className="mt-3 block font-mono text-[10px] leading-relaxed uppercase tracking-[0.14em] text-slate">
            {alt}
          </span>
        </span>
      </div>
    </div>
  );
}

export default function Figure({
  src,
  alt,
  ratio = "4/3",
  priority = false,
  className,
  imgClassName,
}: {
  src?: string;
  alt: string;
  ratio?: string;
  priority?: boolean;
  className?: string;
  imgClassName?: string;
}) {
  if (!src) {
    return <EmptySlot alt={alt} ratio={ratio} className={className} />;
  }

  return (
    <div
      style={{ aspectRatio: ratio }}
      className={cn("w-full overflow-hidden bg-ink-raised", className)}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        className={cn(
          "graded size-full object-cover transition-transform duration-700 ease-out",
          imgClassName,
        )}
      />
    </div>
  );
}
