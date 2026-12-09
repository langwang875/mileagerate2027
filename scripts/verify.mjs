/**
 * Real-browser verification for the static build.
 * Run: node scripts/verify.mjs [baseUrl]
 * Uses the Chromium headless shell downloaded to workspace/.chrome.
 */
import { chromium, devices } from "playwright";
import { mkdirSync, existsSync, readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const BASE = process.argv[2] || "http://127.0.0.1:4321";
const SHOTS = join(root, "screenshots");
mkdirSync(SHOTS, { recursive: true });

const EXEC = join(root, "..", ".chrome", "chrome-headless-shell-mac-x64", "chrome-headless-shell");
if (!existsSync(EXEC)) {
  console.error("missing chromium at", EXEC);
  process.exit(1);
}

const problems = [];
const results = [];

function check(name, actual, expected) {
  const pass = String(actual).trim() === String(expected).trim();
  results.push({ name, pass, actual, expected });
  if (!pass) problems.push(`${name}: got "${actual}", expected "${expected}"`);
}

const browser = await chromium.launch({ executablePath: EXEC, args: ["--no-sandbox", "--font-render-hinting=none"] });
const ctx = await browser.newContext({ ...devices["iPhone 13"], deviceScaleFactor: 2 });
const page = await ctx.newPage();

const consoleErrors = [];
page.on("console", (m) => {
  if (m.type() === "error") consoleErrors.push(m.text());
});
page.on("pageerror", (e) => consoleErrors.push("pageerror: " + e.message));

async function paint(url) {
  await page.goto(BASE + url, { waitUntil: "load" });
  return page.evaluate(
    () =>
      new Promise((resolve) => {
        let lcp = 0;
        try {
          new PerformanceObserver((l) => {
            for (const e of l.getEntries()) lcp = e.startTime;
          }).observe({ type: "largest-contentful-paint", buffered: true });
        } catch {}
        let cls = 0;
        try {
          new PerformanceObserver((l) => {
            for (const e of l.getEntries()) if (!e.hadRecentInput) cls += e.value;
          }).observe({ type: "layout-shift", buffered: true });
        } catch {}
        setTimeout(() => resolve({ lcp: Math.round(lcp), cls: Number(cls.toFixed(4)) }), 2200);
      }),
  );
}

const setNative = async (sel, value) => {
  await page.evaluate(
    ([s, v]) => {
      const el = document.querySelector(s);
      const proto = el instanceof HTMLSelectElement ? HTMLSelectElement.prototype : HTMLInputElement.prototype;
      const setter = Object.getOwnPropertyDescriptor(proto, "value").set;
      setter.call(el, v);
      el.dispatchEvent(new Event("input", { bubbles: true }));
      el.dispatchEvent(new Event("change", { bubbles: true }));
    },
    [sel, value],
  );
};

const metric = () => page.locator('[aria-live="polite"] p.text-4xl, [aria-live="polite"] p.text-5xl').first().innerText();

// ---------- 1. calculator ----------
const calcPaint = await paint("/mileage-deduction-calculator/");
await page.screenshot({ path: join(SHOTS, "mobile-calculator.png"), fullPage: false });

await setNative("#miles", "12400");
await page.waitForTimeout(250);
const deduction = await metric();
check("calc 12400 mi @76c deduction", deduction, "$9,424.00");

const savedText = await page.locator('[aria-live="polite"] p.text-xl').first().innerText();
check("calc tax saved at 22%", savedText, "$2,073.28");

// prior rate 72.5c
await setNative("#rate", "prior");
await page.waitForTimeout(250);
check("calc 12400 mi @72.5c deduction", await metric(), "$8,990.00");

// odometer mode, 100% business
await setNative("#rate", "current");
await page.getByRole("tab", { name: "Odometer readings" }).click();
await setNative("#odo-start", "42000");
await setNative("#odo-end", "58900");
await setNative("#share", "100");
await page.waitForTimeout(300);
check("calc odometer 42,000-58,900 @100%", await metric(), "$12,844.00");

// odometer with 50% business
await setNative("#share", "50");
await page.waitForTimeout(300);
check("calc odometer 50% business", await metric(), "$6,422.00");

// ---------- 2. reimbursement ----------
await paint("/mileage-reimbursement-calculator/");
await page.screenshot({ path: join(SHOTS, "mobile-reimbursement.png"), fullPage: false });
await setNative("#reimb-miles", "240");
await page.waitForTimeout(250);
check("reimb 240 mi business", await metric(), "$182.40");

await page.getByRole("button", { name: "Employer's own rate" }).click();
await setNative("#custom-rate", "65");
await page.waitForTimeout(250);
check("reimb 240 mi @65c custom", await metric(), "$156.00");

await page.getByRole("button", { name: "Charitable", exact: false }).click();
await page.waitForTimeout(250);
check("reimb 240 mi charity @14c", await metric(), "$33.60");

// ---------- 3. mileage log ----------
await paint("/mileage-log/");
await page.screenshot({ path: join(SHOTS, "mobile-log-empty.png"), fullPage: false });

async function addTrip(date, route, purpose, miles) {
  await setNative("#trip-date", date);
  await setNative("#trip-route", route);
  await setNative("#trip-purpose", purpose);
  await setNative("#trip-miles", miles);
  await page.getByRole("button", { name: "Add trip" }).click();
  await page.waitForTimeout(200);
}

await addTrip("2026-11-02", "Home to client site", "business", "12.4");
await addTrip("2026-11-03", "Client site to airport", "business", "31.6");
await addTrip("2026-11-04", "Clinic visit", "medical", "8");

const totalMiles = await page.locator("text=Total miles").locator("..").locator("p").nth(1).innerText();
check("log total miles (12.4+31.6+8)", totalMiles, "52");
const logDeduction = await page.locator("text=Business deduction").locator("..").locator("p").nth(1).innerText();
check("log business deduction 44 mi @76c", logDeduction, "$33.44");

const stored = await page.evaluate(() => localStorage.getItem("mileagerate2027.log.v1"));
check("log persisted to localStorage", JSON.parse(stored || "[]").length, 3);

// reload -> data must survive
await page.reload({ waitUntil: "load" });
await page.waitForTimeout(400);
const rowsAfterReload = await page.locator("table").first().locator("tbody tr").count();
check("log rows after reload", rowsAfterReload, 3);

// CSV download
const [download] = await Promise.all([
  page.waitForEvent("download"),
  page.getByRole("button", { name: "Download CSV" }).click(),
]);
const csvPath = join(SHOTS, "downloaded-log.csv");
await download.saveAs(csvPath);
const csv = readFileSync(csvPath, "utf8");
const csvLines = csv.trim().split(/\r?\n/);
check("csv row count (header + 3 trips + total)", csvLines.length, 5);
check("csv contains route", csv.includes("Client site to airport"), true);
check("csv total row", csvLines[csvLines.length - 1].includes("TOTAL"), true);

await page.screenshot({ path: join(SHOTS, "mobile-log-filled.png"), fullPage: true });

// ---------- 3b. mobile menu (native details, no JS) ----------
await paint("/");
const menuHiddenBefore = await page.locator('nav[aria-label="Mobile"]').isVisible();
await page.locator("summary").first().click();
await page.waitForTimeout(150);
const menuVisibleAfter = await page.locator('nav[aria-label="Mobile"]').isVisible();
check("mobile menu opens", `${menuHiddenBefore}->${menuVisibleAfter}`, "false->true");
const menuLinkCount = await page.locator('nav[aria-label="Mobile"] a').count();
check("mobile menu links", menuLinkCount >= 6, true);
await page.locator("summary").first().click();

// ---------- 4. visual pass over every page ----------
const pages = [
  ["/", "home"],
  ["/irs-mileage-rate-2027/", "rate-2027"],
  ["/mileage-rate-history/", "history"],
  ["/uber-driver-mileage-deduction-2027/", "uber"],
  ["/doordash-mileage-deduction/", "doordash"],
  ["/schedule-c-mileage-deduction/", "schedule-c"],
  ["/standard-mileage-vs-actual-expense-method/", "compare"],
  ["/medical-mileage-deduction-2026/", "medical"],
  ["/moving-mileage-deduction/", "moving"],
  ["/about/", "about"],
  ["/privacy/", "privacy"],
];

const paintInfo = {};
for (const [url, name] of pages) {
  const info = await paint(url);
  paintInfo[name] = info;
  await page.screenshot({ path: join(SHOTS, `mobile-${name}.png`), fullPage: name === "home" });
}

// desktop home for the record
const dctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
const dpage = await dctx.newPage();
await dpage.goto(BASE + "/", { waitUntil: "load" });
await dpage.screenshot({ path: join(SHOTS, "desktop-home.png") });
await dpage.goto(BASE + "/mileage-deduction-calculator/", { waitUntil: "load" });
await dpage.screenshot({ path: join(SHOTS, "desktop-calculator.png") });

await browser.close();

console.log("\n=== checks ===");
for (const r of results) console.log(`${r.pass ? "PASS" : "FAIL"}  ${r.name}  →  ${r.actual}`);
console.log("\n=== paint (mobile, ms) ===");
console.log(JSON.stringify(paintInfo, null, 1));
console.log("\n=== console errors ===");
console.log(consoleErrors.length ? consoleErrors.join("\n") : "none");
console.log("\n=== calculator paint ===", JSON.stringify(calcPaint));
if (problems.length) {
  console.log("\nFAILURES:\n" + problems.join("\n"));
  process.exit(1);
}
console.log("\nALL CHECKS PASSED");
