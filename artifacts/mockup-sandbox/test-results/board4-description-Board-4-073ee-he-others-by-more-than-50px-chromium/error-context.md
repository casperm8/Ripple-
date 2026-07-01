# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: board4-description.spec.ts >> Board 4 — description visibility after update >> All four board cards are present and no card is taller than the others by more than 50px
- Location: e2e/board4-description.spec.ts:63:3

# Error details

```
Error: page.goto: net::ERR_HTTP_RESPONSE_CODE_FAILURE at http://localhost/__mockup
Call log:
  - navigating to "http://localhost/__mockup", waiting until "load"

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
  1  | /**
  2  |  * Board 4 description visibility regression test
  3  |  *
  4  |  * The Board 4 description was extended to include "motion guidelines":
  5  |  *   "Color rules, type hierarchy, voice & tone, motion guidelines, accessibility"
  6  |  *
  7  |  * This test confirms the full description text is visible in the canvas index
  8  |  * without truncation, overflow, or clipping, and that surrounding cards are
  9  |  * not affected (no layout shift).
  10 |  *
  11 |  * Run: pnpm --filter @workspace/mockup-sandbox test:e2e
  12 |  */
  13 | 
  14 | import { test, expect } from "@playwright/test";
  15 | 
  16 | const BOARD4_DESCRIPTION =
  17 |   "Color rules, type hierarchy, voice & tone, motion guidelines, accessibility";
  18 | 
  19 | test.describe("Board 4 — description visibility after update", () => {
  20 |   test("Board 4 description is fully visible without truncation", async ({
  21 |     page,
  22 |   }) => {
  23 |     await page.goto("/__mockup");
  24 |     await page.waitForLoadState("networkidle");
  25 | 
  26 |     const descEl = page.getByText(BOARD4_DESCRIPTION, { exact: true });
  27 | 
  28 |     await expect(
  29 |       descEl,
  30 |       "Board 4 description should be present in the canvas index",
  31 |     ).toBeVisible({ timeout: 10_000 });
  32 | 
  33 |     const box = await descEl.boundingBox();
  34 |     expect(
  35 |       box,
  36 |       "Board 4 description element should have a measurable bounding box",
  37 |     ).not.toBeNull();
  38 | 
  39 |     expect(
  40 |       box!.width,
  41 |       "Board 4 description should have a positive width",
  42 |     ).toBeGreaterThan(0);
  43 | 
  44 |     expect(
  45 |       box!.height,
  46 |       "Board 4 description should have a positive height — it must not be clipped to zero",
  47 |     ).toBeGreaterThan(0);
  48 | 
  49 |     const isClipped = await descEl.evaluate((el) => {
  50 |       const rect = el.getBoundingClientRect();
  51 |       const parent = el.closest("[style*='overflow']") as HTMLElement | null;
  52 |       if (!parent) return false;
  53 |       const parentRect = parent.getBoundingClientRect();
  54 |       return rect.bottom > parentRect.bottom + 1 || rect.right > parentRect.right + 1;
  55 |     });
  56 | 
  57 |     expect(
  58 |       isClipped,
  59 |       "Board 4 description text should not be clipped by a parent overflow container",
  60 |     ).toBe(false);
  61 |   });
  62 | 
  63 |   test("All four board cards are present and no card is taller than the others by more than 50px", async ({
  64 |     page,
  65 |   }) => {
> 66 |     await page.goto("/__mockup");
     |                ^ Error: page.goto: net::ERR_HTTP_RESPONSE_CODE_FAILURE at http://localhost/__mockup
  67 |     await page.waitForLoadState("networkidle");
  68 | 
  69 |     const descriptions = [
  70 |       "Palette, type specimen, contrast audit, dark mode",
  71 |       "Wordmark, icon+text, icon-only, app icon, SVG source",
  72 |       "Mobile feed, share card, app store listing",
  73 |       BOARD4_DESCRIPTION,
  74 |     ];
  75 | 
  76 |     const heights: number[] = [];
  77 |     for (const text of descriptions) {
  78 |       const el = page.getByText(text, { exact: true });
  79 |       await expect(el, `Description "${text}" should be visible`).toBeVisible({
  80 |         timeout: 10_000,
  81 |       });
  82 |       const box = await el.boundingBox();
  83 |       expect(box).not.toBeNull();
  84 |       heights.push(box!.height);
  85 |     }
  86 | 
  87 |     const maxH = Math.max(...heights);
  88 |     const minH = Math.min(...heights);
  89 |     expect(
  90 |       maxH - minH,
  91 |       "No card description should be more than 50px taller than the shortest — a big gap signals unexpected wrapping",
  92 |     ).toBeLessThanOrEqual(50);
  93 |   });
  94 | });
  95 | 
```