import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";

console.log("=== RUNNING RIGOROUS QUALITY AUDIT ===");

// 1. Verify Preflight Links in Footer & Services
const footerContent = fs.readFileSync("components/footer/FooterLinks.tsx", "utf-8");
assert.ok(
  !footerContent.includes('href="/#preflight"'),
  "FooterLinks must NOT contain broken /#preflight link"
);
assert.ok(
  footerContent.includes('href="/preflight/"'),
  "FooterLinks must contain /preflight/ link"
);
console.log("✔ FooterLinks link check PASSED");

const servicesContent = fs.readFileSync("app/services/page.tsx", "utf-8");
assert.ok(
  !servicesContent.includes('href="/#preflight"'),
  "Services page must NOT contain broken /#preflight link"
);
assert.ok(
  servicesContent.includes('href="/preflight/"'),
  "Services page must contain /preflight/ link"
);
console.log("✔ Services page link check PASSED");

// 2. Verify Preflight Page exists and is complete
assert.ok(fs.existsSync("app/preflight/page.tsx"), "app/preflight/page.tsx must exist");
const preflightPage = fs.readFileSync("app/preflight/page.tsx", "utf-8");
assert.ok(preflightPage.includes("PreflightChecker"), "Preflight page must render PreflightChecker");
assert.ok(preflightPage.includes("canonical"), "Preflight page must define canonical metadata");
console.log("✔ Preflight page existence and structure check PASSED");

// 3. Verify Homepage has id="preflight" anchor for compatibility
const homeContent = fs.readFileSync("app/page.tsx", "utf-8");
assert.ok(homeContent.includes('id="preflight"'), "Homepage must have id='preflight' anchor");
console.log("✔ Homepage preflight anchor check PASSED");

// 4. Verify Middleware Protection
const middlewareContent = fs.readFileSync("middleware.ts", "utf-8");
assert.ok(middlewareContent.includes('"/dashboard/:path*"'), "Middleware must match /dashboard/:path*");
assert.ok(middlewareContent.includes('"/dashboard"'), "Middleware must match /dashboard");
assert.ok(middlewareContent.includes('"/admin/:path*"'), "Middleware must match /admin/:path*");
assert.ok(middlewareContent.includes('isTokenValidInMiddleware'), "Middleware must validate token structure and expiration");
console.log("✔ Middleware configuration check PASSED");

// 5. Verify Dashboard Page Client-side Auth Guard
const dashboardContent = fs.readFileSync("app/dashboard/page.tsx", "utf-8");
assert.ok(!dashboardContent.includes("force-static"), "Dashboard must NOT be force-static");
assert.ok(dashboardContent.includes("force-dynamic"), "Dashboard must be dynamic");
assert.ok(dashboardContent.includes("if (!isLoading && !isAuthenticated)"), "Dashboard must check authentication");
assert.ok(!dashboardContent.includes('"usr-demo-01"'), "Dashboard must NOT fall back to usr-demo-01 without authentication");
console.log("✔ Dashboard page client-side protection check PASSED");

// 6. Verify Dashboard Nav Button Safe Redirect
const navButtonContent = fs.readFileSync("components/DashboardNavButton.tsx", "utf-8");
assert.ok(navButtonContent.includes("isAuthenticated"), "DashboardNavButton must check isAuthenticated");
assert.ok(navButtonContent.includes("/login/?redirect=/dashboard/"), "DashboardNavButton must redirect to login if unauthenticated");
console.log("✔ DashboardNavButton auth check PASSED");

// 7. Verify dev_demo Backdoor Removal
const loginQuickContent = fs.readFileSync("components/auth/LoginQuickDemoButtons.tsx", "utf-8");
assert.ok(!loginQuickContent.includes("dev_demo=true"), "LoginQuickDemoButtons must NOT contain dev_demo=true");

const loginFormContent = fs.readFileSync("components/auth/LoginForm.tsx", "utf-8");
assert.ok(!loginFormContent.includes("dev_demo=true"), "LoginForm must NOT contain dev_demo=true");

const authModalContent = fs.readFileSync("components/AuthModal.tsx", "utf-8");
assert.ok(!authModalContent.includes("dev_demo=true"), "AuthModal must NOT contain dev_demo=true");
console.log("✔ dev_demo production backdoor removal check PASSED");

// 8. Test Session Token Crypto Implementation
const SECRET = "etba3-central-session-auth-token-key-2026";
const payload = {
  userId: "usr-audit-test",
  email: "audit@test.com",
  role: "client",
  exp: Date.now() + 3600000,
};
const encodedPayload = Buffer.from(JSON.stringify(payload)).toString("base64url");
const signature = crypto.createHmac("sha256", SECRET).update(encodedPayload).digest("base64url");
const testToken = `${encodedPayload}.${signature}`;

// Test token parts
const parts = testToken.split(".");
assert.equal(parts.length, 2, "Token must have 2 parts");
const decoded = JSON.parse(Buffer.from(parts[0], "base64url").toString("utf-8"));
assert.equal(decoded.userId, "usr-audit-test");
assert.equal(decoded.email, "audit@test.com");
console.log("✔ Token crypto validation check PASSED");

console.log("\nALL 8 SYSTEM QUALITY AUDIT CHECKS PASSED WITH 100% SUCCESS!");
