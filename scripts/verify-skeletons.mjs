import fs from "fs";
import path from "path";
import { execSync } from "child_process";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, "..");
const APP_DIR = path.join(ROOT_DIR, "app");
const SKELETONS_DIR = path.join(ROOT_DIR, "components", "skeletons");

// ANSI color helpers
const colors = {
  reset: "\x1b[0m",
  green: "\x1b[32m",
  red: "\x1b[31m",
  yellow: "\x1b[33m",
  cyan: "\x1b[36m",
  bold: "\x1b[1m",
};

console.log(`${colors.bold}${colors.cyan}======================================================${colors.reset}`);
console.log(`${colors.bold}${colors.cyan}  ETBAALY 100% QUALITY ASSURANCE - SKELETON VERIFIER  ${colors.reset}`);
console.log(`${colors.bold}${colors.cyan}======================================================${colors.reset}\n`);

// 1. Find all page.tsx files
function findPages(dir) {
  let pages = [];
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name !== "api" && entry.name !== ".well-known") {
        pages = pages.concat(findPages(fullPath));
      }
    } else if (entry.name === "page.tsx" || entry.name === "page.jsx") {
      pages.push(fullPath);
    }
  }
  return pages;
}

const allPages = findPages(APP_DIR);
console.log(`[1/4] Discovered ${allPages.length} routes with page.tsx across the project.`);

// 2. Check loading.tsx presence
let missingLoading = [];
let existingLoading = [];

for (const pagePath of allPages) {
  const dir = path.dirname(pagePath);
  const loadingPath = path.join(dir, "loading.tsx");
  const relRoute = path.relative(APP_DIR, dir).replace(/\\/g, "/") || "/";

  if (fs.existsSync(loadingPath)) {
    existingLoading.push({ route: relRoute, loadingPath, pagePath });
  } else {
    missingLoading.push({ route: relRoute, pagePath });
  }
}

console.log(`[2/4] Loading state coverage:`);
console.log(`  ✓ Existing loading.tsx: ${colors.green}${existingLoading.length}${colors.reset}`);
console.log(`  ✗ Missing loading.tsx:  ${missingLoading.length > 0 ? colors.red : colors.green}${missingLoading.length}${colors.reset}\n`);

if (missingLoading.length > 0) {
  console.log(`${colors.yellow}Routes missing dedicated loading.tsx:${colors.reset}`);
  missingLoading.forEach((m) => console.log(`  - app/${m.route === "/" ? "" : m.route}/loading.tsx`));
  console.log("");
}

// 3. Inspect existing loading.tsx files for quality criteria
console.log(`[3/4] Validating existing loading states against 100% Rubric:`);
let rubricViolations = [];

for (const item of existingLoading) {
  const content = fs.readFileSync(item.loadingPath, "utf-8");
  const issues = [];

  // Check default export
  if (!content.includes("export default")) {
    issues.push("Missing default export");
  }

  // Check skeleton component rendering
  if (!content.includes("Skeleton") && !content.includes("<div") && !content.includes("<main")) {
    issues.push("Does not appear to render a skeleton component");
  }

  // Check for raw spinner flashing anti-pattern
  if (content.includes("Loader2") && !content.includes("Skeleton")) {
    issues.push("Uses raw spinner instead of high-fidelity skeleton");
  }

  if (issues.length > 0) {
    rubricViolations.push({ route: item.route, issues });
    console.log(`  ${colors.red}✗ app/${item.route}/loading.tsx:${colors.reset} ${issues.join(", ")}`);
  } else {
    console.log(`  ${colors.green}✓ app/${item.route}/loading.tsx${colors.reset} [High Fidelity Skeleton]`);
  }
}

// 4. Validate TypeScript build
console.log(`\n[4/4] Running TypeScript strict compile check (tsc --noEmit)...`);
let typecheckPassed = false;
try {
  execSync("npx tsc --noEmit", { cwd: ROOT_DIR, stdio: "pipe" });
  typecheckPassed = true;
  console.log(`  ${colors.green}✓ TypeScript typecheck passed cleanly (0 errors).${colors.reset}`);
} catch (err) {
  console.log(`  ${colors.red}✗ TypeScript typecheck failed!${colors.reset}`);
  console.log(err.stdout ? err.stdout.toString() : err.message);
}

// Summary Report
console.log(`\n${colors.bold}${colors.cyan}======================================================${colors.reset}`);
console.log(`${colors.bold}${colors.cyan}                   QA SUMMARY REPORT                  ${colors.reset}`);
console.log(`${colors.bold}${colors.cyan}======================================================${colors.reset}`);
console.log(`Total Routes:             ${allPages.length}`);
console.log(`Covered with loading.tsx: ${existingLoading.length} (${Math.round((existingLoading.length / allPages.length) * 100)}%)`);
console.log(`Pending loading.tsx:      ${missingLoading.length}`);
console.log(`Rubric Violations:        ${rubricViolations.length}`);
console.log(`TypeScript Clean:         ${typecheckPassed ? "YES (Pass)" : "NO (Fail)"}`);

const score = Math.round(
  ((existingLoading.length - rubricViolations.length) / allPages.length) * (typecheckPassed ? 100 : 50)
);
console.log(`Current Skeleton QA Score: ${score === 100 ? colors.green : colors.yellow}${score}%${colors.reset}`);
console.log(`${colors.bold}${colors.cyan}======================================================${colors.reset}\n`);

if (missingLoading.length > 0 || rubricViolations.length > 0 || !typecheckPassed) {
  process.exit(1);
} else {
  console.log(`${colors.bold}${colors.green}ALL VERIFICATION CHECKS PASSED 100%!${colors.reset}`);
  process.exit(0);
}
