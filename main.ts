import { readFileSync, existsSync } from "node:fs";
import { createServer } from "node:http";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));

type Deal = {
  product: string;
  store: string;
  salePrice: number;
  usualPrice: number;
  discountPercent: number;
  storeLink: string;
  category: string;
  checkedAt: string;
};

function loadDeals(): Deal[] {
  const raw = readFileSync(join(__dirname, "deals.json"), "utf-8");
  const deals = JSON.parse(raw) as Deal[];
  if (!Array.isArray(deals)) {
    throw new Error("deals.json must contain a JSON array");
  }
  return deals;
}

function validateDeals(deals: Deal[]): string[] {
  const problems: string[] = [];
  for (const deal of deals) {
    if (typeof deal.product !== "string" || deal.product.length === 0) {
      problems.push(`missing product name: ${JSON.stringify(deal)}`);
      continue;
    }
    if (!(deal.salePrice < deal.usualPrice)) {
      problems.push(`${deal.product}: sale price ${deal.salePrice} is not below usual price ${deal.usualPrice}`);
    }
    const computed = Math.round(
      ((deal.usualPrice - deal.salePrice) / deal.usualPrice) * 100
    );
    if (Math.abs(computed - deal.discountPercent) > 1) {
      problems.push(
        `${deal.product}: stated discount ${deal.discountPercent}% does not match computed ${computed}%`
      );
    }
    if (!deal.storeLink.startsWith("https://")) {
      problems.push(`${deal.product}: store link is not https: ${deal.storeLink}`);
    }
  }
  return problems;
}

function printSummary(deals: Deal[]): void {
  let maxDiscount = 0;
  let maxSaving = 0;
  let maxDiscountDeal = "";
  let maxSavingDeal = "";
  const byCategory = new Map<string, number>();
  for (const deal of deals) {
    const saving = deal.usualPrice - deal.salePrice;
    if (deal.discountPercent > maxDiscount) {
      maxDiscount = deal.discountPercent;
      maxDiscountDeal = deal.product;
    }
    if (saving > maxSaving) {
      maxSaving = saving;
      maxSavingDeal = deal.product;
    }
    byCategory.set(deal.category, (byCategory.get(deal.category) ?? 0) + 1);
  }
  console.log(`Black Friday Deal Finder — ${deals.length} deals checked 2026-11-28`);
  console.log(`Max discount: ${maxDiscount}% (${maxDiscountDeal})`);
  console.log(`Max saving: $${maxSaving.toFixed(2)} (${maxSavingDeal})`);
  for (const [category, count] of [...byCategory.entries()].sort()) {
    console.log(`  ${category}: ${count}`);
  }
}

function serve(): void {
  const indexPath = join(__dirname, "index.html");
  const server = createServer((req, res) => {
    if (req.url === "/" || req.url === "/index.html") {
      if (!existsSync(indexPath)) {
        res.writeHead(404, { "content-type": "text/plain" });
        res.end("index.html not found");
        return;
      }
      const html = readFileSync(indexPath, "utf-8");
      res.writeHead(200, { "content-type": "text/html; charset=utf-8" });
      res.end(html);
      return;
    }
    if (req.url === "/deals.json") {
      const data = readFileSync(join(__dirname, "deals.json"), "utf-8");
      res.writeHead(200, { "content-type": "application/json" });
      res.end(data);
      return;
    }
    res.writeHead(404, { "content-type": "text/plain" });
    res.end("not found");
  });
  server.listen(8080, () => {
    console.log("Serving Black Friday Deal Finder on http://localhost:8080");
  });
}

const deals = loadDeals();
const problems = validateDeals(deals);
if (problems.length > 0) {
  for (const problem of problems) {
    console.error(`INVALID: ${problem}`);
  }
  process.exit(1);
}
printSummary(deals);

if (process.argv.includes("--serve")) {
  serve();
}
