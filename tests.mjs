// tests.mjs
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const htmlPath = join(here, "index.html");

let html;
try {
  html = readFileSync(htmlPath, "utf8");
} catch (err) {
  console.error(`[FAIL] Could not read ${htmlPath}: ${err.message}`);
  process.exit(1);
}

const scriptBlocks = [];
const scriptRegex = /<script(?![^>]*\bsrc\s*=)[^>]*>([\s\S]*?)<\/script>/gi;
let match;
while ((match = scriptRegex.exec(html)) !== null) {
  scriptBlocks.push(match[1]);
}
const inlineScript = scriptBlocks.join("\n");

let passed = 0;
let failed = 0;

function runCheck(name, ok, detail) {
  if (ok) {
    passed++;
    console.log(`PASS | ${name}`);
  } else {
    failed++;
    console.error(`FAIL | ${name}${detail ? ` — ${detail}` : ""}`);
  }
}

console.log("EventForge Triad — Static & Script Verification\n");

// Prerequisite: inline script extraction
runCheck(
  "0. Inline <script> extracted from index.html",
  inlineScript.trim().length > 0,
  "No inline <script> block found"
);

// (1) No "innerHTML" anywhere in index.html (XSS guard)
const hasInnerHTML = html.includes("innerHTML");
runCheck(
  '1. XSS guard: no "innerHTML" anywhere in index.html',
  !hasInnerHTML,
  'Found forbidden "innerHTML" reference in index.html'
);

// (2) All required element IDs exist
const requiredIds = [
  "eventType", "eventDate", "budget", "guests", "venue",
  "runBtn", "rejectionList", "budgetBars", "checklistGroups", "testSummary"
];
const missingIds = requiredIds.filter(
  (id) => !new RegExp(`\\bid\\s*=\\s*["']${id}["']`).test(html)
);
runCheck(
  `2. Required element IDs exist (${requiredIds.length} IDs)`,
  missingIds.length === 0,
  `Missing IDs: ${missingIds.join(", ")}`
);

// (3) Three demo presets exist (data-preset wedding, fest, party)
const presets = ["wedding", "fest", "party"];
const missingPresets = presets.filter(
  (p) => !new RegExp(`\\bdata-preset\\s*=\\s*["']${p}["']`).test(html)
);
runCheck(
  "3. Demo presets exist (wedding, fest, party)",
  missingPresets.length === 0,
  `Missing data-preset values: ${missingPresets.join(", ")}`
);

// (4) All 6 budget category names appear
const categories = [
  "Venue", "Catering", "Decor", "Entertainment", "Logistics", "Contingency"
];
const missingCategories = categories.filter(
  (cat) => !new RegExp(`\\b${cat}\\b`).test(inlineScript)
);
runCheck(
  "4. Budget categories appear in inline script (6 categories)",
  missingCategories.length === 0,
  `Missing categories: ${missingCategories.join(", ")}`
);

// (5) All 3 agent names appear
const agents = ["Mastermind", "Workhorse", "Devil's Advocate"];
const missingAgents = agents.filter((agent) => !html.includes(agent));
runCheck(
  "5. Agent names appear (Mastermind, Workhorse, Devil's Advocate)",
  missingAgents.length === 0,
  `Missing agent names: ${missingAgents.join(", ")}`
);

// (6) Self-test function runSelfTests is defined in the inline script
const hasRunSelfTests =
  /\bfunction\s+runSelfTests\s*\(/.test(inlineScript) ||
  /\b(?:const|let|var)\s+runSelfTests\s*=\s*(?:async\s*)?(?:function\b|\()/.test(inlineScript);
runCheck(
  "6. Self-test function runSelfTests is defined",
  hasRunSelfTests,
  "Function definition for runSelfTests not found in inline script"
);

console.log(`\nSummary: ${passed}/${passed + failed} checks passed.`);
if (failed > 0) process.exit(1);