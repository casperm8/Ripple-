# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: rebrand-auth-browse.spec.ts >> Landing page — Ripple branding >> shows Ripple logo, sky-blue hero and correct CTAs
- Location: e2e/rebrand-auth-browse.spec.ts:52:3

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByRole('link', { name: /ripple/i }).first()
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" with timeout 5000ms
  - waiting for getByRole('link', { name: /ripple/i }).first()

```

```yaml
- banner:
  - img
  - text: Ripple
  - link "Sign In":
    - /url: /sign-in
    - button "Sign In"
  - link "Get Started":
    - /url: /sign-up
    - button "Get Started"
- text: The community referral marketplace
- heading "Find codes. Share codes." [level=1]
- paragraph: Post your referral codes, set claim limits, and let the community discover real deals — verified and fair.
- link "Start for Free":
  - /url: /sign-up
  - button "Start for Free"
- link "Browse Codes":
  - /url: /browse
  - button "Browse Codes"
- text: 11 Active Codes 5 Total Claims 8+ Categories
- heading "How it works" [level=2]
- paragraph: Three steps to start saving
- text: "01"
- heading "Post your code" [level=3]
- paragraph: Share any referral or affiliate code. Set a claim limit so only the right number of people can use it.
- text: "02"
- heading "Verified accounts" [level=3]
- paragraph: Strict identity verification ensures fair access. No duplicate accounts, no abuse.
- text: "03"
- heading "Claim and save" [level=3]
- paragraph: Browse by category, claim what you need, and the actual code is revealed instantly.
- heading "Popular categories" [level=2]
- link "shopping 2":
  - /url: /browse
- link "Other 1":
  - /url: /browse
- link "Crypto 1":
  - /url: /browse
- link "Technology 1":
  - /url: /browse
- link "Food & Dining 1":
  - /url: /browse
- link "Entertainment 1":
  - /url: /browse
- link "Travel 1":
  - /url: /browse
- link "Productivity 1":
  - /url: /browse
- heading "Simple pricing" [level=2]
- paragraph: Start free, upgrade when you need more
- text: Free $0 Forever free
- list:
  - listitem: 5 code claims / day
  - listitem: 2 code posts / week
  - listitem: All categories
  - listitem: Ad-supported
- link "Get Started Free":
  - /url: /sign-up
  - button "Get Started Free"
- text: Popular Pro $9.99 per month
- list:
  - listitem: Unlimited daily claims
  - listitem: Unlimited weekly posts
  - listitem: No ads
  - listitem: Priority support
- link "Upgrade to Pro":
  - /url: /sign-up
  - button "Upgrade to Pro"
- contentinfo:
  - img
  - text: Ripple Strict 1 account per person
- region "Notifications (F8)":
  - list
