// Black Friday Deal Finder 2026 — main entry point
// Static site: open index.html in a browser. This script validates and
// summarises the deal data in deals.json, and can serve the site locally.
//
// Usage:
//   npx tsx main.ts            # validate deals.json and print summary
//   npx tsx main.ts --serve    # serve index.html on http://localhost:8080
import { readFileSync } from "node:fs";
import { createServer } from "node:http";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

export interface Deal {
  id: number;
  product: string;
  store: string;
  price: number;
  was: number;
  discountPct: number;
  link: string;
  why: string;
}

const dir = dirname(fileURLToPath(import.meta.url));

export function loadDeals(): Deal[] {
  const raw = readFileSync(join(dir, "deals.json"), "utf-8");
  return JSON.parse(raw) as Deal[];
}

export function validateDeals(deals: Deal[]): string[] {
  const errors: string[] = [];
  for (const d of deals) {
    const pct = Math.round((1 - d.price / d.was) * 100);
    if (Math.abs(pct - d.discountPct) > 1) {
      errors.push(`${d.product}: discount ${d.discountPct}% != recomputed ${pct}%`);
    }
    if (d.price >= d.was) errors.push(`${d.product}: price >= was price`);
    if (!d.link) errors.push(`${d.product}: missing store link`);
  }
  return errors;
}

export function summary(deals: Deal[]): string {
  const maxOff = Math.max(...deals.map((d) => d.discountPct));
  const maxSave = Math.max(...deals.map((d) => d.was - d.price));
  return `${deals.length} deals, max discount ${maxOff}%, max saving $${maxSave.toFixed(2)}`;
}

if (process.argv[1]?.endsWith("main.ts")) {
  const deals = loadDeals();
  const errors = validateDeals(deals);
  if (errors.length) {
    console.error("Validation failed:\n" + errors.join("\n"));
    process.exit(1);
  }
  console.log("All deals valid. " + summary(deals));
  if (process.argv.includes("--serve")) {
    const server = createServer((req, res) => {
      const file = req.url === "/" ? "index.html" : req.url!.slice(1);
      try {
        const body = readFileSync(join(dir, file));
        res.writeHead(200, { "Content-Type": file.endsWith(".json") ? "application/json" : "text/html" });
        res.end(body);
      } catch {
        res.writeHead(404);
        res.end("Not found");
      }
    });
    server.listen(8080, () => console.log("Serving at http://localhost:8080"));
  }
}
