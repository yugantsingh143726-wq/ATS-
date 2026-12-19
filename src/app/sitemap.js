import { stays } from "../data/stays";
import { places } from "../data/explore";
import { allItems } from "../data/menu";

const BASE = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export default function sitemap() {
  const pages = ["", "/cafe", "/stays", "/explore", "/contact", "/book"].map(
    (path) => ({ url: `${BASE}${path}` })
  );

  return [
    ...pages,
    ...stays.map((s) => ({ url: `${BASE}/stays/${s.slug}` })),
    ...places.map((p) => ({ url: `${BASE}/explore/${p.slug}` })),
    ...allItems.map((i) => ({ url: `${BASE}/menu/${i.slug}` })),
  ];
}