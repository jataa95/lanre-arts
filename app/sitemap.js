import { site, works, journal } from "@/data/site";

export default function sitemap() {
  const paths = ["", "/works", "/journal", "/about", "/contact", ...works.map((w) => `/works/${w.slug}`), ...journal.map((p) => `/journal/${p.slug}`)];
  return paths.map((p) => ({ url: `${site.url}${p}` }));
}
