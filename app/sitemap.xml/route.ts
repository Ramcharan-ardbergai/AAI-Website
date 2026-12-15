import { industries, industryAnchor, pageRail } from "@/lib/version2-content";

const siteUrl = "https://ardbergai.com";
const pages = [
  { path: "/", changeFrequency: "weekly", priority: "1.0" },
  ...pageRail.map(({ id }) => ({
    path: `/#${id}`,
    changeFrequency: "monthly",
    priority: "0.6",
  })),
  ...industries.items.map(({ title }) => ({
    path: `/#${industryAnchor(title)}`,
    changeFrequency: "monthly",
    priority: "0.6",
  })),
];

export function GET() {
  const urls = pages
    .map(
      ({ path, changeFrequency, priority }) =>
        `  <url><loc>${new URL(path, siteUrl).href}</loc><changefreq>${changeFrequency}</changefreq><priority>${priority}</priority></url>`,
    )
    .join("\n");

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`,
    {
      headers: {
        "Content-Type": "application/xml; charset=utf-8",
      },
    },
  );
}
