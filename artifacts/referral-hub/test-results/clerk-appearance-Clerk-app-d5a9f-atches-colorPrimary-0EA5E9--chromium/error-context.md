# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: clerk-appearance.spec.ts >> Clerk appearance config — sign-in page >> primary action button colour matches colorPrimary (#0EA5E9)
- Location: e2e/clerk-appearance.spec.ts:143:3

# Error details

```
Error: Clerk primary button background should be sky-blue #0EA5E9 (rgb 14 165 233). If this fails, clerkAppearance.variables.colorPrimary was changed.

expect(received).toContain(expected) // indexOf

Expected substring: "14, 165, 233"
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
  62  |     const bgImage = await page.evaluate(() => {
  63  |       const shell = Array.from(document.querySelectorAll<HTMLElement>("div")).find((d) =>
  64  |         d.classList.contains("min-h-\\[100dvh\\]") || d.className.includes("min-h-[100dvh]"),
  65  |       );
  66  |       if (!shell) return "";
  67  |       return window.getComputedStyle(shell).backgroundImage;
  68  |     });
  69  | 
  70  |     expect(
  71  |       bgImage,
  72  |       "Auth shell backgroundImage should be a 135deg linear-gradient. " +
  73  |         "If empty, AuthPageShell was removed or the shell div class changed.",
  74  |     ).toMatch(/linear-gradient/);
  75  | 
  76  |     expect(bgImage, "Gradient should be angled at 135deg").toMatch(/135deg/);
  77  | 
  78  |     // Colour stops as RGB — browser normalises hex to rgb() when reading computed styles
  79  |     expect(bgImage, "Gradient should contain the first stop #0369A1 (rgb 3 105 161)").toMatch(
  80  |       /3,\s*105,\s*161/,
  81  |     );
  82  |     expect(bgImage, "Gradient should contain the mid-stop #0284C7 (rgb 2 132 199)").toMatch(
  83  |       /2,\s*132,\s*199/,
  84  |     );
  85  |     expect(bgImage, "Gradient should contain the end-stop #0EA5E9 (rgb 14 165 233)").toMatch(
  86  |       /14,\s*165,\s*233/,
  87  |     );
  88  |   });
  89  | 
  90  |   test("Clerk cardBox has correct border-radius override (rounded-2xl)", async ({ page }) => {
  91  |     /**
  92  |      * clerkAppearance.elements.cardBox is set to include "rounded-2xl" (border-radius: 1rem).
  93  |      * If that class is removed or replaced the card will revert to Clerk's default radius.
  94  |      * This test checks the computed border-radius of the element that Clerk wraps its card in.
  95  |      */
  96  |     const radius = await page.evaluate(() => {
  97  |       const divs = Array.from(document.querySelectorAll<HTMLElement>("div"));
  98  |       for (const d of divs) {
  99  |         if (
  100 |           d.classList.contains("rounded-2xl") &&
  101 |           (d.classList.contains("shadow-lg") || d.classList.contains("overflow-hidden"))
  102 |         ) {
  103 |           return window.getComputedStyle(d).borderRadius;
  104 |         }
  105 |       }
  106 |       return "";
  107 |     });
  108 | 
  109 |     // rounded-2xl = border-radius: 1rem = 16px
  110 |     expect(
  111 |       radius,
  112 |       'cardBox border-radius should be 1rem / 16px (Tailwind rounded-2xl). ' +
  113 |         'If empty, the "rounded-2xl" class was removed from clerkAppearance.elements.cardBox.',
  114 |     ).toMatch(/^(1rem|16px)$/);
  115 |   });
  116 | 
  117 |   test("Clerk cardBox has shadow-lg shadow override", async ({ page }) => {
  118 |     /**
  119 |      * clerkAppearance.elements.cardBox includes "shadow-lg" so the Clerk card
  120 |      * floats above the gradient background. If that class is removed the card
  121 |      * will appear flat. This test verifies the box-shadow is non-zero.
  122 |      */
  123 |     const shadow = await page.evaluate(() => {
  124 |       const divs = Array.from(document.querySelectorAll<HTMLElement>("div"));
  125 |       for (const d of divs) {
  126 |         if (d.classList.contains("shadow-lg")) {
  127 |           return window.getComputedStyle(d).boxShadow;
  128 |         }
  129 |       }
  130 |       return "";
  131 |     });
  132 | 
  133 |     expect(
  134 |       shadow,
  135 |       'cardBox box-shadow should be non-empty (Tailwind shadow-lg). ' +
  136 |         'If empty, the "shadow-lg" class was removed from clerkAppearance.elements.cardBox.',
  137 |     ).not.toBe("");
  138 | 
  139 |     // Tailwind shadow-lg produces a multi-value box-shadow; it must not be "none"
  140 |     expect(shadow, "cardBox box-shadow should not be 'none'").not.toBe("none");
  141 |   });
  142 | 
  143 |   test("primary action button colour matches colorPrimary (#0EA5E9)", async ({ page }) => {
  144 |     /**
  145 |      * clerkAppearance.variables.colorPrimary is set to "#0EA5E9" (sky-500).
  146 |      * Clerk uses this to tint the primary "Continue" button. Changing colorPrimary
  147 |      * without updating this test will make the regression visible.
  148 |      */
  149 |     const btnBg = await page.evaluate(() => {
  150 |       const btn = document.querySelector<HTMLElement>(
  151 |         'button[data-localization-key="formButtonPrimary"]',
  152 |       );
  153 |       if (!btn) return "";
  154 |       return window.getComputedStyle(btn).backgroundColor;
  155 |     });
  156 | 
  157 |     // #0EA5E9 → rgb(14, 165, 233)
  158 |     expect(
  159 |       btnBg,
  160 |       "Clerk primary button background should be sky-blue #0EA5E9 (rgb 14 165 233). " +
  161 |         "If this fails, clerkAppearance.variables.colorPrimary was changed.",
> 162 |     ).toContain("14, 165, 233");
      |       ^ Error: Clerk primary button background should be sky-blue #0EA5E9 (rgb 14 165 233). If this fails, clerkAppearance.variables.colorPrimary was changed.
  163 |   });
  164 | });
  165 | 
  166 | /* ── Sign-up page appearance ─────────────────────────────────────────────── */
  167 | 
  168 | test.describe("Clerk appearance config — sign-up page", () => {
  169 |   test.beforeEach(async ({ page }) => {
  170 |     await page.goto("/sign-up");
  171 |     await page.waitForLoadState("networkidle");
  172 |   });
  173 | 
  174 |   test("background matches the expected sky-blue gradient", async ({ page }) => {
  175 |     /**
  176 |      * AuthPageShell is shared between <SignIn> and <SignUp>. It applies the same
  177 |      * inline-style gradient: linear-gradient(135deg, #0369A1 0%, #0284C7 50%, #0EA5E9 100%).
  178 |      * This test mirrors the sign-in assertion so that removing or modifying
  179 |      * AuthPageShell on either route is caught immediately.
  180 |      *
  181 |      * Browsers normalize inline hex colours to rgb() when reading them back via
  182 |      * element.style, so we locate the shell div by its distinctive Tailwind class
  183 |      * (min-h-[100dvh]) and check getComputedStyle().backgroundImage for the 135deg
  184 |      * direction and the three stop colours expressed as their RGB equivalents:
  185 |      *   #0369A1 → rgb(3, 105, 161)
  186 |      *   #0284C7 → rgb(2, 132, 199)
  187 |      *   #0EA5E9 → rgb(14, 165, 233)
  188 |      */
  189 |     const bgImage = await page.evaluate(() => {
  190 |       const shell = Array.from(document.querySelectorAll<HTMLElement>("div")).find((d) =>
  191 |         d.classList.contains("min-h-\\[100dvh\\]") || d.className.includes("min-h-[100dvh]"),
  192 |       );
  193 |       if (!shell) return "";
  194 |       return window.getComputedStyle(shell).backgroundImage;
  195 |     });
  196 | 
  197 |     expect(
  198 |       bgImage,
  199 |       "Auth shell backgroundImage should be a 135deg linear-gradient. " +
  200 |         "If empty, AuthPageShell was removed or the shell div class changed.",
  201 |     ).toMatch(/linear-gradient/);
  202 | 
  203 |     expect(bgImage, "Gradient should be angled at 135deg").toMatch(/135deg/);
  204 | 
  205 |     // Colour stops as RGB — browser normalises hex to rgb() when reading computed styles
  206 |     expect(bgImage, "Gradient should contain the first stop #0369A1 (rgb 3 105 161)").toMatch(
  207 |       /3,\s*105,\s*161/,
  208 |     );
  209 |     expect(bgImage, "Gradient should contain the mid-stop #0284C7 (rgb 2 132 199)").toMatch(
  210 |       /2,\s*132,\s*199/,
  211 |     );
  212 |     expect(bgImage, "Gradient should contain the end-stop #0EA5E9 (rgb 14 165 233)").toMatch(
  213 |       /14,\s*165,\s*233/,
  214 |     );
  215 |   });
  216 | 
  217 |   test("Clerk cardBox has correct border-radius override (rounded-2xl)", async ({ page }) => {
  218 |     /**
  219 |      * clerkAppearance.elements.cardBox is set to include "rounded-2xl" (border-radius: 1rem).
  220 |      * The same shared clerkAppearance object is applied to <SignUp> via ClerkProvider.
  221 |      * This test ensures the class is not accidentally dropped from cardBox for the sign-up route.
  222 |      */
  223 |     const radius = await page.evaluate(() => {
  224 |       const divs = Array.from(document.querySelectorAll<HTMLElement>("div"));
  225 |       for (const d of divs) {
  226 |         if (
  227 |           d.classList.contains("rounded-2xl") &&
  228 |           (d.classList.contains("shadow-lg") || d.classList.contains("overflow-hidden"))
  229 |         ) {
  230 |           return window.getComputedStyle(d).borderRadius;
  231 |         }
  232 |       }
  233 |       return "";
  234 |     });
  235 | 
  236 |     // rounded-2xl = border-radius: 1rem = 16px
  237 |     expect(
  238 |       radius,
  239 |       'cardBox border-radius should be 1rem / 16px (Tailwind rounded-2xl). ' +
  240 |         'If empty, the "rounded-2xl" class was removed from clerkAppearance.elements.cardBox.',
  241 |     ).toMatch(/^(1rem|16px)$/);
  242 |   });
  243 | 
  244 |   test("Clerk cardBox has shadow-lg shadow override", async ({ page }) => {
  245 |     /**
  246 |      * clerkAppearance.elements.cardBox includes "shadow-lg" so the Clerk card
  247 |      * floats above the gradient background. The sign-up page shares this config
  248 |      * via the same clerkAppearance object passed to ClerkProvider.
  249 |      */
  250 |     const shadow = await page.evaluate(() => {
  251 |       const divs = Array.from(document.querySelectorAll<HTMLElement>("div"));
  252 |       for (const d of divs) {
  253 |         if (d.classList.contains("shadow-lg")) {
  254 |           return window.getComputedStyle(d).boxShadow;
  255 |         }
  256 |       }
  257 |       return "";
  258 |     });
  259 | 
  260 |     expect(
  261 |       shadow,
  262 |       'cardBox box-shadow should be non-empty (Tailwind shadow-lg). ' +
```