# 서진공사 (Seojin Construction) Design System

A design system for **서진공사 / Seojin Construction** — a Korean civil & infrastructure construction firm specializing in 건축 (architecture), 토목 (civil engineering), and 인테리어 (interiors).

> **Status:** Invented brand. The user provided one reference screenshot and asked for an invented system. All visuals here are extrapolated from that single reference plus the requested vibe (civil/infrastructure, industrial, bold, utilitarian).

---

## Sources

| Source | Provided | Path |
|---|---|---|
| Reference screenshot | ✅ | `uploads/reference_images-1777192418154.png` |
| Codebase | ❌ | — |
| Figma | ❌ | — |
| Brand book / logo files | ❌ | — |

The reference shows a hero section: dark navy bg, gold (#C89758-ish) accent on the wordmark and CTA button, Noto-Sans-KR-weight-Black headline "믿을 수 있는 공사, 서진공사가 함께합니다", a 4-up stats row (20+ / 1,200+ / 98% / 0건), and a thin geometric circle motif on the right.

---

## At a glance

- **Industry:** 건축 · 토목 · 인테리어 (Architecture · Civil · Interiors)
- **Tagline:** "믿을 수 있는 공사, 서진공사가 함께합니다"
- **Primary surface:** Corporate info site (회사소개)
- **Language:** Korean primary, English secondary (EN appears as eyebrows / latin wordmark sub)
- **Vibe:** Civil/infrastructure — industrial, bold, utilitarian, trustworthy

---

## File index

```
README.md                       this file
SKILL.md                        Agent Skill manifest
colors_and_type.css             design tokens (CSS vars + .t-* classes)
fonts/                          (using Google Fonts CDN — Noto Sans KR, Inter)
assets/
  logo-wordmark.svg             서진공사 wordmark + SEOJIN CONSTRUCTION sub
  logo-mark.svg                 standalone S monogram
  hero-circle-motif.svg         the geometric circle from the reference
  pattern-blueprint.svg         repeating blueprint grid for utility surfaces
  icon-*.svg                    custom SVG icons matching brand
preview/                        cards rendered in the Design System tab
  colors-brand.html             gold + navy palette
  colors-neutrals.html          stone & navy scale
  colors-semantic.html          success/warning/danger/info
  type-display.html             headline specimens
  type-body.html                body + caption
  type-eyebrow.html             EN eyebrow + tracking demo
  spacing-scale.html            4px base scale
  radii-shadows.html            radii + shadow elevation
  motion.html                   easing/duration tokens
  buttons.html                  button states
  forms.html                    inputs + labels
  cards.html                    project / stat cards
  navigation.html               header + footer
  stat-cluster.html             4-up stats hero pattern
  iconography.html              icon set
  logo-system.html              logo + sizes + clear-space
ui_kits/
  corporate-site/
    README.md
    index.html                  click-thru of the corporate site
    Header.jsx                  global header
    Hero.jsx                    landing hero w/ stats
    SectionHeading.jsx
    Button.jsx
    StatCluster.jsx
    BusinessAreas.jsx           사업분야 grid
    ProjectCard.jsx             시공실적 card
    ProcessSteps.jsx            시공절차 timeline
    InquiryForm.jsx             온라인문의 form
    Footer.jsx
```

---

## CONTENT FUNDAMENTALS

**Voice.** Confident, plain-spoken, slightly formal. The company is a builder — copy reads like the kind of contractor who shows up on time and finishes what they start.

**Casing.**
- Korean headlines and body: natural sentence case, no all-caps.
- English appears almost exclusively as **uppercase eyebrows** (e.g. `SEOJIN CONSTRUCTION`, `OUR PROCESS`, `ABOUT US`) with wide letter-spacing.
- No title-case English UI labels — when English appears as a label, it's UPPERCASE.

**Honorific level.** 합쇼체 / 하십시오체 (formal-polite) for marketing copy aimed at clients. Examples:
- "정직하고 안전한 공사를 진행합니다."
- "20년 이상의 현장 경험을 바탕으로"
- "믿을 수 있는 공사, 서진공사가 함께합니다"
- "무료 견적 문의하기" (CTA — verb-final, action-oriented)

**Pronouns.** Almost never use "you" / "당신". Talk about the work and the company: "서진공사는…", "현장에서…". Address the client implicitly by talking about what they receive: "정직하고 안전한 공사".

**Numbers as proof.** Lead with hard numbers wherever possible. The 4-up stat cluster (years, projects, satisfaction %, defect count) is a recurring pattern. Always put units (`년`, `건`, `%`, `+`) and use the gold accent on the suffix.

**Emoji.** ❌ Never. This is a construction company — emojis would undercut credibility.

**Unicode symbols / glyphs.** Used sparingly: `→` in CTAs ("무료 견적 문의하기 →"), `·` as separator in nav ("건축 · 토목 · 인테리어"), `+` as a stat suffix ("20+", "1,200+").

**Section labels** pair a short EN eyebrow with a KR headline:
```
─── OUR BUSINESS
사업분야
```

---

## VISUAL FOUNDATIONS

### Color
A **two-color** brand: **deep navy** (#1A2332 hero, #0F1620 deepest) and **brushed gold** (#C89758). Everything else is a warm-stone neutral scale. No purples, no candy colors. The gold is used surgically — wordmark accent letter, primary CTA, stat-suffix `+`/`%`, eyebrow underline. Never as a background fill across large areas.

### Typography
**Noto Sans KR** for everything Korean (300/400/500/700/900). Big headlines run **Black (900)** with **tight tracking** (`-0.02em`) — the brand voice is heavy and confident. Body runs **Regular (400)** at 16–18px with **generous line-height (1.7)** for KR readability.

**Inter** for English eyebrows and latin numerals only. Eyebrows are uppercase Medium with **0.18em tracking**.

### Spacing
4px base. Section vertical rhythm runs in big increments — `--s-20` (80px) and `--s-24` (96px) between major sections. Tight clusters (label + headline + body) stay on the 4/8/12 rungs.

### Backgrounds
- **Solid navy** (`--navy-800`) for hero and dark sections.
- **Warm paper** (`--paper` #FAFAF7) for light sections — never pure white.
- **Subtle blueprint grid** (`pattern-blueprint.svg`) on utility surfaces (forms, project galleries) at very low opacity (~0.04). Industrial, not decorative.
- **Geometric circle motif** (thin gold ring) appears in hero corners. One per page max — it's a quiet identity mark.
- **No gradients** anywhere. No bluish-purple, no warm blooms.
- **No full-bleed photography** as a system rule, but project cards use full-bleed photos of completed work (warm-toned, slightly desaturated, never b&w, never overprocessed).

### Imagery tone
Construction-site photography: warm, naturally-lit, slight grain. Avoid clinical/cool color grading. Hard hats, rebar, concrete pours, finished interiors. Never stock-photo people pointing at laptops.

### Borders
- Hairline `1px var(--navy-600)` on dark surfaces.
- Hairline `1px var(--stone-100)` on light surfaces.
- **2px gold underline** as a section-eyebrow accent — a 24px gold dash precedes the eyebrow text (see reference: `─── SEOJIN CONSTRUCTION`).

### Shadows
Low-blur, dark, **sharp** rather than soft. Construction is physical — shadows have weight. The CTA gets a **subtle gold glow** (`--sh-cta`) on hover only.

### Corner radii
**6px default.** Buttons, cards, form fields all round to 6px. Pill-shape (`--r-pill`) reserved for stat chips and tag pills only. Never fully-square (0px) — that reads brutalist; the brand is industrial-but-approachable.

### Cards
Light cards: warm paper background, 1px stone border, 6px radius, `--sh-sm` shadow. Project cards have a full-bleed image at top, KR title + EN sub-title below.

### Hover & press
- **Hover:** background-darken on solid surfaces (gold→`--brand-gold-hover`), subtle `translateY(-1px)`, shadow grows from `--sh-sm` to `--sh-md`.
- **Press:** `translateY(0)`, shadow back to `--sh-sm`, `transform: scale(0.99)` on buttons.
- **Focus-visible:** 2px gold ring with 2px offset.

### Motion
- Duration: 150ms (micro), 240ms (default), 400ms (page transitions).
- Easing: `cubic-bezier(0.4, 0, 0.2, 1)` (standard) for everything except big page transitions which use `cubic-bezier(0.2, 0, 0, 1)` (emphasis).
- **No bounces. No springs.** Construction is precise. Animations fade and slide; they don't wobble.

### Transparency & blur
Used only for sticky header on scroll: `rgba(15,22,32,0.85)` with `backdrop-filter: blur(12px)`. No frosted-glass cards, no glassmorphism elsewhere.

### Layout rules
- Max content width: **1280px**.
- Header: **80px tall, sticky, fixed top**, transparent over hero, becomes blurred-navy on scroll.
- Footer: dark navy, full-bleed.
- Page sections alternate between `--paper` and `--navy-800` for visual rhythm.

---

## ICONOGRAPHY

**Approach:** Stroke-based, 1.5px weight, 24px grid, square caps, no fills. Industrial wireframe feel — looks at home next to blueprints. Custom SVGs in `assets/icon-*.svg` for the 6 most brand-specific icons (hard-hat, blueprint, crane, building, rebar, contract).

**Substitution flag:** For everything outside that core set we use **Lucide** (CDN) at the same 1.5px stroke weight to match. Lucide is loaded via CDN: `https://unpkg.com/lucide@latest`. If a future brand book replaces these, swap by updating `<i data-lucide="…">` references.

**Emoji:** Never.

**Unicode glyphs:** Allowed in copy only — `→`, `·`, `+`, `%`. Never as decorative buttons.

**Logo system:**
- **Wordmark:** "서진공사" set in Noto Sans KR Black, with "SEOJIN CONSTRUCTION" eyebrow below in Inter Medium uppercase, gold underline dash before it.
- **Mark:** Standalone "S" monogram in a 1px gold ring — used for favicons, tight footer slots.
- **Clear-space:** equal to the height of the eyebrow text on all sides.
- **Min size:** wordmark 96px wide, mark 24px.
- **On dark:** wordmark stays white, "공사" letter is gold (matching reference).
- **On light:** wordmark stays navy, "공사" letter is gold.

---

## CAVEATS & ASKS

**This brand is invented.** The user said no source materials existed beyond one reference screenshot. Every value here — palette hexes, the 4-up stat copy, the 5-step process language, the placeholder logo — was extrapolated from that screenshot and the requested vibe. None of it is canonical until you confirm it.

**Font substitution flagged.** We're using **Noto Sans KR** from Google Fonts as the system typeface. The reference screenshot type weight matches well, but if 서진공사 has an actual brand font (e.g. Pretendard, SUIT, a custom face), please attach the file(s) and we'll swap.

**Iconography flagged.** Six brand-specific icons (hard-hat, blueprint, crane, building, rebar, contract) are hand-drawn SVGs in `assets/`. For everything else, **Lucide** is the documented fallback. If you have an existing icon set, swap.

**Logo is a placeholder lockup.** Wordmark is "서진공사" set in Noto Sans KR Black with the "공사" half tinted gold and an EN eyebrow underneath — matching the reference exactly. If you have an official logo file (especially a real mark/symbol), please attach.

**No real photography.** Project cards in the UI kit use gradient placeholders. To make this real we'd need 6–10 photos of actual completed projects with category tags.

**Mobile not addressed.** Desktop-first 1280px design. Responsive breakpoints can be added when needed.

**No slides.** You said foundations + 1 UI kit, so I didn't generate a slide template. Happy to add one.

---

# 🙋 What I need from you to make this PERFECT

1. **Confirm or correct the gold.** I'm using `#C89758`. Read off the screenshot, but easy to nudge if you have an exact brand value.
2. **Confirm or correct the navy.** I'm using `#1A2332` for the hero and `#0F1620` for the deepest background.
3. **Real company facts.** Founding year, real address, real license numbers, real phone, real email, real project list — anything to replace the placeholder copy.
4. **Real projects with photos** — even 3 will dramatically lift the kit.
5. **Korean typeface preference.** Stick with Noto Sans KR, or switch to **Pretendard** / **SUIT** / **Spoqa Han Sans Neo**?
6. **Tell me if the tone is right.** "정직하고 안전한 공사" / 합쇼체 throughout — does this match how you want the brand to sound, or should it be warmer / more technical / more humble?

Tell me which of these you'd like to settle and I'll iterate.

