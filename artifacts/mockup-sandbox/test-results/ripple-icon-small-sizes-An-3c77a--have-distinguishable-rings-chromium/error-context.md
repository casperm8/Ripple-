# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: ripple-icon-small-sizes.spec.ts >> AnimatedRippleIcon – small-size geometry regression guard >> Board 2 – favicon preview SVGs at 32 px have distinguishable rings
- Location: e2e/ripple-icon-small-sizes.spec.ts:124:3

# Error details

```
TimeoutError: locator.elementHandle: Timeout 5000ms exceeded.
Call log:
  - waiting for locator('//p[contains(text(),\'32px Favicon Preview\')]/ancestor::div[.//svg[@width=\'32\']][1]')

```

# Page snapshot

```yaml
- generic [ref=e3]:
  - generic [ref=e4]:
    - generic [ref=e5]: Board 2 of 4 — Ripple Brand Kit
    - heading "Logo Concepts" [level=1] [ref=e6]
  - generic [ref=e7]:
    - generic [ref=e8]:
      - heading "A — Wordmark" [level=3] [ref=e9]
      - paragraph [ref=e10]: "Full logotype: ripple-wave icon + \"Ripple\" in Nunito 800"
      - generic [ref=e11]:
        - generic [ref=e12]:
          - img [ref=e14]:
            - generic [ref=e19]: Ripple
          - paragraph [ref=e20]: On white
        - generic [ref=e21]:
          - img [ref=e23]:
            - generic [ref=e28]: Ripple
          - paragraph [ref=e29]: On dark
        - generic [ref=e30]:
          - img [ref=e32]:
            - generic [ref=e37]: Ripple
          - paragraph [ref=e38]: On primary
    - generic [ref=e39]:
      - heading "B — Icon + Text Horizontal Lockup" [level=3] [ref=e40]
      - paragraph [ref=e41]: Larger icon with tagline — for headers and profile sections
      - generic [ref=e42]:
        - generic [ref=e43]:
          - img [ref=e45]:
            - generic [ref=e49]: Ripple
            - generic [ref=e50]: REFERRAL COMMUNITY
          - paragraph [ref=e51]: On brand background
        - generic [ref=e52]:
          - img [ref=e54]:
            - generic [ref=e58]: Ripple
            - generic [ref=e59]: REFERRAL COMMUNITY
          - paragraph [ref=e60]: On dark
        - generic [ref=e61]:
          - img [ref=e63]:
            - generic [ref=e67]: Ripple
            - generic [ref=e68]: REFERRAL COMMUNITY
          - paragraph [ref=e69]: On white
  - generic [ref=e70]:
    - generic [ref=e71]:
      - heading "C — Icon Only Mark" [level=3] [ref=e72]
      - paragraph [ref=e73]: Concentric arcs / ripple motif — standalone mark and favicon
      - generic [ref=e74]:
        - generic [ref=e75]:
          - img [ref=e77]
          - paragraph [ref=e82]: On white
        - generic [ref=e83]:
          - img [ref=e85]
          - paragraph [ref=e90]: On bg
        - generic [ref=e91]:
          - img [ref=e93]
          - paragraph [ref=e98]: On dark
      - generic [ref=e99]:
        - paragraph [ref=e100]: 32px Favicon Preview
        - generic [ref=e101]:
          - img [ref=e103]
          - img [ref=e109]
          - img [ref=e115]
          - generic [ref=e120]: 32 × 32px
    - generic [ref=e121]:
      - heading "D — Rounded-Square App Icon" [level=3] [ref=e122]
      - paragraph [ref=e123]: iOS/Android app store icon — gradient background with white ripple mark
      - generic [ref=e124]:
        - generic [ref=e125]:
          - img [ref=e126]
          - paragraph [ref=e132]: 120 × 120px
        - generic [ref=e133]:
          - img [ref=e134]
          - paragraph [ref=e140]: 80 × 80px
        - generic [ref=e141]:
          - img [ref=e142]
          - paragraph [ref=e148]: 48 × 48px
        - generic [ref=e149]:
          - img [ref=e150]
          - paragraph [ref=e156]: 32 × 32px
      - paragraph [ref=e158]:
        - text: "Gradient:"
        - strong [ref=e159]: "#38BDF8 → #0284C7"
        - text: "(135°) · Corner radius: 22.5% · Mark: white"
  - generic [ref=e160]:
    - heading "Design Tokens — Export" [level=2] [ref=e161]
    - generic [ref=e162]:
      - generic [ref=e163]:
        - heading "CSS Custom Properties" [level=3] [ref=e164]
        - generic [ref=e165]: ":root { --ripple-primary: #0EA5E9; --ripple-primary-dark: #0369A1; --ripple-accent: #F97316; --ripple-bg: #F0FAFF; --ripple-surface: #FFFFFF; --ripple-text: #0F172A; --ripple-font-display: 'Nunito', sans-serif; --ripple-font-body: 'Inter', sans-serif; --ripple-radius-sm: 8px; --ripple-radius-md: 12px; --ripple-radius-lg: 20px; --ripple-radius-xl: 28px; /* App icon gradient */ --ripple-icon-grad-from: #38BDF8; --ripple-icon-grad-to: #0284C7; --ripple-icon-radius: 22.5%; /* ~18px on 80px icon */ }"
      - generic [ref=e166]:
        - heading "Tailwind Config — theme.extend" [level=3] [ref=e167]
        - generic [ref=e168]: "// tailwind.config.ts export default { theme: { extend: { colors: { ripple: { primary: '#0EA5E9', 'primary-dark': '#0369A1', accent: '#F97316', bg: '#F0FAFF', surface: '#FFFFFF', text: '#0F172A', }, }, fontFamily: { display: [\"'Nunito'\", 'sans-serif'], body: [\"'Inter'\", 'sans-serif'], }, borderRadius: { 'ripple-sm': '8px', 'ripple-md': '12px', 'ripple-lg': '20px', 'ripple-xl': '28px', }, backgroundImage: { 'ripple-icon': 'linear-gradient(135deg,#38BDF8,#0284C7)', }, }, }, };"
  - generic [ref=e169]:
    - generic [ref=e170]:
      - heading "Single-Color / Monochrome Versions" [level=3] [ref=e171]
      - paragraph [ref=e172]: For print, embossing, single-ink contexts
      - generic [ref=e173]:
        - generic [ref=e174]:
          - img [ref=e176]:
            - generic [ref=e181]: Ripple
          - paragraph [ref=e182]: Monochrome black
        - generic [ref=e183]:
          - img [ref=e185]:
            - generic [ref=e190]: Ripple
          - paragraph [ref=e191]: Monochrome white
        - generic [ref=e192]:
          - img [ref=e194]:
            - generic [ref=e199]: Ripple
          - paragraph [ref=e200]: Greyscale mid
        - generic [ref=e201]:
          - img [ref=e203]:
            - generic [ref=e208]: Ripple
          - paragraph [ref=e209]: Brand blue (single)
    - generic [ref=e210]:
      - heading "SVG Source — Wordmark (Export Ready)" [level=3] [ref=e211]
      - paragraph [ref=e212]: Copy and paste the inline SVG into your project
      - generic [ref=e213]: <svg width="220" height="48" viewBox="0 0 220 48" fill="none" xmlns="http://www.w3.org/2000/svg"> <!-- Ripple icon mark --> <circle cx="24" cy="24" r="6" fill="#0EA5E9"/> <circle cx="24" cy="24" r="12" stroke="#0EA5E9" stroke-width="2.5" opacity="0.7"/> <circle cx="24" cy="24" r="20" stroke="#0EA5E9" stroke-width="2" opacity="0.35"/> <circle cx="24" cy="24" r="23" stroke="#0EA5E9" stroke-width="1.2" opacity="0.15"/> <!-- Wordmark --> <text x="54" y="34" font-family="'Nunito', sans-serif" font-weight="800" font-size="28" fill="#0F172A" letter-spacing="-0.5">Ripple</text> </svg>
```

# Test source

```ts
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
  127 |     await page.goto("/__mockup/preview/ripple/Board2LogoConcepts");
  128 |     await page.waitForSelector("text=32px Favicon Preview", { timeout: 15_000 });
  129 | 
  130 |     // Scope the SVG lookup to the section that contains the
  131 |     // "32px Favicon Preview" label so we only test the correct icons and
  132 |     // remain robust if other 32-px SVGs appear elsewhere on the board.
  133 |     const sectionHandle = await page
  134 |       .locator(
  135 |         "xpath=//p[contains(text(),'32px Favicon Preview')]/ancestor::div[.//svg[@width='32']][1]",
  136 |       )
> 137 |       .elementHandle({ timeout: 5_000 });
      |        ^ TimeoutError: locator.elementHandle: Timeout 5000ms exceeded.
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