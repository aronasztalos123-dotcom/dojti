"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";
import { kontakt } from "@/data/kontakt";
import { menu } from "@/data/site";
import PillButton from "@/components/ui/PillButton";
import { EASE } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";

/*
  N2 · balanced product bar. Transparent over the hero photograph, then frosts
  into ink once you leave the fold — so the nav never fights the headline for
  attention in the first screen.
*/
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const reduce = useReducedMotion();
  const pathname = usePathname();

  // Only the homepage has a dark photographic fold to sit over.
  const overHero = pathname === "/";

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const transparent = overHero && !solid && !open;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500 ease-out",
        transparent
          ? "border-b border-transparent bg-transparent"
          /* No backdrop-blur while the drawer is open. backdrop-filter makes
             this header a containing block for its `fixed` descendants, so the
             drawer's bottom-0 resolves to the bottom of the 80px header and the
             menu collapses to a sliver. Only visible on a real phone. */
          : open
            ? "border-b border-ink-line bg-ink"
            : "border-b border-ink-line bg-ink/85 backdrop-blur-xl",
      )}
    >
      <div className="container-site flex h-20 items-center justify-between gap-6">
        <Link
          href="/"
          aria-label={`${kontakt.ceg} – kezdőlap`}
          className="flex min-h-11 items-center gap-3"
        >
          {/* LOGÓ — a wordmarkból: a D-ben egy vízcsepp, a T-ben egy gázláng.
              Mindkettő flare-ben. A láng NEM kapja meg a signal sárgát: az
              kizárólag az ügyeleti sávé, különben elveszti a jelentését. */}
          <svg
            aria-hidden="true"
            viewBox="0 0 34 30"
            className="h-8 w-9 shrink-0 text-flare"
            fill="none"
          >
            {/* vízcsepp — kitöltve */}
            <path
              d="M10 3.5c3.4 4 5.6 6.9 5.6 9.6a5.6 5.6 0 1 1-11.2 0C4.4 10.4 6.6 7.5 10 3.5Z"
              fill="currentColor"
            />
            {/* gázláng — kontúrban, hogy a kettő ne olvadjon össze */}
            <path
              d="M25 3.5c-3.4 4-5.6 6.9-5.6 9.6a5.6 5.6 0 0 0 11.2 0c0-2.7-2.2-5.6-5.6-9.6Z"
              stroke="currentColor"
              strokeWidth="1.6"
            />
            {/* a vezeték, amin ülnek */}
            <path d="M2 25.5h30" stroke="currentColor" strokeWidth="1.6" opacity="0.5" />
          </svg>
          <span className="leading-none">
            {/* A valódi logó lockupja: DOJ-TI nagyban, alatta ritkított
                kiskapitálisban az ÉPÜLETGÉPÉSZET KFT. Egy sorba írva a teljes
                név tördelt az öttételes navigáció mellett. */}
            <span className="block font-display text-[1.125rem] font-extrabold tracking-tight whitespace-nowrap text-paper">
              DOJ-TI
            </span>
            <span className="mt-1 block font-mono text-[9px] uppercase tracking-[0.24em] whitespace-nowrap text-mist">
              Épületgépészet Kft.
            </span>
          </span>
        </Link>

        <nav aria-label="Főnavigáció" className="hidden items-center gap-8 lg:flex">
          {menu.map((m) => (
            <Link
              key={m.href}
              href={m.href}
              className={cn(
                "relative py-1 text-sm font-semibold whitespace-nowrap transition-colors duration-200",
                pathname === m.href ? "text-paper" : "text-mist hover:text-paper",
              )}
            >
              {m.cimke}
              {pathname === m.href && (
                <motion.span
                  layoutId="nav-underline"
                  className="absolute inset-x-0 -bottom-0.5 h-px bg-flare"
                  transition={{ duration: reduce ? 0 : 0.4, ease: EASE }}
                />
              )}
            </Link>
          ))}
        </nav>

        <div className="flex min-h-11 items-center gap-3">
          <a
            href={kontakt.telefonHref}
            className="hidden items-center gap-2 text-sm font-bold whitespace-nowrap text-paper transition-colors duration-200 hover:text-flare sm:flex"
          >
            <Phone size={15} strokeWidth={2.5} aria-hidden="true" />
            <span className="tnum">{kontakt.telefon}</span>
          </a>
          <PillButton href="/kapcsolat" className="hidden lg:inline-flex">
            Árajánlat
          </PillButton>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Menü bezárása" : "Menü megnyitása"}
            aria-expanded={open}
            className="grid size-11 place-items-center text-paper lg:hidden"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            aria-label="Mobil menü"
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: -12 }}
            animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: reduce ? 0.15 : 0.32, ease: EASE }}
            className="fixed inset-x-0 top-20 bottom-0 overflow-y-auto border-t border-ink-line bg-ink px-5 py-8 lg:hidden"
          >
            {menu.map((m, i) => (
              <motion.div
                key={m.href}
                initial={reduce ? undefined : { opacity: 0, y: 14 }}
                animate={reduce ? undefined : { opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.05 + i * 0.05, ease: EASE }}
              >
                <Link
                  href={m.href}
                  className="flex min-h-14 items-baseline gap-4 border-b border-ink-line py-4 font-display text-2xl font-bold text-paper"
                >
                  <span className="tnum font-mono text-[11px] text-flare">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {m.cimke}
                </Link>
              </motion.div>
            ))}
            <div className="mt-8 flex flex-col gap-3">
              <PillButton href={kontakt.telefonHref} size="lg" icon={<Phone size={14} strokeWidth={2.75} />}>
                {kontakt.telefon}
              </PillButton>
              <PillButton href="/kapcsolat" size="lg" variant="ghostDark">
                Árajánlatot kérek
              </PillButton>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
