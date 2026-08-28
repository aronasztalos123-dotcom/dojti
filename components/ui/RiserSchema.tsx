"use client";

import { useReducedMotion } from "framer-motion";

/*
  ══════════════════════════════════════════════════════════════════════════
  A SZIGNATÚRA — a gerincvezeték.
  ══════════════════════════════════════════════════════════════════════════

  A sablon herója egy fotóra épül. Ennek az ügyfélnek nincs fotója, és stockot
  nem teszünk a helyére: egy vásárolt szerszámos kép pontosan azt üzeni, hogy
  nincs mit mutatni.

  Helyette egy rajz. Épületgépészet az, amit a falban nem lát: a felszálló
  vezeték, a leágazások, a visszatérő ág. Ez a rajz nyíltan rajz — semmilyen
  állítást nem tesz arról, hogy ez az ő munkájuk, amit egy fotó megtenne.

  A csomópontokon lassan araszoló szaggatott vonal az áramlás. Ez az egyetlen
  ambient animáció az oldalon, és `prefers-reduced-motion` alatt megáll.

  Tisztán dekoratív: aria-hidden, nem kap fókuszt, semmit nem közöl, ami
  máshonnan ne derülne ki.
*/
export default function RiserSchema({ className }: { className?: string }) {
  const reduce = useReducedMotion();

  /* Két függőleges gerinc, közöttük szintenkénti leágazások. A számok
     szándékosan „kerekek": ez szerelési vázlat, nem műszaki rajz. */
  const szintek = [176, 296, 416, 536, 656];

  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 900 760"
      preserveAspectRatio="xMidYMid slice"
      className={className}
    >
      <defs>
        {/* Halvány modulháló — a rajzlap, nem kerítés. */}
        <pattern id="rs-grid" width="40" height="40" patternUnits="userSpaceOnUse">
          <path
            d="M40 0H0V40"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            opacity="0.12"
          />
        </pattern>
        <linearGradient id="rs-fade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="white" stopOpacity="0" />
          <stop offset="0.35" stopColor="white" stopOpacity="1" />
          <stop offset="1" stopColor="white" stopOpacity="0.15" />
        </linearGradient>
        <mask id="rs-mask">
          <rect width="900" height="760" fill="url(#rs-fade)" />
        </mask>
      </defs>

      <g mask="url(#rs-mask)">
        <rect width="900" height="760" fill="url(#rs-grid)" className="text-steel" />

        <g
          fill="none"
          strokeLinecap="square"
          className="text-flare"
          stroke="currentColor"
        >
          {/* Felszálló gerinc — hidegvíz */}
          <path d="M300 40 V720" strokeWidth="3" opacity="0.55" />
          {/* Visszatérő ág — fűtés */}
          <path d="M620 40 V720" strokeWidth="3" opacity="0.3" />

          {/* Szintenkénti leágazások, váltakozó irányban, egy-egy
              derékszögű kitéréssel — ahogy egy vezeték kikerül egy födémet. */}
          {szintek.map((y, i) => {
            const jobbra = i % 2 === 0;
            const d = jobbra
              ? `M300 ${y} H470 V${y - 34} H620`
              : `M620 ${y} H470 V${y + 34} H300`;
            return (
              <g key={y}>
                <path d={d} strokeWidth="2" opacity="0.42" />
                {/* Csomópont — ahol a leágazás elhagyja a gerincet */}
                <circle
                  cx={jobbra ? 300 : 620}
                  cy={y}
                  r="5.5"
                  fill="currentColor"
                  opacity="0.85"
                />
                <rect
                  x={470 - 7}
                  y={(jobbra ? y - 34 : y + 34) - 7}
                  width="14"
                  height="14"
                  strokeWidth="2"
                  opacity="0.6"
                />
                {/* Az áramlás. Egyetlen mozgó elem az egész rajzon. */}
                {!reduce && (
                  <path
                    d={d}
                    strokeWidth="2.5"
                    strokeDasharray="10 210"
                    opacity="0.95"
                  >
                    <animate
                      attributeName="stroke-dashoffset"
                      from="220"
                      to="0"
                      dur={`${5 + i * 0.8}s`}
                      repeatCount="indefinite"
                    />
                  </path>
                )}
              </g>
            );
          })}

          {/* Két berendezés a jobb szélen: egy radiátor és egy leeresztő —
              ez mondja meg, hogy ez épületgépészet és nem áramköri rajz. */}
          <g strokeWidth="2" opacity="0.5">
            <rect x="700" y="238" width="86" height="52" />
            <path d="M718 238 V290 M736 238 V290 M754 238 V290 M772 238 V290" />
            <path d="M620 264 H700" />
          </g>
          <g strokeWidth="2" opacity="0.45">
            <path d="M300 592 H196 V648" />
            <path d="M176 648 H216 L206 690 H186 Z" />
          </g>
        </g>
      </g>
    </svg>
  );
}
