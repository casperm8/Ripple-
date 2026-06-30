# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: rebrand-auth-browse.spec.ts >> Sign-in page — Ripple branding >> loads with sky-blue background and Clerk form
- Location: e2e/rebrand-auth-browse.spec.ts:93:3

# Error details

```
Error: Auth shell should have sky-blue gradient

expect(received).toContain(expected) // indexOf

Expected substring: "0369A1"
Received string:    ""
```

# Page snapshot

```yaml
- generic [ref=e2]:
  - generic [ref=e7]:
    - generic [ref=e8]:
      - generic [ref=e9]:
        - link "Ripple" [ref=e11] [cursor=pointer]:
          - /url: http://localhost/
          - img "Ripple" [ref=e12]
        - generic [ref=e13]:
          - heading "Sign in to Ripple" [level=1] [ref=e14]
          - paragraph [ref=e15]: Welcome back! Please sign in to continue
      - generic [ref=e16]:
        - generic [ref=e18]:
          - button "Sign in with Apple Apple" [ref=e19] [cursor=pointer]:
            - generic [ref=e20]:
              - generic "Sign in with Apple" [ref=e22]
              - generic [ref=e23]: Apple
          - button "Sign in with Google Google" [ref=e24] [cursor=pointer]:
            - generic [ref=e25]:
              - generic "Sign in with Google" [ref=e27]
              - generic [ref=e28]: Google
        - paragraph [ref=e31]: or
        - generic [ref=e33]:
          - generic [ref=e34]:
            - generic [ref=e37]:
              - generic [ref=e39]: Email address
              - textbox "Email address" [ref=e40]:
                - /placeholder: Enter your email address
            - generic:
              - generic:
                - generic: Password
              - generic:
                - textbox:
                  - /placeholder: Enter your password
                - button:
                  - img
          - button "Continue" [ref=e43] [cursor=pointer]:
            - generic [ref=e44]:
              - text: Continue
              - img [ref=e45]
    - generic [ref=e47]:
      - generic [ref=e48]:
        - generic [ref=e49]: Don’t have an account?
        - link "Sign up" [ref=e50] [cursor=pointer]:
          - /url: http://localhost/sign-up
      - paragraph [ref=e53]: Development mode
  - region "Notifications (F8)":
    - list
```

# Test source

```ts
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
  62  |     await expect(page.getByRole("link", { name: /ripple/i }).first()).toBeVisible();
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
> 117 |     expect(shellStyle, "Auth shell should have sky-blue gradient").toContain("0369A1");
      |                                                                    ^ Error: Auth shell should have sky-blue gradient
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
  163 |    */
  164 |   test("sidebar shows Ripple logo, sky-blue gradient and nav items", async ({ page }) => {
  165 |     const token = process.env.CLERK_TESTING_TOKEN;
  166 |     if (!token) {
  167 |       test.skip(true, "CLERK_TESTING_TOKEN not set — skip authenticated browse test");
  168 |       return;
  169 |     }
  170 | 
  171 |     /* Inject Clerk testing token cookie before navigating */
  172 |     await page.context().addCookies([
  173 |       { name: "__clerk_testing_token", value: token, domain: "localhost", path: "/" },
  174 |     ]);
  175 | 
  176 |     await page.goto("/browse");
  177 |     await page.waitForLoadState("networkidle");
  178 | 
  179 |     /* Should stay on /browse (not redirect) */
  180 |     await expect(page).toHaveURL(/browse/);
  181 | 
  182 |     /* Sidebar is visible */
  183 |     const sidebar = page.locator("aside");
  184 |     await expect(sidebar).toBeVisible();
  185 | 
  186 |     /* "Ripple" wordmark in sidebar */
  187 |     await expect(sidebar.getByText("Ripple")).toBeVisible();
  188 | 
  189 |     /* Sky-blue sidebar gradient */
  190 |     const sidebarStyle = await page.evaluate(() => {
  191 |       const aside = document.querySelector("aside") as HTMLElement | null;
  192 |       return aside ? aside.style.background : "";
  193 |     });
  194 |     expect(sidebarStyle, "Sidebar should have sky-blue gradient").toContain("0369A1");
  195 | 
  196 |     /* Nav items */
  197 |     for (const label of ["Browse", "Post Code", "My Codes", "My Claims", "Settings"]) {
  198 |       await expect(sidebar.getByText(label)).toBeVisible();
  199 |     }
  200 | 
  201 |     /* No style/font console errors */
  202 |     const errors: string[] = [];
  203 |     page.on("console", (msg) => {
  204 |       if (msg.type() === "error" && /font|css|style|404|failed to load/i.test(msg.text())) {
  205 |         errors.push(msg.text());
  206 |       }
  207 |     });
  208 |     await page.waitForTimeout(500);
  209 |     expect(errors).toHaveLength(0);
  210 |   });
  211 | });
  212 | 
```