```

# Test source

```ts
  1   | /**
  2   |  * Ripple rebrand — auth and browse screen regression tests
  3   |  *
  4   |  * Verifies that after the Ripple rebrand the sign-in page and browse
  5   |  * (authenticated) flow still work correctly, with the correct sky-blue
  6   |  * appearance and no missing-style console errors.
  7   |  *
  8   |  * Run: pnpm --filter @workspace/referral-hub test:e2e
  9   |  *
  10  |  * The browse-screen test requires a signed-in user.  It uses Clerk's
  11  |  * Testing Token mechanism (CLERK_TESTING_TOKEN env var) if available; when
  12  |  * running locally against a dev instance without a token it skips the
  13  |  * authenticated section and only checks the public redirect behaviour.
  14  |  */
  15  | 
  16  | import { test, expect, type Page } from "@playwright/test";
  17  | 
  18  | /* ── helpers ─────────────────────────────────────────────────────────────── */
  19  | 
  20  | /** Assert no console error mentions missing CSS, fonts or styles. */
  21  | async function expectNoStyleErrors(page: Page) {
  22  |   const errors: string[] = [];
  23  |   page.on("console", (msg) => {
  24  |     if (msg.type() === "error") {
  25  |       const text = msg.text();
  26  |       if (/font|css|style|404|failed to load/i.test(text)) {
  27  |         errors.push(text);
  28  |       }
  29  |     }
  30  |   });
  31  |   // small settle so any pending network errors surface
  32  |   await page.waitForTimeout(500);
  33  |   expect(
  34  |     errors,
  35  |     `Style/font console errors found: ${errors.join(" | ")}`,
  36  |   ).toHaveLength(0);
  37  | }
  38  | 
  39  | /** Compute the background-color or gradient of the first element matching the selector. */
  40  | async function getBackground(page: Page, selector: string): Promise<string> {
  41  |   return page.evaluate((sel) => {
  42  |     const el = document.querySelector(sel);
  43  |     if (!el) return "";
  44  |     const style = window.getComputedStyle(el);
  45  |     return style.background || style.backgroundImage || style.backgroundColor;
  46  |   }, selector);
  47  | }
  48  | 
  49  | /* ── Landing page ────────────────────────────────────────────────────────── */
  50  | 
  51  | test.describe("Landing page — Ripple branding", () => {
  52  |   test("shows Ripple logo, sky-blue hero and correct CTAs", async ({ page }) => {
  53  |     const consoleErrors: string[] = [];
  54  |     page.on("console", (msg) => {
  55  |       if (msg.type() === "error") consoleErrors.push(msg.text());
  56  |     });
  57  | 
  58  |     await page.goto("/");
  59  |     await page.waitForLoadState("networkidle");
  60  | 
  61  |     /* Ripple logo / wordmark in sticky nav */
> 62  |     await expect(page.getByRole("link", { name: /ripple/i }).first()).toBeVisible();
      |                                                                       ^ Error: expect(locator).toBeVisible() failed
  63  | 
  64  |     /* Hero headline */
  65  |     await expect(page.getByText("Find codes.", { exact: false })).toBeVisible();
  66  |     await expect(page.getByText("Share codes.", { exact: false })).toBeVisible();
  67  | 
  68  |     /* CTAs */
  69  |     await expect(page.getByRole("link", { name: /sign in/i })).toBeVisible();
  70  |     await expect(page.getByRole("link", { name: /get started/i })).toBeVisible();
  71  | 
  72  |     /* Sky-blue hero gradient — the hero section has an inline style */
  73  |     const heroStyle = await page.evaluate(() => {
  74  |       const sections = Array.from(document.querySelectorAll("section"));
  75  |       for (const s of sections) {
  76  |         if ((s as HTMLElement).style?.background?.includes("0369A1")) return (s as HTMLElement).style.background;
  77  |       }
  78  |       return "";
  79  |     });
  80  |     expect(heroStyle, "Hero section should have sky-blue gradient").toContain("0369A1");
  81  | 
  82  |     /* No missing-style errors */
  83  |     const styleErrors = consoleErrors.filter((e) =>
  84  |       /font|css|style|404|failed to load/i.test(e),
  85  |     );
  86  |     expect(styleErrors, `Unexpected style errors: ${styleErrors}`).toHaveLength(0);
  87  |   });
  88  | });
  89  | 
  90  | /* ── Sign-in page ────────────────────────────────────────────────────────── */
  91  | 
  92  | test.describe("Sign-in page — Ripple branding", () => {
  93  |   test("loads with sky-blue background and Clerk form", async ({ page }) => {
  94  |     const consoleErrors: string[] = [];
  95  |     page.on("console", (msg) => {
  96  |       if (msg.type() === "error") consoleErrors.push(msg.text());
  97  |     });
  98  | 
  99  |     await page.goto("/sign-in");
  100 |     await page.waitForLoadState("networkidle");
  101 | 
  102 |     /* Clerk card/form is rendered */
  103 |     await expect(page.getByText(/sign in to ripple/i)).toBeVisible();
  104 |     await expect(page.getByLabel(/email address/i)).toBeVisible();
  105 |     await expect(page.getByRole("button", { name: /continue/i })).toBeVisible();
  106 | 
  107 |     /* Auth shell has sky-blue gradient */
  108 |     const shellStyle = await page.evaluate(() => {
  109 |       const divs = Array.from(document.querySelectorAll("div"));
  110 |       for (const d of divs) {
  111 |         if ((d as HTMLElement).style?.background?.includes("0369A1")) {
  112 |           return (d as HTMLElement).style.background;
  113 |         }
  114 |       }
  115 |       return "";
  116 |     });
  117 |     expect(shellStyle, "Auth shell should have sky-blue gradient").toContain("0369A1");
  118 | 
  119 |     /* Clerk Continue button inherits sky-blue primary colour */
  120 |     const btnBg = await page.evaluate(() => {
  121 |       const btn = document.querySelector('button[data-localization-key="formButtonPrimary"]') as HTMLElement | null;
  122 |       if (!btn) return "";
  123 |       return window.getComputedStyle(btn).backgroundColor;
  124 |     });
  125 |     // sky-blue #0EA5E9 → rgb(14, 165, 233)
  126 |     expect(btnBg, "Continue button should have sky-blue background").toContain("14, 165, 233");
  127 | 
  128 |     /* No style/font errors */
  129 |     const styleErrors = consoleErrors.filter((e) =>
  130 |       /font|css|style|404|failed to load/i.test(e),
  131 |     );
  132 |     expect(styleErrors, `Unexpected style errors: ${styleErrors}`).toHaveLength(0);
  133 |   });
  134 | 
  135 |   test("Sign Up link navigates to /sign-up", async ({ page }) => {
  136 |     await page.goto("/sign-in");
  137 |     await page.waitForLoadState("networkidle");
  138 |     await page.getByRole("link", { name: /sign up/i }).click();
  139 |     await expect(page).toHaveURL(/sign-up/);
  140 |   });
  141 | });
  142 | 
  143 | /* ── Protected-route redirect ─────────────────────────────────────────────── */
  144 | 
  145 | test.describe("Browse route — auth protection", () => {
  146 |   test("unauthenticated access to /browse redirects to /sign-in", async ({ page }) => {
  147 |     await page.goto("/browse");
  148 |     await page.waitForLoadState("networkidle");
  149 |     await expect(page).toHaveURL(/sign-in/);
  150 |   });
  151 | });
  152 | 
  153 | /* ── Authenticated browse (sidebar) ──────────────────────────────────────── */
  154 | 
  155 | test.describe("Browse page — Ripple sidebar (authenticated)", () => {
  156 |   /**
  157 |    * This test uses Clerk's backend-signed testing token to bypass the auth UI
  158 |    * and land directly on the protected /browse route.
  159 |    *
  160 |    * When CLERK_TESTING_TOKEN is not set (local dev), the test is skipped
  161 |    * rather than failing, because the auth UI path is already covered by the
  162 |    * sign-in page tests above and by the E2E runTest verification.
```