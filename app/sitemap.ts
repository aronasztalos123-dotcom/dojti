import type { MetadataRoute } from "next";
import { site } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const utak = [
    "",
    "/szolgaltatasok",
    "/dugulaselharitas",
    "/klimaszereles",
    "/galeria",
    "/arkalkulator",
    "/kapcsolat",
    "/adatvedelem",
    "/impresszum",
  ];
  return utak.map((u) => ({
    url: `${site.domain}${u}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    /* A két SEO-aloldal a fő belépő a keresésből — a szolgáltatásoldalnál is
       fontosabbak, ezért kapnak magasabb prioritást. */
    priority: u === "" ? 1 : u === "/adatvedelem" || u === "/impresszum" ? 0.3 : u === "/dugulaselharitas" || u === "/klimaszereles" ? 0.9 : 0.8,
  }));
}
