# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: clerk-appearance.spec.ts >> Clerk appearance config — sign-in page >> Clerk cardBox has correct border-radius override (rounded-2xl)
- Location: e2e/clerk-appearance.spec.ts:78:3

# Error details

```
Error: page.goto: net::ERR_HTTP_RESPONSE_CODE_FAILURE at http://localhost/sign-in
Call log:
  - navigating to "http://localhost/sign-in", waiting until "load"

```

# Page snapshot

```yaml
- generic [ref=e3]:
  - generic [ref=e6]:
    - heading "This page isn’t working" [level=1] [ref=e7]
    - paragraph [ref=e8]:
      - strong [ref=e9]: localhost
      - text: is currently unable to handle this request.
    - generic [ref=e10]: HTTP ERROR 502
  - button "Reload" [ref=e13] [cursor=pointer]
```

# Test source

```ts
  1   | /**
  2   |  * Clerk appearance config regression tests
  3   |  *
  4   |  * These tests lock down the values in clerkAppearance (App.tsx) so that
  5   |  * any future edit — to colorPrimary, gradients, cardBox styles, or border-radius
  6   |  * — surfaces as a failing test before the change ships.
  7   |  *
  8   |  * Covered:
  9   |  *  1. Sign-in page background matches the sky-blue gradient defined in AuthPageShell
  10  |  *  2. Clerk card wrapper (cardBox) keeps its rounded-2xl border-radius override
  11  |  *  3. Clerk card wrapper (cardBox) keeps its shadow-lg shadow override
  12  |  *
  13  |  * Run: pnpm --filter @workspace/referral-hub test:e2e
  14  |  */
  15  | 
  16  | import { test, expect } from "@playwright/test";
  17  | 
  18  | /* ── helpers ─────────────────────────────────────────────────────────────── */
  19  | 
  20  | /**
  21  |  * Return the value of a CSS custom-property-aware computed style property
  22  |  * for the first element matching `selector`.
  23  |  */
  24  | async function computedStyle(
  25  |   page: import("@playwright/test").Page,
  26  |   selector: string,
  27  |   property: string,
  28  | ): Promise<string> {
  29  |   return page.evaluate(
  30  |     ([sel, prop]) => {
  31  |       const el = document.querySelector(sel);
  32  |       if (!el) return "";
  33  |       return window.getComputedStyle(el).getPropertyValue(prop).trim();
  34  |     },
  35  |     [selector, property] as [string, string],
  36  |   );
  37  | }
  38  | 
  39  | /* ── Sign-in page appearance ─────────────────────────────────────────────── */
  40  | 
  41  | test.describe("Clerk appearance config — sign-in page", () => {
  42  |   test.beforeEach(async ({ page }) => {
> 43  |     await page.goto("/sign-in");
      |                ^ Error: page.goto: net::ERR_HTTP_RESPONSE_CODE_FAILURE at http://localhost/sign-in
  44  |     await page.waitForLoadState("networkidle");
  45  |   });
  46  | 
  47  |   test("background matches the expected sky-blue gradient", async ({ page }) => {
  48  |     /**
  49  |      * AuthPageShell wraps the Clerk <SignIn> component with an inline-style
  50  |      * gradient: linear-gradient(135deg, #0369A1 0%, #0284C7 50%, #0EA5E9 100%).
  51  |      * This test confirms that style is present on a visible div so any change
  52  |      * to the gradient colours will be caught immediately.
  53  |      */
  54  |     const gradientDiv = await page.evaluate(() => {
  55  |       const divs = Array.from(document.querySelectorAll<HTMLElement>("div"));
  56  |       for (const d of divs) {
  57  |         const bg = d.style.background || d.style.backgroundImage;
  58  |         if (bg.includes("0369A1") && bg.includes("0284C7") && bg.includes("0EA5E9")) {
  59  |           return bg;
  60  |         }
  61  |       }
  62  |       return "";
  63  |     });
  64  | 
  65  |     expect(
  66  |       gradientDiv,
  67  |       "Auth shell should have sky-blue gradient with all three stop colours (#0369A1, #0284C7, #0EA5E9)",
  68  |     ).toMatch(/0369A1/);
  69  | 
  70  |     expect(gradientDiv, "Gradient should contain the mid-stop #0284C7").toMatch(/0284C7/);
  71  |     expect(gradientDiv, "Gradient should contain the end-stop #0EA5E9").toMatch(/0EA5E9/);
  72  | 
  73  |     expect(gradientDiv, "Gradient should be a 135deg linear-gradient").toMatch(
  74  |       /linear-gradient\(135deg/,
  75  |     );
  76  |   });
  77  | 
  78  |   test("Clerk cardBox has correct border-radius override (rounded-2xl)", async ({ page }) => {
  79  |     /**
  80  |      * clerkAppearance.elements.cardBox is set to include "rounded-2xl" (border-radius: 1rem).
  81  |      * If that class is removed or replaced the card will revert to Clerk's default radius.
  82  |      * This test checks the computed border-radius of the element that Clerk wraps its card in.
  83  |      */
  84  |     const radius = await page.evaluate(() => {
  85  |       const divs = Array.from(document.querySelectorAll<HTMLElement>("div"));
  86  |       for (const d of divs) {
  87  |         if (
  88  |           d.classList.contains("rounded-2xl") &&
  89  |           (d.classList.contains("shadow-lg") || d.classList.contains("overflow-hidden"))
  90  |         ) {
  91  |           return window.getComputedStyle(d).borderRadius;
  92  |         }
  93  |       }
  94  |       return "";
  95  |     });
  96  | 
  97  |     // rounded-2xl = border-radius: 1rem = 16px
  98  |     expect(
  99  |       radius,
  100 |       'cardBox border-radius should be 1rem / 16px (Tailwind rounded-2xl). ' +
  101 |         'If empty, the "rounded-2xl" class was removed from clerkAppearance.elements.cardBox.',
  102 |     ).toMatch(/^(1rem|16px)$/);
  103 |   });
  104 | 
  105 |   test("Clerk cardBox has shadow-lg shadow override", async ({ page }) => {
  106 |     /**
  107 |      * clerkAppearance.elements.cardBox includes "shadow-lg" so the Clerk card
  108 |      * floats above the gradient background. If that class is removed the card
  109 |      * will appear flat. This test verifies the box-shadow is non-zero.
  110 |      */
  111 |     const shadow = await page.evaluate(() => {
  112 |       const divs = Array.from(document.querySelectorAll<HTMLElement>("div"));
  113 |       for (const d of divs) {
  114 |         if (d.classList.contains("shadow-lg")) {
  115 |           return window.getComputedStyle(d).boxShadow;
  116 |         }
  117 |       }
  118 |       return "";
  119 |     });
  120 | 
  121 |     expect(
  122 |       shadow,
  123 |       'cardBox box-shadow should be non-empty (Tailwind shadow-lg). ' +
  124 |         'If empty, the "shadow-lg" class was removed from clerkAppearance.elements.cardBox.',
  125 |     ).not.toBe("");
  126 | 
  127 |     // Tailwind shadow-lg produces a multi-value box-shadow; it must not be "none"
  128 |     expect(shadow, "cardBox box-shadow should not be 'none'").not.toBe("none");
  129 |   });
  130 | 
  131 |   test("primary action button colour matches colorPrimary (#0EA5E9)", async ({ page }) => {
  132 |     /**
  133 |      * clerkAppearance.variables.colorPrimary is set to "#0EA5E9" (sky-500).
  134 |      * Clerk uses this to tint the primary "Continue" button. Changing colorPrimary
  135 |      * without updating this test will make the regression visible.
  136 |      */
  137 |     const btnBg = await page.evaluate(() => {
  138 |       const btn = document.querySelector<HTMLElement>(
  139 |         'button[data-localization-key="formButtonPrimary"]',
  140 |       );
  141 |       if (!btn) return "";
  142 |       return window.getComputedStyle(btn).backgroundColor;
  143 |     });
```