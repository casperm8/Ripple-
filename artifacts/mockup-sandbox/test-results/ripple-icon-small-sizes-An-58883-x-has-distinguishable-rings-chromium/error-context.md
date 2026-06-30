# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: ripple-icon-small-sizes.spec.ts >> AnimatedRippleIcon – small-size geometry regression guard >> Board 4 – guidelines app icon at 24 px has distinguishable rings
- Location: e2e/ripple-icon-small-sizes.spec.ts:180:3

# Error details

```
TimeoutError: locator.elementHandle: Timeout 5000ms exceeded.
Call log:
  - waiting for locator('//p[normalize-space(text())=\'24 px\']/ancestor::div[.//svg[@width=\'24\']][1]')

```

# Page snapshot

```yaml
- generic [ref=e3]:
  - generic [ref=e4]:
    - generic [ref=e5]: Board 4 of 4 — Ripple Brand Kit
    - heading "Brand Guidelines" [level=1] [ref=e6]
  - generic [ref=e7]:
    - heading "Color Usage Rules" [level=2] [ref=e8]
    - generic [ref=e9]:
      - generic [ref=e10]:
        - heading "Do" [level=3] [ref=e11]
        - generic [ref=e15]:
          - generic [ref=e16]:
            - generic [ref=e17]: ✓
            - generic [ref=e18]: "#0EA5E9 Primary"
            - generic [ref=e19]: in interactive elements
          - paragraph [ref=e20]: Use Primary for buttons, links, and interactive UI — it guides action.
        - generic [ref=e24]:
          - generic [ref=e25]:
            - generic [ref=e26]: ✓
            - generic [ref=e27]: "#F97316 Accent"
            - generic [ref=e28]: in CTAs & rewards
          - paragraph [ref=e29]: Use Accent exclusively for CTAs, reward badges, and celebratory moments.
        - generic [ref=e33]:
          - generic [ref=e34]:
            - generic [ref=e35]: ✓
            - generic [ref=e36]: "#0369A1 Primary/700"
            - generic [ref=e37]: in body text on light
          - paragraph [ref=e38]: Use Primary/700 or darker for body text on white/light backgrounds — passes AA.
        - generic [ref=e42]:
          - generic [ref=e43]:
            - generic [ref=e44]: ✓
            - generic [ref=e45]: "#0F172A Text"
            - generic [ref=e46]: in headings
          - paragraph [ref=e47]: Use near-black for headings and high-emphasis text at all sizes.
      - generic [ref=e48]:
        - heading "Don't" [level=3] [ref=e49]
        - generic [ref=e53]:
          - generic [ref=e54]:
            - generic [ref=e55]: ✗
            - generic [ref=e56]: "#0EA5E9 Primary/500"
            - generic [ref=e57]: in small body text
          - paragraph [ref=e58]: Don't use Primary/500 for small body text on white — 3.0:1 fails AA.
        - generic [ref=e62]:
          - generic [ref=e63]:
            - generic [ref=e64]: ✗
            - generic [ref=e65]: "#F97316 Accent"
            - generic [ref=e66]: in body copy
          - paragraph [ref=e67]: Don't use Accent for body copy — reserve it for rewards and CTAs only.
        - generic [ref=e71]:
          - generic [ref=e72]:
            - generic [ref=e73]: ✗
            - generic [ref=e74]: "#BAE6FD Neutral/200"
            - generic [ref=e75]: in text or borders
          - paragraph [ref=e76]: Don't use light neutrals (/50–/200) as text — insufficient contrast.
        - generic [ref=e80]:
          - generic [ref=e81]:
            - generic [ref=e82]: ✗
            - generic [ref=e83]: "#F97316 Accent"
            - generic [ref=e84]: in primary bg
          - paragraph [ref=e85]: Don't layer Accent on Primary — both colors compete visually.
  - generic [ref=e86]:
    - heading "Typography Hierarchy" [level=2] [ref=e87]
    - table [ref=e88]:
      - rowgroup [ref=e89]:
        - row "Role Font Size / Line-height Usage" [ref=e90]:
          - columnheader "Role" [ref=e91]
          - columnheader "Font" [ref=e92]
          - columnheader "Size / Line-height" [ref=e93]
          - columnheader "Usage" [ref=e94]
      - rowgroup [ref=e95]:
        - row "Display Nunito 800 48px / 52px Hero headlines, splash screens" [ref=e96]:
          - cell "Display" [ref=e97]
          - cell "Nunito 800" [ref=e98]
          - cell "48px / 52px" [ref=e99]
          - cell "Hero headlines, splash screens" [ref=e100]
        - row "H1 Nunito 700 36px / 44px Page titles, section heroes" [ref=e101]:
          - cell "H1" [ref=e102]
          - cell "Nunito 700" [ref=e103]
          - cell "36px / 44px" [ref=e104]
          - cell "Page titles, section heroes" [ref=e105]
        - row "H2 Nunito 700 28px / 36px Section headings" [ref=e106]:
          - cell "H2" [ref=e107]
          - cell "Nunito 700" [ref=e108]
          - cell "28px / 36px" [ref=e109]
          - cell "Section headings" [ref=e110]
        - row "H3 Nunito 600 22px / 30px Card titles, subsections" [ref=e111]:
          - cell "H3" [ref=e112]
          - cell "Nunito 600" [ref=e113]
          - cell "22px / 30px" [ref=e114]
          - cell "Card titles, subsections" [ref=e115]
        - row "Body Large Inter 400 18px / 28px Lead copy, onboarding text" [ref=e116]:
          - cell "Body Large" [ref=e117]
          - cell "Inter 400" [ref=e118]
          - cell "18px / 28px" [ref=e119]
          - cell "Lead copy, onboarding text" [ref=e120]
        - row "Body Inter 400 16px / 24px Default body — min size web" [ref=e121]:
          - cell "Body" [ref=e122]
          - cell "Inter 400" [ref=e123]
          - cell "16px / 24px" [ref=e124]
          - cell "Default body — min size web" [ref=e125]
        - row "Body Small Inter 400 14px / 20px Secondary info — min size mobile" [ref=e126]:
          - cell "Body Small" [ref=e127]
          - cell "Inter 400" [ref=e128]
          - cell "14px / 20px" [ref=e129]
          - cell "Secondary info — min size mobile" [ref=e130]
        - row "Caption Inter 500 12px / 16px Labels, timestamps, metadata" [ref=e131]:
          - cell "Caption" [ref=e132]
          - cell "Inter 500" [ref=e133]
          - cell "12px / 16px" [ref=e134]
          - cell "Labels, timestamps, metadata" [ref=e135]
        - row "Code JetBrains Mono 600 14px / 20px Referral codes, tokens" [ref=e136]:
          - cell "Code" [ref=e137]
          - cell "JetBrains Mono 600" [ref=e138]
          - cell "14px / 20px" [ref=e139]
          - cell "Referral codes, tokens" [ref=e140]
  - generic [ref=e141]:
    - heading "Voice & Tone" [level=2] [ref=e142]
    - generic [ref=e143]:
      - paragraph [ref=e144]: "Brand voice: Enthusiastic & Social"
      - paragraph [ref=e145]: Community-first, celebratory, reward-forward. Friendly and energetic without being loud. Speak like a friend who found a great deal — not a marketer.
    - generic [ref=e146]:
      - generic [ref=e147]:
        - generic [ref=e148]: Headline
        - generic [ref=e149]:
          - generic [ref=e150]:
            - generic [ref=e151]: ✨
            - generic [ref=e152]: "\"Find codes. Share codes. Earn together.\""
          - paragraph [ref=e153]: Active verbs, short rhythm, communal — feels like an invitation, not a pitch.
      - generic [ref=e154]:
        - generic [ref=e155]: Onboarding Success
        - generic [ref=e156]:
          - generic [ref=e157]:
            - generic [ref=e158]: 🎉
            - generic [ref=e159]: "\"You're in! Drop your first code and start earning with the community.\""
          - paragraph [ref=e160]: Celebratory but direct. Immediate call to action. 'You're in' triggers belonging.
      - generic [ref=e161]:
        - generic [ref=e162]: Error State
        - generic [ref=e163]:
          - generic [ref=e164]:
            - generic [ref=e165]: 😬
            - generic [ref=e166]: "\"Oops! Something went sideways. Try again?\""
          - paragraph [ref=e167]: Light, human, never alarming. Question mark invites — doesn't demand.
      - generic [ref=e168]:
        - generic [ref=e169]: Empty State
        - generic [ref=e170]:
          - generic [ref=e171]:
            - generic [ref=e172]: 🌊
            - generic [ref=e173]: "\"The community is waiting for your codes — drop your first one!\""
          - paragraph [ref=e174]: Frames the empty state as potential, not absence. Exclamation energizes.
      - generic [ref=e175]:
        - generic [ref=e176]: CTA
        - generic [ref=e177]:
          - generic [ref=e178]:
            - generic [ref=e179]: 📤
            - generic [ref=e180]: "\"Share my code\""
          - paragraph [ref=e181]: Personal possessive ('my') — the user owns their code. Short, actionable.
  - generic [ref=e182]:
    - heading "Motion & Animation" [level=2] [ref=e183]
    - generic [ref=e184]:
      - generic [ref=e185]:
        - heading "Live Demo" [level=3] [ref=e186]
        - generic [ref=e187]:
          - img [ref=e188]
          - generic [ref=e193]:
            - paragraph [ref=e194]: Ripple-wave animation
            - paragraph [ref=e195]: 3 rings · 2.6 s cycle · 0.55 s stagger
          - generic [ref=e196]:
            - generic [ref=e197]:
              - img [ref=e198]
              - paragraph [ref=e203]: 48 px
            - generic [ref=e204]:
              - img [ref=e205]
              - paragraph [ref=e210]: 32 px
            - generic [ref=e211]:
              - img [ref=e212]
              - paragraph [ref=e217]: 24 px
      - generic [ref=e218]:
        - heading "Animation Spec" [level=3] [ref=e219]
        - table [ref=e220]:
          - rowgroup [ref=e221]:
            - row "Property Value Rationale" [ref=e222]:
              - columnheader "Property" [ref=e223]
              - columnheader "Value" [ref=e224]
              - columnheader "Rationale" [ref=e225]
          - rowgroup [ref=e226]:
            - row "Duration 2.6 s Full pulse cycle per ring" [ref=e227]:
              - cell "Duration" [ref=e228]
              - cell "2.6 s" [ref=e229]
              - cell "Full pulse cycle per ring" [ref=e230]
            - row "Easing ease-in-out Smooth enter and exit — no abrupt stops" [ref=e231]:
              - cell "Easing" [ref=e232]
              - cell "ease-in-out" [ref=e233]
              - cell "Smooth enter and exit — no abrupt stops" [ref=e234]
            - row "Stagger 0.55 s Delay between ring 1 → 2 → 3" [ref=e235]:
              - cell "Stagger" [ref=e236]
              - cell "0.55 s" [ref=e237]
              - cell "Delay between ring 1 → 2 → 3" [ref=e238]
            - row "Scale 1 → 1.07 → 1 Subtle breath — keeps icon contained" [ref=e239]:
              - cell "Scale" [ref=e240]
              - cell "1 → 1.07 → 1" [ref=e241]
              - cell "Subtle breath — keeps icon contained" [ref=e242]
            - row "Opacity base → ×0.12 → base Each ring fades at its own base opacity" [ref=e243]:
              - cell "Opacity" [ref=e244]
              - cell "base → ×0.12 → base" [ref=e245]
              - cell "Each ring fades at its own base opacity" [ref=e246]
            - row "Repeat Infinity Loops forever while icon is visible" [ref=e247]:
              - cell "Repeat" [ref=e248]
              - cell "Infinity" [ref=e249]
              - cell "Loops forever while icon is visible" [ref=e250]
            - row "Reduced-motion opacity fixed, no scale/animation Rings shown static; no movement" [ref=e251]:
              - cell "Reduced-motion" [ref=e252]
              - cell "opacity fixed, no scale/animation" [ref=e253]
              - cell "Rings shown static; no movement" [ref=e254]
        - heading "Per-Ring Values" [level=3] [ref=e255]
        - table [ref=e256]:
          - rowgroup [ref=e257]:
            - row "Ring Delay Base Opacity Radius Stroke" [ref=e258]:
              - columnheader "Ring" [ref=e259]
              - columnheader "Delay" [ref=e260]
              - columnheader "Base Opacity" [ref=e261]
              - columnheader "Radius" [ref=e262]
              - columnheader "Stroke" [ref=e263]
          - rowgroup [ref=e264]:
            - row "Ring 1 (inner) 0 s 0.70 57% of radius 7.1% of size" [ref=e265]:
              - cell "Ring 1 (inner)" [ref=e266]
              - cell "0 s" [ref=e267]
              - cell "0.70" [ref=e268]
              - cell "57% of radius" [ref=e269]
              - cell "7.1% of size" [ref=e270]
            - row "Ring 2 (mid) 0.55 s 0.35 86% of radius 5.4% of size" [ref=e271]:
              - cell "Ring 2 (mid)" [ref=e272]
              - cell "0.55 s" [ref=e273]
              - cell "0.35" [ref=e274]
              - cell "86% of radius" [ref=e275]
              - cell "5.4% of size" [ref=e276]
            - row "Ring 3 (outer) 1.10 s 0.15 96% of radius 3.6% of size" [ref=e277]:
              - cell "Ring 3 (outer)" [ref=e278]
              - cell "1.10 s" [ref=e279]
              - cell "0.15" [ref=e280]
              - cell "96% of radius" [ref=e281]
              - cell "3.6% of size" [ref=e282]
    - generic [ref=e283]:
      - generic [ref=e284]:
        - heading "✓ Animate these" [level=3] [ref=e285]
        - generic [ref=e286]:
          - generic [ref=e287]: ✓
          - generic [ref=e288]: Ripple icon rings (scale + opacity pulse)
        - generic [ref=e289]:
          - generic [ref=e290]: ✓
          - generic [ref=e291]: Icon core dot (static — no animation needed)
        - generic [ref=e292]:
          - generic [ref=e293]: ✓
          - generic [ref=e294]: Notification badge appear / dismiss (fade in)
        - generic [ref=e295]:
          - generic [ref=e296]: ✓
          - generic [ref=e297]: Reward confetti burst (one-shot, non-looping)
      - generic [ref=e298]:
        - heading "✗ Keep static" [level=3] [ref=e299]
        - generic [ref=e300]:
          - generic [ref=e301]: ✗
          - generic [ref=e302]: Wordmark — 'Ripple' text must never pulse or scale
        - generic [ref=e303]:
          - generic [ref=e304]: ✗
          - generic [ref=e305]: Body copy and headings — no motion on text
        - generic [ref=e306]:
          - generic [ref=e307]: ✗
          - generic [ref=e308]: Buttons at rest — only animate on hover/press
        - generic [ref=e309]:
          - generic [ref=e310]: ✗
          - generic [ref=e311]: Page backgrounds — no breathing or parallax effects
    - generic [ref=e312]:
      - heading "Framer Motion — canonical implementation" [level=3] [ref=e313]
      - generic [ref=e314]: "const RINGS = [ { delay: 0, baseOpacity: 0.70 }, // inner { delay: 0.55, baseOpacity: 0.35 }, // mid { delay: 1.10, baseOpacity: 0.15 }, // outer ]; // prefers-reduced-motion: rings shown static, no scale or loop const shouldReduce = useReducedMotion(); <motion.circle animate={shouldReduce ? { opacity: ring.baseOpacity } : { opacity: [base, base * 0.12, base], scale: [1, 1.07, 1] }} transition={{ duration: 2.6, delay: ring.delay, repeat: Infinity, ease: \"easeInOut\" }} style={{ transformBox: \"fill-box\", transformOrigin: \"center\" }} />"
  - generic [ref=e315]:
    - heading "Accessibility Standards" [level=2] [ref=e316]
    - generic [ref=e317]:
      - generic [ref=e318]:
        - heading "Minimum Font Sizes" [level=3] [ref=e319]
        - generic [ref=e320]:
          - generic [ref=e321]:
            - generic [ref=e322]: Web
            - generic [ref=e323]:
              - paragraph [ref=e324]: 16px body
              - paragraph [ref=e325]: 12px min for captions/labels
          - generic [ref=e326]:
            - generic [ref=e327]: iOS
            - generic [ref=e328]:
              - paragraph [ref=e329]: 14px body
              - paragraph [ref=e330]: 11px min, prefer Dynamic Type
          - generic [ref=e331]:
            - generic [ref=e332]: Android
            - generic [ref=e333]:
              - paragraph [ref=e334]: 14sp body
              - paragraph [ref=e335]: 12sp min, support text scaling
        - heading "Touch Targets" [level=3] [ref=e336]
        - generic [ref=e337]:
          - generic [ref=e341]:
            - paragraph [ref=e342]: iOS (Apple HIG)
            - paragraph [ref=e343]: 44 × 44pt — Minimum tappable area
          - generic [ref=e347]:
            - paragraph [ref=e348]: Android (Material 3)
            - paragraph [ref=e349]: 48 × 48dp — Minimum touch target
          - generic [ref=e353]:
            - paragraph [ref=e354]: Ripple standard
            - paragraph [ref=e355]: 48 × 48px — Applies to all share & copy buttons
      - generic [ref=e356]:
        - heading "Motion — prefers-reduced-motion" [level=3] [ref=e357]
        - generic [ref=e359]: "@media (prefers-reduced-motion: reduce) { * { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; scroll-behavior: auto !important; } } /* Ripple-specific: disable wave animations */ .ripple-wave-animation { animation: none; } /* Fade-only alternative */ @media (prefers-reduced-motion: no-preference) { .ripple-wave-animation { animation: ripple-expand 1.2s ease-out; } }"
        - heading "Icon Clarity at 24px" [level=3] [ref=e360]
        - generic [ref=e361]:
          - generic [ref=e362]:
            - generic [ref=e363]: ✓
            - generic [ref=e364]:
              - text: Stroke weight ≥ 1.5px
              - generic [ref=e365]: — Ensure legibility at minimum size
          - generic [ref=e366]:
            - generic [ref=e367]: ✓
            - generic [ref=e368]:
              - text: Filled vs outlined
              - generic [ref=e369]: — Use filled icons for active states, outlined for inactive
          - generic [ref=e370]:
            - generic [ref=e371]: ✓
            - generic [ref=e372]:
              - text: Optical sizing
              - generic [ref=e373]: — Scale from 16px (compact) to 32px (touch) — test all
          - generic [ref=e374]:
            - generic [ref=e375]: ✓
            - generic [ref=e376]:
              - text: Color contrast
              - generic [ref=e377]: — Icon against bg must meet WCAG AA (4.5:1 for <24px)
          - generic [ref=e378]:
            - generic [ref=e379]: ✓
            - generic [ref=e380]:
              - text: Label pairing
              - generic [ref=e381]: — All icons in nav must have visible text labels (mobile)
  - generic [ref=e382]:
    - heading "Design Tokens — Export" [level=2] [ref=e383]
    - generic [ref=e384]:
      - generic [ref=e385]:
        - heading "CSS Custom Properties" [level=3] [ref=e386]
        - generic [ref=e387]: ":root { /* Brand palette */ --ripple-primary: #0EA5E9; /* oklch(67% 0.19 220) */ --ripple-primary-dark: #0369A1; /* oklch(48% 0.16 220) */ --ripple-accent: #F97316; /* oklch(68% 0.21 50) */ --ripple-bg: #F0FAFF; /* oklch(97% 0.02 220) */ --ripple-surface: #FFFFFF; --ripple-text: #0F172A; /* oklch(15% 0.02 264) */ --ripple-text-muted: #64748B; /* Typography */ --ripple-font-display: 'Nunito', sans-serif; --ripple-font-body: 'Inter', sans-serif; --ripple-font-code: 'JetBrains Mono', monospace; /* Min sizes per guidelines */ --ripple-text-min-web: 16px; --ripple-text-min-mobile: 14px; --ripple-text-min-caption: 12px; /* Touch targets per guidelines */ --ripple-touch-target: 48px; /* 44pt iOS / 48dp Android */ --ripple-radius-sm: 8px; --ripple-radius-md: 12px; --ripple-radius-lg: 20px; }"
      - generic [ref=e388]:
        - heading "Tailwind Config — theme.extend" [level=3] [ref=e389]
        - generic [ref=e390]: "// tailwind.config.ts export default { theme: { extend: { colors: { ripple: { primary: '#0EA5E9', 'primary-dark': '#0369A1', accent: '#F97316', bg: '#F0FAFF', surface: '#FFFFFF', text: '#0F172A', muted: '#64748B', neutral: { 50: '#F0FAFF', 500: '#0EA5E9', 700: '#0369A1', 900: '#0C4A6E', }, }, }, fontFamily: { display: [\"'Nunito'\", 'sans-serif'], body: [\"'Inter'\", 'sans-serif'], code: [\"'JetBrains Mono'\", 'monospace'], }, fontSize: { /* Accessibility minimums */ 'ripple-min-web': ['16px', { lineHeight: '24px' }], 'ripple-min-mobile': ['14px', { lineHeight: '20px' }], 'ripple-caption': ['12px', { lineHeight: '16px' }], }, minHeight: { 'touch': '48px' }, minWidth: { 'touch': '48px' }, borderRadius: { 'ripple-sm': '8px', 'ripple-md': '12px', 'ripple-lg': '20px', }, }, }, };"
```

# Test source

```ts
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
> 191 |       .elementHandle({ timeout: 5_000 });
      |        ^ TimeoutError: locator.elementHandle: Timeout 5000ms exceeded.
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