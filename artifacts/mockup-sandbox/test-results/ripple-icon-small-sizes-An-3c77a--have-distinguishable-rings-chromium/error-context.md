# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: ripple-icon-small-sizes.spec.ts >> AnimatedRippleIcon – small-size geometry regression guard >> Board 2 – favicon preview SVGs at 32 px have distinguishable rings
- Location: e2e/ripple-icon-small-sizes.spec.ts:124:3

# Error details

```
Error: page.goto: net::ERR_HTTP_RESPONSE_CODE_FAILURE at http://localhost/__mockup/preview/ripple/Board2LogoConcepts
Call log:
  - navigating to "http://localhost/__mockup/preview/ripple/Board2LogoConcepts", waiting until "load"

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
  27  |    * caught, without failing on the intentional tight outer-ring spacing.
  28  |    */
  29  |   minRingCenterGap: 0.4,
  30  | };
  31  | 
  32  | /**
  33  |  * Reads the geometry of every <circle> inside the first SVG that is a
  34  |  * descendant of `containerSelector`.  Returns:
  35  |  *   coreRadius – radius of the filled centre dot
  36  |  *   rings      – the three stroke-only circles, sorted by radius ascending
  37  |  */
  38  | async function readIconGeometryInContainer(
  39  |   page: import("@playwright/test").Page,
  40  |   containerSelector: string,
  41  |   svgWidthAttr: string,
  42  | ) {
  43  |   return page.evaluate(
  44  |     ([cSel, width]: [string, string]) => {
  45  |       const container = document.querySelector(cSel);
  46  |       if (!container) return null;
  47  | 
  48  |       const svg = container.querySelector<SVGSVGElement>(
  49  |         `svg[width="${width}"]`,
  50  |       );
  51  |       if (!svg) return null;
  52  | 
  53  |       const svgWidth = parseFloat(svg.getAttribute("width") ?? "0");
  54  |       const svgHeight = parseFloat(svg.getAttribute("height") ?? "0");
  55  | 
  56  |       const circles = Array.from(svg.querySelectorAll("circle"));
  57  |       const core = circles.find(
  58  |         (c) =>
  59  |           !c.getAttribute("stroke") || c.getAttribute("stroke") === "none",
  60  |       );
  61  |       const rings = circles
  62  |         .filter(
  63  |           (c) =>
  64  |             c.getAttribute("stroke") && c.getAttribute("stroke") !== "none",
  65  |         )
  66  |         .map((c) => ({
  67  |           r: parseFloat(c.getAttribute("r") ?? "0"),
  68  |           strokeWidth: parseFloat(c.getAttribute("stroke-width") ?? "0"),
  69  |         }))
  70  |         .sort((a, b) => a.r - b.r);
  71  | 
  72  |       return {
  73  |         svgWidth,
  74  |         svgHeight,
  75  |         coreRadius: parseFloat(core?.getAttribute("r") ?? "0"),
  76  |         rings,
  77  |       };
  78  |     },
  79  |     [containerSelector, svgWidthAttr] as [string, string],
  80  |   );
  81  | }
  82  | 
  83  | function assertIconGeometry(
  84  |   geo: Awaited<ReturnType<typeof readIconGeometryInContainer>>,
  85  |   expectedSize: number,
  86  |   label: string,
  87  | ) {
  88  |   expect(geo, `[${label}] Could not read icon geometry — SVG not found`).not.toBeNull();
  89  |   if (!geo) return;
  90  | 
  91  |   expect(geo.svgWidth, `[${label}] SVG width`).toBe(expectedSize);
  92  |   expect(geo.svgHeight, `[${label}] SVG height`).toBe(expectedSize);
  93  | 
  94  |   expect(
  95  |     geo.coreRadius,
  96  |     `[${label}] Core dot radius ${geo.coreRadius.toFixed(2)} px is below ` +
  97  |       `minimum ${THRESHOLDS.minCoreRadius} px — the dot would be invisible`,
  98  |   ).toBeGreaterThanOrEqual(THRESHOLDS.minCoreRadius);
  99  | 
  100 |   expect(geo.rings, `[${label}] Expected 3 rings`).toHaveLength(3);
  101 | 
  102 |   for (let i = 0; i < geo.rings.length; i++) {
  103 |     const sw = geo.rings[i].strokeWidth;
  104 |     expect(
  105 |       sw,
  106 |       `[${label}] Ring ${i} stroke-width ${sw.toFixed(2)} px is below minimum ` +
  107 |         `${THRESHOLDS.minStrokeWidth} px — ring would be sub-pixel`,
  108 |     ).toBeGreaterThanOrEqual(THRESHOLDS.minStrokeWidth);
  109 |   }
  110 | 
  111 |   for (let i = 1; i < geo.rings.length; i++) {
  112 |     const gap = geo.rings[i].r - geo.rings[i - 1].r;
  113 |     expect(
  114 |       gap,
  115 |       `[${label}] Center-to-center gap between ring ${i - 1} ` +
  116 |         `(r=${geo.rings[i - 1].r.toFixed(2)}) and ring ${i} ` +
  117 |         `(r=${geo.rings[i].r.toFixed(2)}) is ${gap.toFixed(2)} px — ` +
  118 |         `below minimum ${THRESHOLDS.minRingCenterGap} px; rings may blur together`,
  119 |     ).toBeGreaterThan(THRESHOLDS.minRingCenterGap);
  120 |   }
  121 | }
  122 | 
  123 | test.describe("AnimatedRippleIcon – small-size geometry regression guard", () => {
  124 |   test("Board 2 – favicon preview SVGs at 32 px have distinguishable rings", async ({
  125 |     page,
  126 |   }) => {
> 127 |     await page.goto("/__mockup/preview/ripple/Board2LogoConcepts");
      |                ^ Error: page.goto: net::ERR_HTTP_RESPONSE_CODE_FAILURE at http://localhost/__mockup/preview/ripple/Board2LogoConcepts
  128 |     await page.waitForSelector("text=32px Favicon Preview", { timeout: 15_000 });
  129 | 
  130 |     // Scope the SVG lookup to the section that contains the
  131 |     // "32px Favicon Preview" label so we only test the correct icons and
  132 |     // remain robust if other 32-px SVGs appear elsewhere on the board.
  133 |     const sectionHandle = await page
  134 |       .locator(
  135 |         "xpath=//p[contains(text(),'32px Favicon Preview')]/ancestor::div[.//svg[@width='32']][1]",
  136 |       )
  137 |       .elementHandle({ timeout: 5_000 });
  138 | 
  139 |     expect(
  140 |       sectionHandle,
  141 |       "Could not locate the 32px favicon preview container on Board 2",
  142 |     ).not.toBeNull();
  143 | 
  144 |     const sectionId = await page.evaluate((el) => {
  145 |       const id = "e2e-favicon-section-" + Date.now();
  146 |       (el as HTMLElement).setAttribute("data-e2e", id);
  147 |       return id;
  148 |     }, sectionHandle!);
  149 | 
  150 |     const geo = await readIconGeometryInContainer(
  151 |       page,
  152 |       `[data-e2e="${sectionId}"]`,
  153 |       "32",
  154 |     );
  155 |     assertIconGeometry(geo, 32, "Board2 size=32");
  156 | 
  157 |     // Conditional: if a 16-px icon is present in the favicon section, assert
  158 |     // its geometry too. The current design does not include one, but this
  159 |     // check protects against regressions if a 16 px preview is added later.
  160 |     const has16pxIcon = await page.evaluate(
  161 |       ([cSel]: [string]) => {
  162 |         const container = document.querySelector(cSel);
  163 |         return container
  164 |           ? container.querySelector('svg[width="16"]') !== null
  165 |           : false;
  166 |       },
  167 |       [`[data-e2e="${sectionId}"]`] as [string],
  168 |     );
  169 | 
  170 |     if (has16pxIcon) {
  171 |       const geo16 = await readIconGeometryInContainer(
  172 |         page,
  173 |         `[data-e2e="${sectionId}"]`,
  174 |         "16",
  175 |       );
  176 |       assertIconGeometry(geo16, 16, "Board2 size=16");
  177 |     }
  178 |   });
  179 | 
  180 |   test("Board 4 – guidelines app icon at 24 px has distinguishable rings", async ({
  181 |     page,
  182 |   }) => {
  183 |     await page.goto("/__mockup/preview/ripple/Board4Guidelines");
  184 |     await page.waitForSelector("text=24 px", { timeout: 15_000 });
  185 | 
  186 |     // Scope to the animation-spec / icon-size row that contains the 24 px label.
  187 |     const sectionHandle = await page
  188 |       .locator(
  189 |         "xpath=//p[normalize-space(text())='24 px']/ancestor::div[.//svg[@width='24']][1]",
  190 |       )
  191 |       .elementHandle({ timeout: 5_000 });
  192 | 
  193 |     expect(
  194 |       sectionHandle,
  195 |       "Could not locate the 24-px icon section on Board 4",
  196 |     ).not.toBeNull();
  197 | 
  198 |     const sectionId = await page.evaluate((el) => {
  199 |       const id = "e2e-icon-section-" + Date.now();
  200 |       (el as HTMLElement).setAttribute("data-e2e", id);
  201 |       return id;
  202 |     }, sectionHandle!);
  203 | 
  204 |     const geo = await readIconGeometryInContainer(
  205 |       page,
  206 |       `[data-e2e="${sectionId}"]`,
  207 |       "24",
  208 |     );
  209 |     assertIconGeometry(geo, 24, "Board4 size=24");
  210 |   });
  211 | });
  212 | 
```