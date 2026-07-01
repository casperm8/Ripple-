# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: pdf-export.spec.ts >> PDF Export — render-wait strategy >> timeout error path — a 1 ms render timeout surfaces error on the button, not a silent blank PDF
- Location: e2e/pdf-export.spec.ts:213:3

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
  1   | /**
  2   |  * PDF Export regression tests — render-wait strategy
  3   |  *
  4   |  * Verifies that `renderBoardToElement` (which replaced a fixed 600 ms delay
  5   |  * with an image-load-aware wait with an 8 s hard timeout and 400 ms settle)
  6   |  * works correctly end-to-end for all four Ripple brand boards.
  7   |  *
  8   |  * Covered scenarios:
  9   |  *  1. Per-board "⬇ PDF" buttons — each triggers a real file download and the
  10  |  *     resulting PDF file is non-blank (file size > threshold, 1 page).
  11  |  *  2. Combined "⬇ Download PDF" button — progresses through "Exporting… X%",
  12  |  *     produces a download, and the PDF contains content (4 pages).
  13  |  *  3. DOM cleanup — off-screen render containers (position:fixed; left:-9999px)
  14  |  *     are removed from the page after each export, not leaked.
  15  |  *  4. Timeout error path — when a board's images stall and the timeout fires,
  16  |  *     the button surfaces a visible error (✗ state) rather than silently
  17  |  *     downloading a blank PDF.
  18  |  *
  19  |  * The `_boardTimeout` URL param (read by `getBoardRenderTimeoutMs()` in App.tsx)
  20  |  * lets tests inject a short timeout without touching production code paths.
  21  |  *
  22  |  * Run: pnpm --filter @workspace/mockup-sandbox test:e2e
  23  |  */
  24  | 
  25  | import * as fs from "fs";
  26  | import { test, expect } from "@playwright/test";
  27  | 
  28  | const BOARDS = [
  29  |   { title: "Color & Typography" },
  30  |   { title: "Logo Concepts" },
  31  |   { title: "Brand in Action" },
  32  |   { title: "Brand Guidelines" },
  33  | ];
  34  | 
  35  | /** Maximum ms to wait for a single per-board export download to start. */
  36  | const PER_BOARD_EXPORT_TIMEOUT = 20_000;
  37  | /** Maximum ms to wait for the combined 4-board export download to start. */
  38  | const COMBINED_EXPORT_TIMEOUT = 60_000;
  39  | /** Time (ms) to wait after export for DOM cleanup to finish. */
  40  | const CLEANUP_SETTLE_MS = 1_500;
  41  | 
  42  | /**
  43  |  * Minimum acceptable PDF file size (bytes).
  44  |  * A jsPDF document with real html2canvas content is well over 50 KB.
  45  |  * A near-empty / blank PDF produced by a failed render is typically < 5 KB.
  46  |  */
  47  | const MIN_PDF_BYTES = 30_000;
  48  | 
  49  | /** Parse the number of /Type /Page entries from a PDF buffer (approximate). */
  50  | function countPdfPages(buf: Buffer): number {
  51  |   const text = buf.toString("latin1");
  52  |   const matches = text.match(/\/Type\s*\/Page\b/g);
  53  |   return matches ? matches.length : 0;
  54  | }
  55  | 
  56  | async function waitForPageReady(page: import("@playwright/test").Page): Promise<void> {
> 57  |   await page.goto("/__mockup");
      |              ^ Error: page.goto: net::ERR_HTTP_RESPONSE_CODE_FAILURE at http://localhost/__mockup
  58  |   await page.waitForLoadState("load");
  59  |   await expect(
  60  |     page.getByText("Visual Design System Canvas"),
  61  |     "Canvas page should load before running PDF tests",
  62  |   ).toBeVisible({ timeout: 15_000 });
  63  | }
  64  | 
  65  | test.describe("PDF Export — render-wait strategy", () => {
  66  |   for (const board of BOARDS) {
  67  |     test(`per-board export for "${board.title}" produces a non-blank PDF and cleans up DOM`, async ({
  68  |       page,
  69  |     }) => {
  70  |       test.setTimeout(PER_BOARD_EXPORT_TIMEOUT + 15_000);
  71  |       await waitForPageReady(page);
  72  | 
  73  |       const downloadButton = page.getByTitle(
  74  |         `Download ${board.title} as PDF`,
  75  |       );
  76  |       await expect(
  77  |         downloadButton,
  78  |         `Per-board ⬇ PDF button for "${board.title}" should be visible`,
  79  |       ).toBeVisible();
  80  | 
  81  |       const downloadPromise = page.waitForEvent("download", {
  82  |         timeout: PER_BOARD_EXPORT_TIMEOUT,
  83  |       });
  84  | 
  85  |       await downloadButton.click();
  86  | 
  87  |       await expect(
  88  |         downloadButton,
  89  |         `Button for "${board.title}" should enter loading state (disabled) after click`,
  90  |       ).toBeDisabled({ timeout: 3_000 });
  91  | 
  92  |       const download = await downloadPromise;
  93  | 
  94  |       expect(
  95  |         download.suggestedFilename(),
  96  |         `Download filename for "${board.title}" should match Ripple-<slug>.pdf`,
  97  |       ).toMatch(/^Ripple-.+\.pdf$/);
  98  | 
  99  |       const filePath = await download.path();
  100 |       expect(filePath, "Download should save to a local path").toBeTruthy();
  101 | 
  102 |       if (filePath) {
  103 |         const { size } = fs.statSync(filePath);
  104 |         expect(
  105 |           size,
  106 |           `PDF for "${board.title}" should be > ${MIN_PDF_BYTES} bytes — a near-zero size means html2canvas produced a blank canvas`,
  107 |         ).toBeGreaterThan(MIN_PDF_BYTES);
  108 | 
  109 |         const buf = fs.readFileSync(filePath);
  110 |         const pages = countPdfPages(buf);
  111 |         expect(
  112 |           pages,
  113 |           `Per-board PDF for "${board.title}" should contain exactly 1 page`,
  114 |         ).toBe(1);
  115 |       }
  116 | 
  117 |       await expect(
  118 |         downloadButton,
  119 |         `Button for "${board.title}" must re-enable after export completes`,
  120 |       ).toBeEnabled({ timeout: 8_000 });
  121 | 
  122 |       await page.waitForTimeout(CLEANUP_SETTLE_MS);
  123 | 
  124 |       const leakedElements = await page.evaluate(() =>
  125 |         Array.from(document.querySelectorAll<HTMLElement>("*")).filter(
  126 |           (el) =>
  127 |             el.style.position === "fixed" &&
  128 |             el.style.left === "-9999px",
  129 |         ).length,
  130 |       );
  131 |       expect(
  132 |         leakedElements,
  133 |         `No off-screen render containers should remain in DOM after "${board.title}" export`,
  134 |       ).toBe(0);
  135 |     });
  136 |   }
  137 | 
  138 |   test("combined download produces a 4-page PDF and cleans up DOM", async ({
  139 |     page,
  140 |   }) => {
  141 |     test.setTimeout(COMBINED_EXPORT_TIMEOUT + 15_000);
  142 |     await waitForPageReady(page);
  143 | 
  144 |     const exportButton = page.getByRole("button", { name: /⬇ Download PDF/i });
  145 |     await expect(
  146 |       exportButton,
  147 |       "Combined ⬇ Download PDF button should be visible in the header",
  148 |     ).toBeVisible();
  149 | 
  150 |     const downloadPromise = page.waitForEvent("download", {
  151 |       timeout: COMBINED_EXPORT_TIMEOUT,
  152 |     });
  153 | 
  154 |     await exportButton.click();
  155 | 
  156 |     await expect(
  157 |       page.getByRole("button", { name: /exporting/i }),
```