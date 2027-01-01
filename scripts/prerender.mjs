// Writes one HTML file per page, so every page has its own title and readable content without JavaScript.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { render, pages, SITE } from "../.ssr/entry-server.js";

const template = readFileSync("dist/index.html", "utf8");
const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

for (const page of [...pages, { path: "/404", title: "Page not found | TecoNico", description: "This page does not exist.", hidden: true }]) {
  const url = SITE + page.path;
  const head = [
    `<title>${esc(page.title)}</title>`,
    `<meta name="description" content="${esc(page.description)}" />`,
    page.hidden ? `<meta name="robots" content="noindex" />` : `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="TecoNico" />`,
    `<meta property="og:title" content="${esc(page.title)}" />`,
    `<meta property="og:description" content="${esc(page.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${SITE}/og.png" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
  ].join("\n    ");
  const html = template.replace("<!--head-->", () => head).replace("<!--app-->", () => render(page.path));
  const file = page.path === "/" ? "dist/index.html" : `dist${page.path}.html`;
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
}

writeFileSync("dist/sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  pages.map((p) => `  <url><loc>${SITE}${p.path}</loc></url>`).join("\n") + "\n</urlset>\n");
writeFileSync("dist/robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
rmSync(".ssr", { recursive: true, force: true });
console.log(`Prerendered ${pages.length + 1} pages`);
