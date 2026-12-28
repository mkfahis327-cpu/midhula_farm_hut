import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const distDir = path.resolve("dist");
const siteUrlInput = process.env.SITE_URL?.trim();

if (!siteUrlInput) {
  console.log("SITE_URL is not set; skipping canonical URL and sitemap generation.");
  process.exit(0);
}

let siteUrl;
try {
  siteUrl = new URL(siteUrlInput);
} catch {
  throw new Error("SITE_URL must be a valid absolute HTTPS URL, for example https://www.example.com");
}

if (siteUrl.protocol !== "https:") {
  throw new Error("SITE_URL must use HTTPS for production SEO output.");
}
if (siteUrl.pathname !== "/" || siteUrl.search || siteUrl.hash) {
  throw new Error("SITE_URL must be the site origin only, without a path, query or hash.");
}

const origin = siteUrl.origin;
const indexPath = path.join(distDir, "index.html");
let html = await readFile(indexPath, "utf8");

html = html.replace(/\s*<link rel="canonical" href="[^"]*"\s*\/?>/i, "");
html = html.replace(/\s*<meta property="og:url" content="[^"]*"\s*\/?>/i, "");
html = html.replace(
  "</head>",
  `    <link rel="canonical" href="${origin}/" />\n    <meta property="og:url" content="${origin}/" />\n  </head>`,
);
await writeFile(indexPath, html, "utf8");

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${origin}/</loc></url>\n</urlset>\n`;
await writeFile(path.join(distDir, "sitemap.xml"), sitemap, "utf8");

const robotsPath = path.join(distDir, "robots.txt");
let robots = "";
try {
  robots = await readFile(robotsPath, "utf8");
} catch {
  robots = "User-agent: *\nAllow: /\n";
}
robots = robots.replace(/^Sitemap:.*\n?/gim, "").trimEnd();
await writeFile(robotsPath, `${robots}\nSitemap: ${origin}/sitemap.xml\n`, "utf8");

console.log(`Generated canonical URL, Open Graph URL and sitemap for ${origin}`);
