import { cn } from "@/lib/cn";

/**
 * Section label. Three treatments so the same pill does not repeat down the
 * whole page — `rule` for dark bands, `mark` for light ones, `index` where the
 * section is one of a numbered run.
 */
export default function Eyebrow({
  children,
  tone = "onLight",
  variant = "mark",
  index,
  className,
}: {
  children: React.ReactNode;
  tone?: "onLight" | "onDark";
  variant?: "mark" | "rule" | "index";
  index?: string;
  className?: string;
}) {
  const base =
    "flex items-center gap-3 font-mono text-[11px] font-medium uppercase tracking-[0.22em]";
  // flare is not text-safe on white (2.29:1) — flare-deep is (7.45:1)
  const color = tone === "onDark" ? "text-steel" : "text-flare-deep";

  return (
    <p className={cn(base, color, className)}>
      {variant === "mark" && (
        <span
          aria-hidden="true"
          /* The mark is a fill, and a fill this small has to read as clearly as
             text does. flare is 2.29:1 on white; on light bands it has to be
             flare-deep, exactly like the label beside it. */
          className={cn(
            "h-2.5 w-2.5 shrink-0",
            tone === "onDark" ? "bg-flare" : "bg-flare-deep",
          )}
        />
      )}
      {variant === "rule" && (
        <span
          aria-hidden="true"
          className={cn(
            "h-px w-8 shrink-0",
            tone === "onDark" ? "bg-steel/70" : "bg-flare-deep/50",
          )}
        />
      )}
      {variant === "index" && index && (
        <span
          className={cn(
            "tnum shrink-0",
            tone === "onDark" ? "text-flare" : "text-flare-deep",
          )}
        >
          {index}
        </span>
      )}
      {children}
    </p>
  );
}
