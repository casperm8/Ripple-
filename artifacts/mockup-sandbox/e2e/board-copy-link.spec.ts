/**
 * Board Copy Link regression tests
 *
 * These tests verify that the Copy Link button on each Ripple brand-board card
 * produces a URL that actually resolves to the correct board preview.
 *
 * A misconfigured BASE_URL or path mismatch in BoardCopyLinkButton would
 * silently hand partners a broken or wrong link — these tests catch that.
 *
 * Covered for each of the four boards (Board 1–4):
 *  1. Clicking Copy Link succeeds (button shows "✓ Copied!", not "✗ Failed")
 *  2. The clipboard URL contains the expected /__mockup/preview/ripple/<Path>
 *  3. Navigating to the copied URL renders the correct board content
 *
 * Run: pnpm --filter @workspace/mockup-sandbox test:e2e
 */

import { test, expect, type BrowserContext, type Page } from "@playwright/test";

const BOARDS = [
  {
    title: "Color & Typography",
    ariaLabel: "Copy link to Color & Typography",
    expectedPathSegment: "/__mockup/preview/ripple/Board1ColorTypography",
    boardLabel: "Board 1 of 4",
  },
  {
    title: "Logo Concepts",
    ariaLabel: "Copy link to Logo Concepts",
    expectedPathSegment: "/__mockup/preview/ripple/Board2LogoConcepts",
    boardLabel: "Board 2 of 4",
  },
  {
    title: "Brand in Action",
    ariaLabel: "Copy link to Brand in Action",
    expectedPathSegment: "/__mockup/preview/ripple/Board3BrandInAction",
    boardLabel: "Board 3 of 4",
  },
  {
    title: "Brand Guidelines",
    ariaLabel: "Copy link to Brand Guidelines",
    expectedPathSegment: "/__mockup/preview/ripple/Board4Guidelines",
    boardLabel: "Board 4 of 4",
  },
];

async function grantClipboardPermissions(context: BrowserContext): Promise<void> {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
}

async function readClipboard(page: Page): Promise<string> {
  return page.evaluate(() => navigator.clipboard.readText());
}

test.describe("Copy Link — correct URL for each board", () => {
  test.beforeEach(async ({ context }) => {
    await grantClipboardPermissions(context);
  });

  for (const board of BOARDS) {
    test(`Board "${board.title}" — copied link opens the right preview`, async ({
      page,
    }) => {
      await page.goto("/__mockup");
      await page.waitForLoadState("networkidle");

      const copyButton = page.getByRole("button", { name: board.ariaLabel });
      await expect(
        copyButton,
        `Copy Link button for "${board.title}" should be visible on the canvas`,
      ).toBeVisible();

      await copyButton.click();

      const copiedButton = page.getByRole("button", { name: /copied/i });
      await expect(
        copiedButton,
        `Copy Link button for "${board.title}" should show "Copied" after click — got "✗ Failed" instead`,
      ).toBeVisible({ timeout: 3000 });

      const copiedUrl = await readClipboard(page);
      expect(
        copiedUrl,
        `Clipboard URL for "${board.title}" should contain "${board.expectedPathSegment}"`,
      ).toContain(board.expectedPathSegment);

      await page.goto(copiedUrl);
      await page.waitForLoadState("networkidle");

      await expect(
        page.getByText(board.boardLabel),
        `Preview at ${copiedUrl} should display "${board.boardLabel}" — wrong board or broken route`,
      ).toBeVisible({ timeout: 10_000 });
    });
  }
});
