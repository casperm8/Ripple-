# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: board-copy-link.spec.ts >> Copy Link — correct URL for each board >> Board "Color & Typography" — copied link opens the right preview
- Location: e2e/board-copy-link.spec.ts:61:5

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
  2  |  * Board Copy Link regression tests
  3  |  *
  4  |  * These tests verify that the Copy Link button on each Ripple brand-board card
  5  |  * produces a URL that actually resolves to the correct board preview.
  6  |  *
  7  |  * A misconfigured BASE_URL or path mismatch in BoardCopyLinkButton would
  8  |  * silently hand partners a broken or wrong link — these tests catch that.
  9  |  *
  10 |  * Covered for each of the four boards (Board 1–4):
  11 |  *  1. Clicking Copy Link succeeds (button shows "✓ Copied!", not "✗ Failed")
  12 |  *  2. The clipboard URL contains the expected /__mockup/preview/ripple/<Path>
  13 |  *  3. Navigating to the copied URL renders the correct board content
  14 |  *
  15 |  * Run: pnpm --filter @workspace/mockup-sandbox test:e2e
  16 |  */
  17 | 
  18 | import { test, expect, type BrowserContext, type Page } from "@playwright/test";
  19 | 
  20 | const BOARDS = [
  21 |   {
  22 |     title: "Color & Typography",
  23 |     ariaLabel: "Copy link to Color & Typography",
  24 |     expectedPathSegment: "/__mockup/preview/ripple/Board1ColorTypography",
  25 |     boardLabel: "Board 1 of 4",
  26 |   },
  27 |   {
  28 |     title: "Logo Concepts",
  29 |     ariaLabel: "Copy link to Logo Concepts",
  30 |     expectedPathSegment: "/__mockup/preview/ripple/Board2LogoConcepts",
  31 |     boardLabel: "Board 2 of 4",
  32 |   },
  33 |   {
  34 |     title: "Brand in Action",
  35 |     ariaLabel: "Copy link to Brand in Action",
  36 |     expectedPathSegment: "/__mockup/preview/ripple/Board3BrandInAction",
  37 |     boardLabel: "Board 3 of 4",
  38 |   },
  39 |   {
  40 |     title: "Brand Guidelines",
  41 |     ariaLabel: "Copy link to Brand Guidelines",
  42 |     expectedPathSegment: "/__mockup/preview/ripple/Board4Guidelines",
  43 |     boardLabel: "Board 4 of 4",
  44 |   },
  45 | ];
  46 | 
  47 | async function grantClipboardPermissions(context: BrowserContext): Promise<void> {
  48 |   await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  49 | }
  50 | 
  51 | async function readClipboard(page: Page): Promise<string> {
  52 |   return page.evaluate(() => navigator.clipboard.readText());
  53 | }
  54 | 
  55 | test.describe("Copy Link — correct URL for each board", () => {
  56 |   test.beforeEach(async ({ context }) => {
  57 |     await grantClipboardPermissions(context);
  58 |   });
  59 | 
  60 |   for (const board of BOARDS) {
  61 |     test(`Board "${board.title}" — copied link opens the right preview`, async ({
  62 |       page,
  63 |     }) => {
> 64 |       await page.goto("/__mockup");
     |                  ^ Error: page.goto: net::ERR_HTTP_RESPONSE_CODE_FAILURE at http://localhost/__mockup
  65 |       await page.waitForLoadState("networkidle");
  66 | 
  67 |       const copyButton = page.getByRole("button", { name: board.ariaLabel });
  68 |       await expect(
  69 |         copyButton,
  70 |         `Copy Link button for "${board.title}" should be visible on the canvas`,
  71 |       ).toBeVisible();
  72 | 
  73 |       await copyButton.click();
  74 | 
  75 |       const copiedButton = page.getByRole("button", { name: /copied/i });
  76 |       await expect(
  77 |         copiedButton,
  78 |         `Copy Link button for "${board.title}" should show "Copied" after click — got "✗ Failed" instead`,
  79 |       ).toBeVisible({ timeout: 3000 });
  80 | 
  81 |       const copiedUrl = await readClipboard(page);
  82 |       expect(
  83 |         copiedUrl,
  84 |         `Clipboard URL for "${board.title}" should contain "${board.expectedPathSegment}"`,
  85 |       ).toContain(board.expectedPathSegment);
  86 | 
  87 |       await page.goto(copiedUrl);
  88 |       await page.waitForLoadState("networkidle");
  89 | 
  90 |       await expect(
  91 |         page.getByText(board.boardLabel),
  92 |         `Preview at ${copiedUrl} should display "${board.boardLabel}" — wrong board or broken route`,
  93 |       ).toBeVisible({ timeout: 10_000 });
  94 |     });
  95 |   }
  96 | });
  97 | 
```