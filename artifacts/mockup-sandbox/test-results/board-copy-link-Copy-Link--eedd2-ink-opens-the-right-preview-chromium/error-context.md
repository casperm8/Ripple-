# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: board-copy-link.spec.ts >> Copy Link — correct URL for each board >> Board "Brand in Action" — copied link opens the right preview
- Location: e2e/board-copy-link.spec.ts:61:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: page.waitForLoadState: Test timeout of 30000ms exceeded.
```

# Page snapshot

```yaml
- generic [ref=e3]:
  - generic [ref=e4]:
    - img [ref=e5]
    - generic [ref=e10]:
      - paragraph [ref=e11]: Ripple — Brand Identity Kit
      - heading "Visual Design System Canvas" [level=1] [ref=e12]
    - generic [ref=e13]:
      - generic [ref=e14]:
        - paragraph [ref=e15]: 4 boards · June 2026
        - paragraph [ref=e16]: "\"Every referral creates a ripple.\""
      - button "⬇ Download PDF" [ref=e18] [cursor=pointer]
  - generic [ref=e19]:
    - generic [ref=e20]:
      - generic [ref=e21]:
        - generic [ref=e24]: Board 1Color & Typography
        - generic [ref=e25]:
          - button "Copy link to Color & Typography" [ref=e27] [cursor=pointer]:
            - img [ref=e28]
            - text: Link
          - button "⬇PDF" [ref=e32] [cursor=pointer]
          - link "Open ↗" [ref=e33] [cursor=pointer]:
            - /url: /__mockup/preview/ripple/Board1ColorTypography
      - paragraph [ref=e35]: Palette, type specimen, contrast audit, dark mode
      - iframe [ref=e37]:
        - generic [ref=f1e3]:
          - generic [ref=f1e4]:
            - generic [ref=f1e5]: Board 1 of 4 — Ripple Brand Kit
            - heading "Color & Typography" [level=1] [ref=f1e6]
          - generic [ref=f1e7]:
            - generic [ref=f1e8]:
              - heading "Core Palette" [level=3] [ref=f1e9]
              - generic [ref=f1e12]:
                - generic [ref=f1e13]: Primary
                - generic [ref=f1e14]: "#0EA5E9"
                - generic [ref=f1e15]: oklch(67% 0.19 220)
              - generic [ref=f1e18]:
                - generic [ref=f1e19]: Accent
                - generic [ref=f1e20]: "#F97316"
                - generic [ref=f1e21]: oklch(68% 0.21 50)
              - generic [ref=f1e24]:
                - generic [ref=f1e25]: Background
                - generic [ref=f1e26]: "#F0FAFF"
                - generic [ref=f1e27]: oklch(97% 0.02 220)
              - generic [ref=f1e30]:
                - generic [ref=f1e31]: Surface
                - generic [ref=f1e32]: "#FFFFFF"
                - generic [ref=f1e33]: oklch(100% 0 0)
              - generic [ref=f1e36]:
                - generic [ref=f1e37]: Text
                - generic [ref=f1e38]: "#0F172A"
                - generic [ref=f1e39]: oklch(15% 0.02 264)
            - generic [ref=f1e40]:
              - heading "Design Tokens — CSS Custom Properties" [level=3] [ref=f1e41]
              - generic [ref=f1e42]: ":root { --color-primary: #0EA5E9; --color-primary-oklch: oklch(67% 0.19 220); --color-accent: #F97316; --color-accent-oklch: oklch(68% 0.21 50); --color-bg: #F0FAFF; --color-surface: #FFFFFF; --color-text: #0F172A; --font-display: 'Nunito', sans-serif; --font-body: 'Inter', sans-serif; --radius-sm: 8px; --radius-md: 12px; --radius-lg: 20px; --radius-xl: 28px; }"
          - generic [ref=f1e43]:
            - heading "Neutral Scale — Tinted toward Primary Hue 220" [level=3] [ref=f1e44]
            - generic [ref=f1e45]:
              - generic [ref=f1e46]:
                - generic [ref=f1e47]: "50"
                - generic [ref=f1e48]: "#F0FAFF"
              - generic [ref=f1e49]:
                - generic [ref=f1e50]: "100"
                - generic [ref=f1e51]: "#E0F4FE"
              - generic [ref=f1e52]:
                - generic [ref=f1e53]: "200"
                - generic [ref=f1e54]: "#BAE6FD"
              - generic [ref=f1e55]:
                - generic [ref=f1e56]: "300"
                - generic [ref=f1e57]: "#7DD3FC"
              - generic [ref=f1e58]:
                - generic [ref=f1e59]: "400"
                - generic [ref=f1e60]: "#38BDF8"
              - generic [ref=f1e61]:
                - generic [ref=f1e62]: "500"
                - generic [ref=f1e63]: "#0EA5E9"
              - generic [ref=f1e64]:
                - generic [ref=f1e65]: "600"
                - generic [ref=f1e66]: "#0284C7"
              - generic [ref=f1e67]:
                - generic [ref=f1e68]: "700"
                - generic [ref=f1e69]: "#0369A1"
              - generic [ref=f1e70]:
                - generic [ref=f1e71]: "800"
                - generic [ref=f1e72]: "#075985"
              - generic [ref=f1e73]:
                - generic [ref=f1e74]: "900"
                - generic [ref=f1e75]: "#0C4A6E"
          - generic [ref=f1e76]:
            - heading "Type Specimen" [level=3] [ref=f1e77]
            - paragraph [ref=f1e78]:
              - text: "Display & headings:"
              - strong [ref=f1e79]: Nunito
              - text: "— Body & UI:"
              - strong [ref=f1e80]: Inter
            - generic [ref=f1e81]:
              - generic [ref=f1e82]:
                - generic [ref=f1e83]: Display
                - generic [ref=f1e84]: Find codes. Share codes.
                - generic [ref=f1e85]: display / 48px / 800
              - generic [ref=f1e86]:
                - generic [ref=f1e87]: H1
                - generic [ref=f1e88]: Every referral creates a ripple.
                - generic [ref=f1e89]: h1 / 36px / 700
              - generic [ref=f1e90]:
                - generic [ref=f1e91]: H2
                - generic [ref=f1e92]: Join the community today.
                - generic [ref=f1e93]: h2 / 28px / 700
              - generic [ref=f1e94]:
                - generic [ref=f1e95]: H3
                - generic [ref=f1e96]: Your referral codes, all in one place.
                - generic [ref=f1e97]: h3 / 22px / 600
              - generic [ref=f1e98]:
                - generic [ref=f1e99]: Body
                - generic [ref=f1e100]: Share your unique codes with the community and start earning rewards together.
                - generic [ref=f1e101]: body / 16px / 400
              - generic [ref=f1e102]:
                - generic [ref=f1e103]: Small
                - generic [ref=f1e104]: Use this code at checkout to save 20% on your first order.
                - generic [ref=f1e105]: small / 14px / 400
              - generic [ref=f1e106]:
                - generic [ref=f1e107]: Caption
                - generic [ref=f1e108]: REFERRAL CODE • EXPIRES IN 30 DAYS
                - generic [ref=f1e109]: caption / 12px / 500 uppercase
          - generic [ref=f1e110]:
            - heading "WCAG AA Contrast Audit" [level=3] [ref=f1e111]
            - table [ref=f1e113]:
              - rowgroup [ref=f1e114]:
                - row "Preview Background Foreground Ratio AA AAA Notes" [ref=f1e115]:
                  - columnheader "Preview" [ref=f1e116]
                  - columnheader "Background" [ref=f1e117]
                  - columnheader "Foreground" [ref=f1e118]
                  - columnheader "Ratio" [ref=f1e119]
                  - columnheader "AA" [ref=f1e120]
                  - columnheader "AAA" [ref=f1e121]
                  - columnheader "Notes" [ref=f1e122]
              - rowgroup [ref=f1e123]:
                - row "Aa Text/900 White 18.1:1 Pass Pass" [ref=f1e124]:
                  - cell "Aa" [ref=f1e125]:
                    - generic [ref=f1e126]: Aa
                  - cell "Text/900" [ref=f1e127]:
                    - generic [ref=f1e128]: Text/900
                  - cell "White" [ref=f1e130]:
                    - generic [ref=f1e131]: White
                  - cell "18.1:1" [ref=f1e133]
                  - cell "Pass" [ref=f1e134]:
                    - generic [ref=f1e135]: Pass
                  - cell "Pass" [ref=f1e136]:
                    - generic [ref=f1e137]: Pass
                  - cell [ref=f1e138]
                - row "Aa Primary/500 White 3.0:1 Fail — Use for large text only" [ref=f1e139]:
                  - cell "Aa" [ref=f1e140]:
                    - generic [ref=f1e141]: Aa
                  - cell "Primary/500" [ref=f1e142]:
                    - generic [ref=f1e143]: Primary/500
                  - cell "White" [ref=f1e145]:
                    - generic [ref=f1e146]: White
                  - cell "3.0:1" [ref=f1e148]
                  - cell "Fail" [ref=f1e149]:
                    - generic [ref=f1e150]: Fail
                  - cell "—" [ref=f1e151]:
                    - generic [ref=f1e152]: —
                  - cell "Use for large text only" [ref=f1e153]
                - row "Aa Primary/700 White 5.9:1 Pass —" [ref=f1e154]:
                  - cell "Aa" [ref=f1e155]:
                    - generic [ref=f1e156]: Aa
                  - cell "Primary/700" [ref=f1e157]:
                    - generic [ref=f1e158]: Primary/700
                  - cell "White" [ref=f1e160]:
                    - generic [ref=f1e161]: White
                  - cell "5.9:1" [ref=f1e163]
                  - cell "Pass" [ref=f1e164]:
                    - generic [ref=f1e165]: Pass
                  - cell "—" [ref=f1e166]:
                    - generic [ref=f1e167]: —
                  - cell [ref=f1e168]
                - row "Aa Accent/500 White 3.1:1 Fail — Use for large text only" [ref=f1e169]:
                  - cell "Aa" [ref=f1e170]:
                    - generic [ref=f1e171]: Aa
                  - cell "Accent/500" [ref=f1e172]:
                    - generic [ref=f1e173]: Accent/500
                  - cell "White" [ref=f1e175]:
                    - generic [ref=f1e176]: White
                  - cell "3.1:1" [ref=f1e178]
                  - cell "Fail" [ref=f1e179]:
                    - generic [ref=f1e180]: Fail
                  - cell "—" [ref=f1e181]:
                    - generic [ref=f1e182]: —
                  - cell "Use for large text only" [ref=f1e183]
                - row "Aa Accent/500 Text 4.6:1 Pass —" [ref=f1e184]:
                  - cell "Aa" [ref=f1e185]:
                    - generic [ref=f1e186]: Aa
                  - cell "Accent/500" [ref=f1e187]:
                    - generic [ref=f1e188]: Accent/500
                  - cell "Text" [ref=f1e190]:
                    - generic [ref=f1e191]: Text
                  - cell "4.6:1" [ref=f1e193]
                  - cell "Pass" [ref=f1e194]:
                    - generic [ref=f1e195]: Pass
                  - cell "—" [ref=f1e196]:
                    - generic [ref=f1e197]: —
                  - cell [ref=f1e198]
                - row "Aa Background Text 17.4:1 Pass Pass" [ref=f1e199]:
                  - cell "Aa" [ref=f1e200]:
                    - generic [ref=f1e201]: Aa
                  - cell "Background" [ref=f1e202]:
                    - generic [ref=f1e203]: Background
                  - cell "Text" [ref=f1e205]:
                    - generic [ref=f1e206]: Text
                  - cell "17.4:1" [ref=f1e208]
                  - cell "Pass" [ref=f1e209]:
                    - generic [ref=f1e210]: Pass
                  - cell "Pass" [ref=f1e211]:
                    - generic [ref=f1e212]: Pass
                  - cell [ref=f1e213]
                - row "Aa Surface Muted 4.7:1 Pass —" [ref=f1e214]:
                  - cell "Aa" [ref=f1e215]:
                    - generic [ref=f1e216]: Aa
                  - cell "Surface" [ref=f1e217]:
                    - generic [ref=f1e218]: Surface
                  - cell "Muted" [ref=f1e220]:
                    - generic [ref=f1e221]: Muted
                  - cell "4.7:1" [ref=f1e223]
                  - cell "Pass" [ref=f1e224]:
                    - generic [ref=f1e225]: Pass
                  - cell "—" [ref=f1e226]:
                    - generic [ref=f1e227]: —
                  - cell [ref=f1e228]
          - generic [ref=f1e230]:
            - heading "Dark Mode Variant" [level=3] [ref=f1e231]
            - generic [ref=f1e232]:
              - generic [ref=f1e233]:
                - generic [ref=f1e236]:
                  - generic [ref=f1e237]: Background
                  - generic [ref=f1e238]: "#0F1829"
                - generic [ref=f1e241]:
                  - generic [ref=f1e242]: Surface
                  - generic [ref=f1e243]: "#162035"
                - generic [ref=f1e246]:
                  - generic [ref=f1e247]: Border
                  - generic [ref=f1e248]: "#1E3048"
                - generic [ref=f1e251]:
                  - generic [ref=f1e252]: Text Primary
                  - generic [ref=f1e253]: "#F8FAFC"
                - generic [ref=f1e256]:
                  - generic [ref=f1e257]: Text Muted
                  - generic [ref=f1e258]: "#94A3B8"
                - generic [ref=f1e261]:
                  - generic [ref=f1e262]: Primary
                  - generic [ref=f1e263]: "#38BDF8"
              - generic [ref=f1e264]:
                - paragraph [ref=f1e265]: Every referral creates a ripple.
                - paragraph [ref=f1e266]: Share your code with the community and start earning together.
                - generic [ref=f1e267]:
                  - button "Share my code" [ref=f1e268] [cursor=pointer]
                  - button "Browse codes" [ref=f1e269] [cursor=pointer]
              - paragraph [ref=f1e271]: Dark mode uses oklch(15-20% 0.01-0.03 220) backgrounds, keeping the teal hue consistent. Primary color lightens to /400 (#38BDF8) for legibility.
          - generic [ref=f1e272]:
            - heading "Design Tokens — Export" [level=2] [ref=f1e273]
            - generic [ref=f1e274]:
              - generic [ref=f1e275]:
                - heading "CSS Custom Properties" [level=3] [ref=f1e276]
                - generic [ref=f1e277]: ":root { /* Core palette */ --ripple-primary: #0EA5E9; /* oklch(67% 0.19 220) */ --ripple-primary-dark: #0369A1; /* oklch(48% 0.16 220) */ --ripple-accent: #F97316; /* oklch(68% 0.21 50) */ --ripple-bg: #F0FAFF; /* oklch(97% 0.02 220) */ --ripple-surface: #FFFFFF; --ripple-text: #0F172A; /* oklch(15% 0.02 264) */ --ripple-text-muted: #64748B; /* Neutral scale — hue 220 tinted */ --ripple-neutral-50: #F0FAFF; --ripple-neutral-100: #E0F4FE; --ripple-neutral-200: #BAE6FD; --ripple-neutral-300: #7DD3FC; --ripple-neutral-400: #38BDF8; --ripple-neutral-500: #0EA5E9; --ripple-neutral-600: #0284C7; --ripple-neutral-700: #0369A1; --ripple-neutral-800: #075985; --ripple-neutral-900: #0C4A6E; /* Typography */ --ripple-font-display: 'Nunito', sans-serif; --ripple-font-body: 'Inter', sans-serif; --ripple-font-code: 'JetBrains Mono', monospace; /* Spacing / radius */ --ripple-radius-sm: 8px; --ripple-radius-md: 12px; --ripple-radius-lg: 20px; --ripple-radius-xl: 28px; }"
              - generic [ref=f1e278]:
                - heading "Tailwind Config — theme.extend" [level=3] [ref=f1e279]
                - generic [ref=f1e280]: "// tailwind.config.ts import type { Config } from 'tailwindcss'; export default { theme: { extend: { colors: { ripple: { primary: '#0EA5E9', 'primary-dark': '#0369A1', accent: '#F97316', bg: '#F0FAFF', surface: '#FFFFFF', text: '#0F172A', muted: '#64748B', neutral: { 50: '#F0FAFF', 100: '#E0F4FE', 200: '#BAE6FD', 300: '#7DD3FC', 400: '#38BDF8', 500: '#0EA5E9', 600: '#0284C7', 700: '#0369A1', 800: '#075985', 900: '#0C4A6E', }, }, }, fontFamily: { display: [\"'Nunito'\", 'sans-serif'], body: [\"'Inter'\", 'sans-serif'], code: [\"'JetBrains Mono'\", 'monospace'], }, borderRadius: { 'ripple-sm': '8px', 'ripple-md': '12px', 'ripple-lg': '20px', 'ripple-xl': '28px', }, }, }, } satisfies Config;"
    - generic [ref=e38]:
      - generic [ref=e39]:
        - generic [ref=e42]: Board 2Logo Concepts
        - generic [ref=e43]:
          - button "Copy link to Logo Concepts" [ref=e45] [cursor=pointer]:
            - img [ref=e46]
            - text: Link
          - button "⬇PDF" [ref=e50] [cursor=pointer]
          - link "Open ↗" [ref=e51] [cursor=pointer]:
            - /url: /__mockup/preview/ripple/Board2LogoConcepts
      - paragraph [ref=e53]: Wordmark, icon+text, icon-only, app icon, SVG source
      - iframe [ref=e55]:
        - generic [ref=f2e3]:
          - generic [ref=f2e4]:
            - generic [ref=f2e5]: Board 2 of 4 — Ripple Brand Kit
            - heading "Logo Concepts" [level=1] [ref=f2e6]
          - generic [ref=f2e7]:
            - generic [ref=f2e8]:
              - heading "A — Wordmark" [level=3] [ref=f2e9]
              - paragraph [ref=f2e10]: "Full logotype: ripple-wave icon + \"Ripple\" in Nunito 800"
              - generic [ref=f2e11]:
                - generic [ref=f2e12]:
                  - img [ref=f2e14]:
                    - generic [ref=f2e19]: Ripple
                  - paragraph [ref=f2e20]: On white
                - generic [ref=f2e21]:
                  - img [ref=f2e23]:
                    - generic [ref=f2e28]: Ripple
                  - paragraph [ref=f2e29]: On dark
                - generic [ref=f2e30]:
                  - img [ref=f2e32]:
                    - generic [ref=f2e37]: Ripple
                  - paragraph [ref=f2e38]: On primary
            - generic [ref=f2e39]:
              - heading "B — Icon + Text Horizontal Lockup" [level=3] [ref=f2e40]
              - paragraph [ref=f2e41]: Larger icon with tagline — for headers and profile sections
              - generic [ref=f2e42]:
                - generic [ref=f2e43]:
                  - img [ref=f2e45]:
                    - generic [ref=f2e49]: Ripple
                    - generic [ref=f2e50]: REFERRAL COMMUNITY
                  - paragraph [ref=f2e51]: On brand background
                - generic [ref=f2e52]:
                  - img [ref=f2e54]:
                    - generic [ref=f2e58]: Ripple
                    - generic [ref=f2e59]: REFERRAL COMMUNITY
                  - paragraph [ref=f2e60]: On dark
                - generic [ref=f2e61]:
                  - img [ref=f2e63]:
                    - generic [ref=f2e67]: Ripple
                    - generic [ref=f2e68]: REFERRAL COMMUNITY
                  - paragraph [ref=f2e69]: On white
          - generic [ref=f2e70]:
            - generic [ref=f2e71]:
              - heading "C — Icon Only Mark" [level=3] [ref=f2e72]
              - paragraph [ref=f2e73]: Concentric arcs / ripple motif — standalone mark and favicon
              - generic [ref=f2e74]:
                - generic [ref=f2e75]:
                  - img [ref=f2e77]
                  - paragraph [ref=f2e82]: On white
                - generic [ref=f2e83]:
                  - img [ref=f2e85]
                  - paragraph [ref=f2e90]: On bg
                - generic [ref=f2e91]:
                  - img [ref=f2e93]
                  - paragraph [ref=f2e98]: On dark
              - generic [ref=f2e99]:
                - paragraph [ref=f2e100]: 32px Favicon Preview
                - generic [ref=f2e101]:
                  - img [ref=f2e103]
                  - img [ref=f2e109]
                  - img [ref=f2e115]
                  - generic [ref=f2e120]: 32 × 32px
            - generic [ref=f2e121]:
              - heading "D — Rounded-Square App Icon" [level=3] [ref=f2e122]
              - paragraph [ref=f2e123]: iOS/Android app store icon — gradient background with white ripple mark
              - generic [ref=f2e124]:
                - generic [ref=f2e125]:
                  - img [ref=f2e126]
                  - paragraph [ref=f2e132]: 120 × 120px
                - generic [ref=f2e133]:
                  - img [ref=f2e134]
                  - paragraph [ref=f2e140]: 80 × 80px
                - generic [ref=f2e141]:
                  - img [ref=f2e142]
                  - paragraph [ref=f2e148]: 48 × 48px
                - generic [ref=f2e149]:
                  - img [ref=f2e150]
                  - paragraph [ref=f2e156]: 32 × 32px
              - paragraph [ref=f2e158]:
                - text: "Gradient:"
                - strong [ref=f2e159]: "#38BDF8 → #0284C7"
                - text: "(135°) · Corner radius: 22.5% · Mark: white"
          - generic [ref=f2e160]:
            - heading "Design Tokens — Export" [level=2] [ref=f2e161]
            - generic [ref=f2e162]:
              - generic [ref=f2e163]:
                - heading "CSS Custom Properties" [level=3] [ref=f2e164]
                - generic [ref=f2e165]: ":root { --ripple-primary: #0EA5E9; --ripple-primary-dark: #0369A1; --ripple-accent: #F97316; --ripple-bg: #F0FAFF; --ripple-surface: #FFFFFF; --ripple-text: #0F172A; --ripple-font-display: 'Nunito', sans-serif; --ripple-font-body: 'Inter', sans-serif; --ripple-radius-sm: 8px; --ripple-radius-md: 12px; --ripple-radius-lg: 20px; --ripple-radius-xl: 28px; /* App icon gradient */ --ripple-icon-grad-from: #38BDF8; --ripple-icon-grad-to: #0284C7; --ripple-icon-radius: 22.5%; /* ~18px on 80px icon */ }"
              - generic [ref=f2e166]:
                - heading "Tailwind Config — theme.extend" [level=3] [ref=f2e167]
                - generic [ref=f2e168]: "// tailwind.config.ts export default { theme: { extend: { colors: { ripple: { primary: '#0EA5E9', 'primary-dark': '#0369A1', accent: '#F97316', bg: '#F0FAFF', surface: '#FFFFFF', text: '#0F172A', }, }, fontFamily: { display: [\"'Nunito'\", 'sans-serif'], body: [\"'Inter'\", 'sans-serif'], }, borderRadius: { 'ripple-sm': '8px', 'ripple-md': '12px', 'ripple-lg': '20px', 'ripple-xl': '28px', }, backgroundImage: { 'ripple-icon': 'linear-gradient(135deg,#38BDF8,#0284C7)', }, }, }, };"
          - generic [ref=f2e169]:
            - generic [ref=f2e170]:
              - heading "Single-Color / Monochrome Versions" [level=3] [ref=f2e171]
              - paragraph [ref=f2e172]: For print, embossing, single-ink contexts
              - generic [ref=f2e173]:
                - generic [ref=f2e174]:
                  - img [ref=f2e176]:
                    - generic [ref=f2e181]: Ripple
                  - paragraph [ref=f2e182]: Monochrome black
                - generic [ref=f2e183]:
                  - img [ref=f2e185]:
                    - generic [ref=f2e190]: Ripple
                  - paragraph [ref=f2e191]: Monochrome white
                - generic [ref=f2e192]:
                  - img [ref=f2e194]:
                    - generic [ref=f2e199]: Ripple
                  - paragraph [ref=f2e200]: Greyscale mid
                - generic [ref=f2e201]:
                  - img [ref=f2e203]:
                    - generic [ref=f2e208]: Ripple
                  - paragraph [ref=f2e209]: Brand blue (single)
            - generic [ref=f2e210]:
              - heading "SVG Source — Wordmark (Export Ready)" [level=3] [ref=f2e211]
              - paragraph [ref=f2e212]: Copy and paste the inline SVG into your project
              - generic [ref=f2e213]: <svg width="220" height="48" viewBox="0 0 220 48" fill="none" xmlns="http://www.w3.org/2000/svg"> <!-- Ripple icon mark --> <circle cx="24" cy="24" r="6" fill="#0EA5E9"/> <circle cx="24" cy="24" r="12" stroke="#0EA5E9" stroke-width="2.5" opacity="0.7"/> <circle cx="24" cy="24" r="20" stroke="#0EA5E9" stroke-width="2" opacity="0.35"/> <circle cx="24" cy="24" r="23" stroke="#0EA5E9" stroke-width="1.2" opacity="0.15"/> <!-- Wordmark --> <text x="54" y="34" font-family="'Nunito', sans-serif" font-weight="800" font-size="28" fill="#0F172A" letter-spacing="-0.5">Ripple</text> </svg>
    - generic [ref=e56]:
      - generic [ref=e57]:
        - generic [ref=e60]: Board 3Brand in Action
        - generic [ref=e61]:
          - button "Copy link to Brand in Action" [ref=e63] [cursor=pointer]:
            - img [ref=e64]
            - text: Link
          - button "⬇PDF" [ref=e68] [cursor=pointer]
          - link "Open ↗" [ref=e69] [cursor=pointer]:
            - /url: /__mockup/preview/ripple/Board3BrandInAction
      - paragraph [ref=e71]: Mobile feed, share card, app store listing
      - iframe [ref=e73]:
        - generic [ref=f3e3]:
          - generic [ref=f3e4]:
            - generic [ref=f3e5]: Board 3 of 4 — Ripple Brand Kit
            - heading "Brand in Action" [level=1] [ref=f3e6]
          - generic [ref=f3e7]:
            - generic [ref=f3e8]:
              - heading "Home / Feed Screen" [level=3] [ref=f3e9]
              - generic [ref=f3e10]:
                - generic [ref=f3e13]:
                  - generic [ref=f3e14]:
                    - generic [ref=f3e15]:
                      - img [ref=f3e16]
                      - generic [ref=f3e21]: Ripple
                    - img [ref=f3e23]
                  - paragraph [ref=f3e25]: Good morning, Taylor!
                  - paragraph [ref=f3e26]: 3 new codes posted today
                - generic [ref=f3e27]:
                  - generic [ref=f3e28]:
                    - generic [ref=f3e29]: All
                    - generic [ref=f3e30]: Trending
                    - generic [ref=f3e31]: New
                    - generic [ref=f3e32]: My Saves
                  - generic [ref=f3e33]:
                    - generic [ref=f3e34]:
                      - generic [ref=f3e35]:
                        - generic [ref=f3e36]:
                          - generic [ref=f3e38]: A
                          - generic [ref=f3e39]:
                            - paragraph [ref=f3e40]: Airbnb
                            - paragraph [ref=f3e41]: by Jordan M.
                        - generic [ref=f3e42]: 🔥 Hot
                      - generic [ref=f3e43]:
                        - generic [ref=f3e44]: RIPPLE20
                        - img [ref=f3e46]
                      - paragraph [ref=f3e49]: Save $20 on your first stay
                      - generic [ref=f3e50]:
                        - generic [ref=f3e51]: 48 saves
                        - button "Share" [ref=f3e53] [cursor=pointer]:
                          - img [ref=f3e54]
                          - text: Share
                    - generic [ref=f3e56]:
                      - generic [ref=f3e58]:
                        - generic [ref=f3e60]: R
                        - generic [ref=f3e61]:
                          - paragraph [ref=f3e62]: Robinhood
                          - paragraph [ref=f3e63]: by Alex K.
                      - generic [ref=f3e64]:
                        - generic [ref=f3e65]: RIP-INVEST
                        - img [ref=f3e67]
                      - paragraph [ref=f3e70]: Free stock worth up to $200
                      - generic [ref=f3e71]:
                        - generic [ref=f3e72]: 132 saves
                        - button "Share" [ref=f3e74] [cursor=pointer]:
                          - img [ref=f3e75]
                          - text: Share
                    - generic [ref=f3e77]:
                      - generic [ref=f3e78]:
                        - generic [ref=f3e79]:
                          - generic [ref=f3e81]: D
                          - generic [ref=f3e82]:
                            - paragraph [ref=f3e83]: DoorDash
                            - paragraph [ref=f3e84]: by Sam T.
                        - generic [ref=f3e85]: 🔥 Hot
                      - generic [ref=f3e86]:
                        - generic [ref=f3e87]: RIPPLE50
                        - img [ref=f3e89]
                      - paragraph [ref=f3e92]: 50% off first 2 orders
                      - generic [ref=f3e93]:
                        - generic [ref=f3e94]: 89 saves
                        - button "Share" [ref=f3e96] [cursor=pointer]:
                          - img [ref=f3e97]
                          - text: Share
            - generic [ref=f3e100]:
              - generic [ref=f3e101]:
                - heading "Share Sheet / Referral Card" [level=3] [ref=f3e102]
                - generic [ref=f3e103]:
                  - generic [ref=f3e104]:
                    - img [ref=f3e105]
                    - generic [ref=f3e110]:
                      - paragraph [ref=f3e111]: Ripple Referral
                      - paragraph [ref=f3e112]: Shared by Taylor K.
                  - paragraph [ref=f3e113]: Save $20 on your first Airbnb stay!
                  - paragraph [ref=f3e114]: Use my code and we both earn rewards
                  - generic [ref=f3e115]:
                    - generic [ref=f3e116]: RIPPLE20
                    - button "Copy" [ref=f3e117] [cursor=pointer]:
                      - img [ref=f3e118]
                      - text: Copy
                  - generic [ref=f3e121]:
                    - generic [ref=f3e122]:
                      - generic [ref=f3e123]: 💬
                      - paragraph [ref=f3e124]: Messages
                    - generic [ref=f3e125]:
                      - generic [ref=f3e126]: 💚
                      - paragraph [ref=f3e127]: WhatsApp
                    - generic [ref=f3e128]:
                      - generic [ref=f3e129]: 🐦
                      - paragraph [ref=f3e130]: Twitter
                    - generic [ref=f3e131]:
                      - generic [ref=f3e132]: ···
                      - paragraph [ref=f3e133]: More
              - generic [ref=f3e134]:
                - heading "App Store Listing" [level=3] [ref=f3e135]
                - generic [ref=f3e136]:
                  - generic [ref=f3e137]:
                    - img [ref=f3e139]
                    - generic [ref=f3e144]:
                      - paragraph [ref=f3e145]: Ripple
                      - paragraph [ref=f3e146]: Referral Code Community
                      - generic [ref=f3e147]:
                        - generic [ref=f3e148]:
                          - img [ref=f3e149]
                          - img [ref=f3e151]
                          - img [ref=f3e153]
                          - img [ref=f3e155]
                          - img [ref=f3e157]
                        - generic [ref=f3e159]: 4.9 · 12.4K ratings
                    - button "GET" [ref=f3e160] [cursor=pointer]
                  - generic [ref=f3e161]:
                    - generic [ref=f3e162]:
                      - generic [ref=f3e163]:
                        - paragraph [ref=f3e164]: CATEGORY
                        - paragraph [ref=f3e165]: Social
                      - generic [ref=f3e166]:
                        - paragraph [ref=f3e167]: SIZE
                        - paragraph [ref=f3e168]: 34.2 MB
                      - generic [ref=f3e169]:
                        - paragraph [ref=f3e170]: AGE
                        - paragraph [ref=f3e171]: 4+
                      - generic [ref=f3e172]:
                        - paragraph [ref=f3e173]: DEVELOPER
                        - paragraph [ref=f3e174]: Ripple Inc.
                    - paragraph [ref=f3e175]:
                      - strong [ref=f3e176]: Find codes. Share codes. Earn together.
                      - text: Ripple is the community for referral codes — discover codes your friends are using, share your own, and start earning rewards together.
                    - generic [ref=f3e177]:
                      - generic [ref=f3e178]: Referrals
                      - generic [ref=f3e179]: Savings
                      - generic [ref=f3e180]: Community
                      - generic [ref=f3e181]: Rewards
                      - generic [ref=f3e182]: Sharing
          - generic [ref=f3e183]:
            - heading "Design Tokens — Export" [level=2] [ref=f3e184]
            - generic [ref=f3e185]:
              - generic [ref=f3e186]:
                - heading "CSS Custom Properties" [level=3] [ref=f3e187]
                - generic [ref=f3e188]: ":root { --ripple-primary: #0EA5E9; /* share buttons, links */ --ripple-primary-dark: #0369A1; /* hover, focus states */ --ripple-accent: #F97316; /* CTA share button */ --ripple-bg: #F0FAFF; /* feed background */ --ripple-surface: #FFFFFF; /* cards */ --ripple-text: #0F172A; /* headings */ --ripple-text-muted: #64748B; /* secondary text */ --ripple-code-bg: #F0FAFF; /* referral code chips */ --ripple-font-display: 'Nunito', sans-serif; --ripple-font-body: 'Inter', sans-serif; --ripple-font-code: 'JetBrains Mono', monospace; --ripple-radius-card: 14px; --ripple-radius-chip: 8px; --ripple-radius-sheet: 24px; }"
              - generic [ref=f3e189]:
                - heading "Tailwind Config — theme.extend" [level=3] [ref=f3e190]
                - generic [ref=f3e191]: "// tailwind.config.ts export default { theme: { extend: { colors: { ripple: { primary: '#0EA5E9', 'primary-dark': '#0369A1', accent: '#F97316', bg: '#F0FAFF', surface: '#FFFFFF', text: '#0F172A', muted: '#64748B', 'code-bg': '#F0FAFF', }, }, fontFamily: { display: [\"'Nunito'\", 'sans-serif'], body: [\"'Inter'\", 'sans-serif'], code: [\"'JetBrains Mono'\", 'monospace'], }, borderRadius: { 'ripple-card': '14px', 'ripple-chip': '8px', 'ripple-sheet': '24px', }, }, }, };"
    - generic [ref=e74]:
      - generic [ref=e75]:
        - generic [ref=e78]: Board 4Brand Guidelines
        - generic [ref=e79]:
          - button "Copy link to Brand Guidelines" [ref=e81] [cursor=pointer]:
            - img [ref=e82]
            - text: Link
          - button "⬇PDF" [ref=e86] [cursor=pointer]
          - link "Open ↗" [ref=e87] [cursor=pointer]:
            - /url: /__mockup/preview/ripple/Board4Guidelines
      - paragraph [ref=e89]: Color rules, type hierarchy, voice & tone, motion guidelines, accessibility
      - iframe [ref=e91]:
        - generic [ref=f4e3]:
          - generic [ref=f4e4]:
            - generic [ref=f4e5]: Board 4 of 4 — Ripple Brand Kit
            - heading "Brand Guidelines" [level=1] [ref=f4e6]
          - generic [ref=f4e7]:
            - heading "Color Usage Rules" [level=2] [ref=f4e8]
            - generic [ref=f4e9]:
              - generic [ref=f4e10]:
                - heading "Do" [level=3] [ref=f4e11]
                - generic [ref=f4e15]:
                  - generic [ref=f4e16]:
                    - generic [ref=f4e17]: ✓
                    - generic [ref=f4e18]: "#0EA5E9 Primary"
                    - generic [ref=f4e19]: in interactive elements
                  - paragraph [ref=f4e20]: Use Primary for buttons, links, and interactive UI — it guides action.
                - generic [ref=f4e24]:
                  - generic [ref=f4e25]:
                    - generic [ref=f4e26]: ✓
                    - generic [ref=f4e27]: "#F97316 Accent"
                    - generic [ref=f4e28]: in CTAs & rewards
                  - paragraph [ref=f4e29]: Use Accent exclusively for CTAs, reward badges, and celebratory moments.
                - generic [ref=f4e33]:
                  - generic [ref=f4e34]:
                    - generic [ref=f4e35]: ✓
                    - generic [ref=f4e36]: "#0369A1 Primary/700"
                    - generic [ref=f4e37]: in body text on light
                  - paragraph [ref=f4e38]: Use Primary/700 or darker for body text on white/light backgrounds — passes AA.
                - generic [ref=f4e42]:
                  - generic [ref=f4e43]:
                    - generic [ref=f4e44]: ✓
                    - generic [ref=f4e45]: "#0F172A Text"
                    - generic [ref=f4e46]: in headings
                  - paragraph [ref=f4e47]: Use near-black for headings and high-emphasis text at all sizes.
              - generic [ref=f4e48]:
                - heading "Don't" [level=3] [ref=f4e49]
                - generic [ref=f4e53]:
                  - generic [ref=f4e54]:
                    - generic [ref=f4e55]: ✗
                    - generic [ref=f4e56]: "#0EA5E9 Primary/500"
                    - generic [ref=f4e57]: in small body text
                  - paragraph [ref=f4e58]: Don't use Primary/500 for small body text on white — 3.0:1 fails AA.
                - generic [ref=f4e62]:
                  - generic [ref=f4e63]:
                    - generic [ref=f4e64]: ✗
                    - generic [ref=f4e65]: "#F97316 Accent"
                    - generic [ref=f4e66]: in body copy
                  - paragraph [ref=f4e67]: Don't use Accent for body copy — reserve it for rewards and CTAs only.
                - generic [ref=f4e71]:
                  - generic [ref=f4e72]:
                    - generic [ref=f4e73]: ✗
                    - generic [ref=f4e74]: "#BAE6FD Neutral/200"
                    - generic [ref=f4e75]: in text or borders
                  - paragraph [ref=f4e76]: Don't use light neutrals (/50–/200) as text — insufficient contrast.
                - generic [ref=f4e80]:
                  - generic [ref=f4e81]:
                    - generic [ref=f4e82]: ✗
                    - generic [ref=f4e83]: "#F97316 Accent"
                    - generic [ref=f4e84]: in primary bg
                  - paragraph [ref=f4e85]: Don't layer Accent on Primary — both colors compete visually.
          - generic [ref=f4e86]:
            - heading "Typography Hierarchy" [level=2] [ref=f4e87]
            - table [ref=f4e88]:
              - rowgroup [ref=f4e89]:
                - row "Role Font Size / Line-height Usage" [ref=f4e90]:
                  - columnheader "Role" [ref=f4e91]
                  - columnheader "Font" [ref=f4e92]
                  - columnheader "Size / Line-height" [ref=f4e93]
                  - columnheader "Usage" [ref=f4e94]
              - rowgroup [ref=f4e95]:
                - row "Display Nunito 800 48px / 52px Hero headlines, splash screens" [ref=f4e96]:
                  - cell "Display" [ref=f4e97]
                  - cell "Nunito 800" [ref=f4e98]
                  - cell "48px / 52px" [ref=f4e99]
                  - cell "Hero headlines, splash screens" [ref=f4e100]
                - row "H1 Nunito 700 36px / 44px Page titles, section heroes" [ref=f4e101]:
                  - cell "H1" [ref=f4e102]
                  - cell "Nunito 700" [ref=f4e103]
                  - cell "36px / 44px" [ref=f4e104]
                  - cell "Page titles, section heroes" [ref=f4e105]
                - row "H2 Nunito 700 28px / 36px Section headings" [ref=f4e106]:
                  - cell "H2" [ref=f4e107]
                  - cell "Nunito 700" [ref=f4e108]
                  - cell "28px / 36px" [ref=f4e109]
                  - cell "Section headings" [ref=f4e110]
                - row "H3 Nunito 600 22px / 30px Card titles, subsections" [ref=f4e111]:
                  - cell "H3" [ref=f4e112]
                  - cell "Nunito 600" [ref=f4e113]
                  - cell "22px / 30px" [ref=f4e114]
                  - cell "Card titles, subsections" [ref=f4e115]
                - row "Body Large Inter 400 18px / 28px Lead copy, onboarding text" [ref=f4e116]:
                  - cell "Body Large" [ref=f4e117]
                  - cell "Inter 400" [ref=f4e118]
                  - cell "18px / 28px" [ref=f4e119]
                  - cell "Lead copy, onboarding text" [ref=f4e120]
                - row "Body Inter 400 16px / 24px Default body — min size web" [ref=f4e121]:
                  - cell "Body" [ref=f4e122]
                  - cell "Inter 400" [ref=f4e123]
                  - cell "16px / 24px" [ref=f4e124]
                  - cell "Default body — min size web" [ref=f4e125]
                - row "Body Small Inter 400 14px / 20px Secondary info — min size mobile" [ref=f4e126]:
                  - cell "Body Small" [ref=f4e127]
                  - cell "Inter 400" [ref=f4e128]
                  - cell "14px / 20px" [ref=f4e129]
                  - cell "Secondary info — min size mobile" [ref=f4e130]
                - row "Caption Inter 500 12px / 16px Labels, timestamps, metadata" [ref=f4e131]:
                  - cell "Caption" [ref=f4e132]
                  - cell "Inter 500" [ref=f4e133]
                  - cell "12px / 16px" [ref=f4e134]
                  - cell "Labels, timestamps, metadata" [ref=f4e135]
                - row "Code JetBrains Mono 600 14px / 20px Referral codes, tokens" [ref=f4e136]:
                  - cell "Code" [ref=f4e137]
                  - cell "JetBrains Mono 600" [ref=f4e138]
                  - cell "14px / 20px" [ref=f4e139]
                  - cell "Referral codes, tokens" [ref=f4e140]
          - generic [ref=f4e141]:
            - heading "Voice & Tone" [level=2] [ref=f4e142]
            - generic [ref=f4e143]:
              - paragraph [ref=f4e144]: "Brand voice: Enthusiastic & Social"
              - paragraph [ref=f4e145]: Community-first, celebratory, reward-forward. Friendly and energetic without being loud. Speak like a friend who found a great deal — not a marketer.
            - generic [ref=f4e146]:
              - generic [ref=f4e147]:
                - generic [ref=f4e148]: Headline
                - generic [ref=f4e149]:
                  - generic [ref=f4e150]:
                    - generic [ref=f4e151]: ✨
                    - generic [ref=f4e152]: "\"Find codes. Share codes. Earn together.\""
                  - paragraph [ref=f4e153]: Active verbs, short rhythm, communal — feels like an invitation, not a pitch.
              - generic [ref=f4e154]:
                - generic [ref=f4e155]: Onboarding Success
                - generic [ref=f4e156]:
                  - generic [ref=f4e157]:
                    - generic [ref=f4e158]: 🎉
                    - generic [ref=f4e159]: "\"You're in! Drop your first code and start earning with the community.\""
                  - paragraph [ref=f4e160]: Celebratory but direct. Immediate call to action. 'You're in' triggers belonging.
              - generic [ref=f4e161]:
                - generic [ref=f4e162]: Error State
                - generic [ref=f4e163]:
                  - generic [ref=f4e164]:
                    - generic [ref=f4e165]: 😬
                    - generic [ref=f4e166]: "\"Oops! Something went sideways. Try again?\""
                  - paragraph [ref=f4e167]: Light, human, never alarming. Question mark invites — doesn't demand.
              - generic [ref=f4e168]:
                - generic [ref=f4e169]: Empty State
                - generic [ref=f4e170]:
                  - generic [ref=f4e171]:
                    - generic [ref=f4e172]: 🌊
                    - generic [ref=f4e173]: "\"The community is waiting for your codes — drop your first one!\""
                  - paragraph [ref=f4e174]: Frames the empty state as potential, not absence. Exclamation energizes.
              - generic [ref=f4e175]:
                - generic [ref=f4e176]: CTA
                - generic [ref=f4e177]:
                  - generic [ref=f4e178]:
                    - generic [ref=f4e179]: 📤
                    - generic [ref=f4e180]: "\"Share my code\""
                  - paragraph [ref=f4e181]: Personal possessive ('my') — the user owns their code. Short, actionable.
          - generic [ref=f4e182]:
            - heading "Motion & Animation" [level=2] [ref=f4e183]
            - generic [ref=f4e184]:
              - generic [ref=f4e185]:
                - heading "Live Demo" [level=3] [ref=f4e186]
                - generic [ref=f4e187]:
                  - img [ref=f4e188]
                  - generic [ref=f4e193]:
                    - paragraph [ref=f4e194]: Ripple-wave animation
                    - paragraph [ref=f4e195]: 3 rings · 2.6 s cycle · 0.55 s stagger
                  - generic [ref=f4e196]:
                    - generic [ref=f4e197]:
                      - img [ref=f4e198]
                      - paragraph [ref=f4e203]: 48 px
                    - generic [ref=f4e204]:
                      - img [ref=f4e205]
                      - paragraph [ref=f4e210]: 32 px
                    - generic [ref=f4e211]:
                      - img [ref=f4e212]
                      - paragraph [ref=f4e217]: 24 px
              - generic [ref=f4e218]:
                - heading "Animation Spec" [level=3] [ref=f4e219]
                - table [ref=f4e220]:
                  - rowgroup [ref=f4e221]:
                    - row "Property Value Rationale" [ref=f4e222]:
                      - columnheader "Property" [ref=f4e223]
                      - columnheader "Value" [ref=f4e224]
                      - columnheader "Rationale" [ref=f4e225]
                  - rowgroup [ref=f4e226]:
                    - row "Duration 2.6 s Full pulse cycle per ring" [ref=f4e227]:
                      - cell "Duration" [ref=f4e228]
                      - cell "2.6 s" [ref=f4e229]
                      - cell "Full pulse cycle per ring" [ref=f4e230]
                    - row "Easing ease-in-out Smooth enter and exit — no abrupt stops" [ref=f4e231]:
                      - cell "Easing" [ref=f4e232]
                      - cell "ease-in-out" [ref=f4e233]
                      - cell "Smooth enter and exit — no abrupt stops" [ref=f4e234]
                    - row "Stagger 0.55 s Delay between ring 1 → 2 → 3" [ref=f4e235]:
                      - cell "Stagger" [ref=f4e236]
                      - cell "0.55 s" [ref=f4e237]
                      - cell "Delay between ring 1 → 2 → 3" [ref=f4e238]
                    - row "Scale 1 → 1.07 → 1 Subtle breath — keeps icon contained" [ref=f4e239]:
                      - cell "Scale" [ref=f4e240]
                      - cell "1 → 1.07 → 1" [ref=f4e241]
                      - cell "Subtle breath — keeps icon contained" [ref=f4e242]
                    - row "Opacity base → ×0.12 → base Each ring fades at its own base opacity" [ref=f4e243]:
                      - cell "Opacity" [ref=f4e244]
                      - cell "base → ×0.12 → base" [ref=f4e245]
                      - cell "Each ring fades at its own base opacity" [ref=f4e246]
                    - row "Repeat Infinity Loops forever while icon is visible" [ref=f4e247]:
                      - cell "Repeat" [ref=f4e248]
                      - cell "Infinity" [ref=f4e249]
                      - cell "Loops forever while icon is visible" [ref=f4e250]
                    - row "Reduced-motion opacity fixed, no scale/animation Rings shown static; no movement" [ref=f4e251]:
                      - cell "Reduced-motion" [ref=f4e252]
                      - cell "opacity fixed, no scale/animation" [ref=f4e253]
                      - cell "Rings shown static; no movement" [ref=f4e254]
                - heading "Per-Ring Values" [level=3] [ref=f4e255]
                - table [ref=f4e256]:
                  - rowgroup [ref=f4e257]:
                    - row "Ring Delay Base Opacity Radius Stroke" [ref=f4e258]:
                      - columnheader "Ring" [ref=f4e259]
                      - columnheader "Delay" [ref=f4e260]
                      - columnheader "Base Opacity" [ref=f4e261]
                      - columnheader "Radius" [ref=f4e262]
                      - columnheader "Stroke" [ref=f4e263]
                  - rowgroup [ref=f4e264]:
                    - row "Ring 1 (inner) 0 s 0.70 57% of radius 7.1% of size" [ref=f4e265]:
                      - cell "Ring 1 (inner)" [ref=f4e266]
                      - cell "0 s" [ref=f4e267]
                      - cell "0.70" [ref=f4e268]
                      - cell "57% of radius" [ref=f4e269]
                      - cell "7.1% of size" [ref=f4e270]
                    - row "Ring 2 (mid) 0.55 s 0.35 86% of radius 5.4% of size" [ref=f4e271]:
                      - cell "Ring 2 (mid)" [ref=f4e272]
                      - cell "0.55 s" [ref=f4e273]
                      - cell "0.35" [ref=f4e274]
                      - cell "86% of radius" [ref=f4e275]
                      - cell "5.4% of size" [ref=f4e276]
                    - row "Ring 3 (outer) 1.10 s 0.15 96% of radius 3.6% of size" [ref=f4e277]:
                      - cell "Ring 3 (outer)" [ref=f4e278]
                      - cell "1.10 s" [ref=f4e279]
                      - cell "0.15" [ref=f4e280]
                      - cell "96% of radius" [ref=f4e281]
                      - cell "3.6% of size" [ref=f4e282]
            - generic [ref=f4e283]:
              - generic [ref=f4e284]:
                - heading "✓ Animate these" [level=3] [ref=f4e285]
                - generic [ref=f4e286]:
                  - generic [ref=f4e287]: ✓
                  - generic [ref=f4e288]: Ripple icon rings (scale + opacity pulse)
                - generic [ref=f4e289]:
                  - generic [ref=f4e290]: ✓
                  - generic [ref=f4e291]: Icon core dot (static — no animation needed)
                - generic [ref=f4e292]:
                  - generic [ref=f4e293]: ✓
                  - generic [ref=f4e294]: Notification badge appear / dismiss (fade in)
                - generic [ref=f4e295]:
                  - generic [ref=f4e296]: ✓
                  - generic [ref=f4e297]: Reward confetti burst (one-shot, non-looping)
              - generic [ref=f4e298]:
                - heading "✗ Keep static" [level=3] [ref=f4e299]
                - generic [ref=f4e300]:
                  - generic [ref=f4e301]: ✗
                  - generic [ref=f4e302]: Wordmark — 'Ripple' text must never pulse or scale
                - generic [ref=f4e303]:
                  - generic [ref=f4e304]: ✗
                  - generic [ref=f4e305]: Body copy and headings — no motion on text
                - generic [ref=f4e306]:
                  - generic [ref=f4e307]: ✗
                  - generic [ref=f4e308]: Buttons at rest — only animate on hover/press
                - generic [ref=f4e309]:
                  - generic [ref=f4e310]: ✗
                  - generic [ref=f4e311]: Page backgrounds — no breathing or parallax effects
            - generic [ref=f4e312]:
              - heading "Framer Motion — canonical implementation" [level=3] [ref=f4e313]
              - generic [ref=f4e314]: "const RINGS = [ { delay: 0, baseOpacity: 0.70 }, // inner { delay: 0.55, baseOpacity: 0.35 }, // mid { delay: 1.10, baseOpacity: 0.15 }, // outer ]; // prefers-reduced-motion: rings shown static, no scale or loop const shouldReduce = useReducedMotion(); <motion.circle animate={shouldReduce ? { opacity: ring.baseOpacity } : { opacity: [base, base * 0.12, base], scale: [1, 1.07, 1] }} transition={{ duration: 2.6, delay: ring.delay, repeat: Infinity, ease: \"easeInOut\" }} style={{ transformBox: \"fill-box\", transformOrigin: \"center\" }} />"
          - generic [ref=f4e315]:
            - heading "Accessibility Standards" [level=2] [ref=f4e316]
            - generic [ref=f4e317]:
              - generic [ref=f4e318]:
                - heading "Minimum Font Sizes" [level=3] [ref=f4e319]
                - generic [ref=f4e320]:
                  - generic [ref=f4e321]:
                    - generic [ref=f4e322]: Web
                    - generic [ref=f4e323]:
                      - paragraph [ref=f4e324]: 16px body
                      - paragraph [ref=f4e325]: 12px min for captions/labels
                  - generic [ref=f4e326]:
                    - generic [ref=f4e327]: iOS
                    - generic [ref=f4e328]:
                      - paragraph [ref=f4e329]: 14px body
                      - paragraph [ref=f4e330]: 11px min, prefer Dynamic Type
                  - generic [ref=f4e331]:
                    - generic [ref=f4e332]: Android
                    - generic [ref=f4e333]:
                      - paragraph [ref=f4e334]: 14sp body
                      - paragraph [ref=f4e335]: 12sp min, support text scaling
                - heading "Touch Targets" [level=3] [ref=f4e336]
                - generic [ref=f4e337]:
                  - generic [ref=f4e341]:
                    - paragraph [ref=f4e342]: iOS (Apple HIG)
                    - paragraph [ref=f4e343]: 44 × 44pt — Minimum tappable area
                  - generic [ref=f4e347]:
                    - paragraph [ref=f4e348]: Android (Material 3)
                    - paragraph [ref=f4e349]: 48 × 48dp — Minimum touch target
                  - generic [ref=f4e353]:
                    - paragraph [ref=f4e354]: Ripple standard
                    - paragraph [ref=f4e355]: 48 × 48px — Applies to all share & copy buttons
              - generic [ref=f4e356]:
                - heading "Motion — prefers-reduced-motion" [level=3] [ref=f4e357]
                - generic [ref=f4e359]: "@media (prefers-reduced-motion: reduce) { * { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; scroll-behavior: auto !important; } } /* Ripple-specific: disable wave animations */ .ripple-wave-animation { animation: none; } /* Fade-only alternative */ @media (prefers-reduced-motion: no-preference) { .ripple-wave-animation { animation: ripple-expand 1.2s ease-out; } }"
                - heading "Icon Clarity at 24px" [level=3] [ref=f4e360]
                - generic [ref=f4e361]:
                  - generic [ref=f4e362]:
                    - generic [ref=f4e363]: ✓
                    - generic [ref=f4e364]:
                      - text: Stroke weight ≥ 1.5px
                      - generic [ref=f4e365]: — Ensure legibility at minimum size
                  - generic [ref=f4e366]:
                    - generic [ref=f4e367]: ✓
                    - generic [ref=f4e368]:
                      - text: Filled vs outlined
                      - generic [ref=f4e369]: — Use filled icons for active states, outlined for inactive
                  - generic [ref=f4e370]:
                    - generic [ref=f4e371]: ✓
                    - generic [ref=f4e372]:
                      - text: Optical sizing
                      - generic [ref=f4e373]: — Scale from 16px (compact) to 32px (touch) — test all
                  - generic [ref=f4e374]:
                    - generic [ref=f4e375]: ✓
                    - generic [ref=f4e376]:
                      - text: Color contrast
                      - generic [ref=f4e377]: — Icon against bg must meet WCAG AA (4.5:1 for <24px)
                  - generic [ref=f4e378]:
                    - generic [ref=f4e379]: ✓
                    - generic [ref=f4e380]:
                      - text: Label pairing
                      - generic [ref=f4e381]: — All icons in nav must have visible text labels (mobile)
          - generic [ref=f4e382]:
            - heading "Design Tokens — Export" [level=2] [ref=f4e383]
            - generic [ref=f4e384]:
              - generic [ref=f4e385]:
                - heading "CSS Custom Properties" [level=3] [ref=f4e386]
                - generic [ref=f4e387]: ":root { /* Brand palette */ --ripple-primary: #0EA5E9; /* oklch(67% 0.19 220) */ --ripple-primary-dark: #0369A1; /* oklch(48% 0.16 220) */ --ripple-accent: #F97316; /* oklch(68% 0.21 50) */ --ripple-bg: #F0FAFF; /* oklch(97% 0.02 220) */ --ripple-surface: #FFFFFF; --ripple-text: #0F172A; /* oklch(15% 0.02 264) */ --ripple-text-muted: #64748B; /* Typography */ --ripple-font-display: 'Nunito', sans-serif; --ripple-font-body: 'Inter', sans-serif; --ripple-font-code: 'JetBrains Mono', monospace; /* Min sizes per guidelines */ --ripple-text-min-web: 16px; --ripple-text-min-mobile: 14px; --ripple-text-min-caption: 12px; /* Touch targets per guidelines */ --ripple-touch-target: 48px; /* 44pt iOS / 48dp Android */ --ripple-radius-sm: 8px; --ripple-radius-md: 12px; --ripple-radius-lg: 20px; }"
              - generic [ref=f4e388]:
                - heading "Tailwind Config — theme.extend" [level=3] [ref=f4e389]
                - generic [ref=f4e390]: "// tailwind.config.ts export default { theme: { extend: { colors: { ripple: { primary: '#0EA5E9', 'primary-dark': '#0369A1', accent: '#F97316', bg: '#F0FAFF', surface: '#FFFFFF', text: '#0F172A', muted: '#64748B', neutral: { 50: '#F0FAFF', 500: '#0EA5E9', 700: '#0369A1', 900: '#0C4A6E', }, }, }, fontFamily: { display: [\"'Nunito'\", 'sans-serif'], body: [\"'Inter'\", 'sans-serif'], code: [\"'JetBrains Mono'\", 'monospace'], }, fontSize: { /* Accessibility minimums */ 'ripple-min-web': ['16px', { lineHeight: '24px' }], 'ripple-min-mobile': ['14px', { lineHeight: '20px' }], 'ripple-caption': ['12px', { lineHeight: '16px' }], }, minHeight: { 'touch': '48px' }, minWidth: { 'touch': '48px' }, borderRadius: { 'ripple-sm': '8px', 'ripple-md': '12px', 'ripple-lg': '20px', }, }, }, };"
  - generic [ref=e92]:
    - generic [ref=e93]:
      - paragraph [ref=e94]: Design Tokens
      - paragraph [ref=e95]: CSS custom properties and Tailwind config tokens are embedded in each board's source file
    - generic [ref=e96]:
      - generic [ref=e99]: Primary
      - generic [ref=e102]: Accent
      - generic [ref=e105]: Background
      - generic [ref=e108]: Text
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
  64 |       await page.goto("/__mockup");
> 65 |       await page.waitForLoadState("networkidle");
     |                  ^ Error: page.waitForLoadState: Test timeout of 30000ms exceeded.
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