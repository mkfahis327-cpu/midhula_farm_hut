import { readFile } from "node:fs/promises";

const fishSource = await readFile(new URL("../src/data/fish.ts", import.meta.url), "utf8");
const htmlSource = await readFile(new URL("../index.html", import.meta.url), "utf8");
const appSource = await readFile(new URL("../src/App.tsx", import.meta.url), "utf8");

const errors = [];
const blocks = [...fishSource.matchAll(/\{\s*id:\s*(\d+),([\s\S]*?)\n\s*\},/g)];
const ids = blocks.map(([, id]) => Number(id));
if (blocks.length !== 8) errors.push(`Expected 8 catalogue entries, found ${blocks.length}.`);
if (new Set(ids).size !== ids.length) errors.push("Catalogue IDs must be unique.");

for (const [index, [, id, body]] of blocks.entries()) {
  const required = ["name", "category", "description", "image", "imageIsIllustrative", "tag", "price", "availability"];
  for (const field of required) {
    if (!new RegExp(`\\b${field}\\s*:`).test(body)) errors.push(`Product ${id} is missing ${field}.`);
  }
  for (const field of ["name", "category", "description", "image", "tag", "price"]) {
    if (!new RegExp(`${field}:\\s*"[^"]{2,}"`).test(body)) errors.push(`Product ${id} has an empty or invalid ${field}.`);
  }
  const image = body.match(/image:\s*"([^"]+)"/)?.[1];
  if (image && !image.startsWith("https://")) errors.push(`Product ${id} image must use HTTPS.`);
  if (!/availability:\s*"(Enquire|Limited|Currently unavailable)"/.test(body)) errors.push(`Product ${id} has an unsupported availability value.`);
  if (/imageIsIllustrative:\s*false/.test(body)) {
    errors.push(`Product ${id} is marked as a verified farm photo; confirm that an approved specimen photo is supplied before using false.`);
  }
}

const requiredBusinessDetails = [
  ["business name", "Midhula Farm Hut"],
  ["primary phone", "+91 81291 20437"],
  ["business email", "midhulafarmhut@gmail.com"],
  ["Instagram", "https://www.instagram.com/midhula_farm_hut/"],
  ["YouTube", "https://www.youtube.com/@Midhula_Farm_Hut"],
];
for (const [label, value] of requiredBusinessDetails) {
  if (!htmlSource.includes(value) && !appSource.includes(value)) errors.push(`Missing ${label} in site metadata or app.`);
}
if (!htmlSource.includes('"@type": "LocalBusiness"')) errors.push("LocalBusiness structured data is missing.");
if (!appSource.includes("imageIsIllustrative")) errors.push("Catalogue image transparency indicator is missing.");
if (!appSource.includes("wa.me/")) errors.push("WhatsApp enquiry integration is missing.");

if (errors.length) {
  console.error("Content validation failed:");
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}
console.log(`Content validation passed: ${blocks.length} catalogue entries, unique IDs, required fields, image transparency, business metadata and enquiry integration.`);
