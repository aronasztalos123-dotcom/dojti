import Hero from "@/components/sections/Hero";
import Stakes from "@/components/sections/Stakes";
import Services from "@/components/sections/Services";
import Process from "@/components/sections/Process";
import Velemenyek from "@/components/sections/Velemenyek";
import GalleryPreview from "@/components/sections/GalleryPreview";
import CtaClose from "@/components/sections/CtaClose";

/*
  Macrostructure: Gallery Grid (the work is the pitch) with F1 alternating
  bands carrying the services.

  Narrative arc, one beat per section:
    Hero      hook    — what trade, where, since when, and five real jobs
    Stakes    problem — what goes wrong with the wrong contractor, answered
    Services  solution— four bands, each with a real photo and a real price
    Process   how     — the job has a defined sequence and a defined end
    Velemenyek proof  — three real Google reviews, quoted verbatim
    Gallery   proof   — the work, at scale
    CtaClose  close   — one line, one action

  Surface rhythm — never two darks adjacent, never three lights in a row:
    ink → surface → paper → ink → paper → surface → ink

  Velemenyek sits AFTER Process, not before. Placed between Stakes and Services
  it would have made three light bands in a row; after the dark Process band it
  keeps the alternation intact.
*/
export default function Home() {
  return (
    <>
      <Hero />
      <Stakes />
      <Services />
      <Process />
      <Velemenyek />
      <GalleryPreview />
      <CtaClose />
    </>
  );
}
