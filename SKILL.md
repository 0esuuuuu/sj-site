---
name: seojin-design
description: Use this skill to generate well-branded interfaces and assets for 서진공사 (Seojin Construction), either for production or throwaway prototypes/mocks/etc. Contains essential design guidelines, colors, type, fonts, assets, and UI kit components for prototyping.
user-invocable: true
---

Read the README.md file within this skill, and explore the other available files.

If creating visual artifacts (slides, mocks, throwaway prototypes, etc), copy assets out and create static HTML files for the user to view. If working on production code, you can copy assets and read the rules here to become an expert in designing with this brand.

If the user invokes this skill without any other guidance, ask them what they want to build or design, ask some questions, and act as an expert designer who outputs HTML artifacts _or_ production code, depending on the need.

Key files:
- `README.md` — full system overview, content fundamentals, visual foundations, iconography
- `colors_and_type.css` — design tokens (CSS vars + `.t-*` classes); `@import` this in any HTML you create
- `assets/` — logo wordmark/mark, hero circle motif, blueprint pattern, custom 24px stroke icons
- `ui_kits/corporate-site/` — pixel-leaning React JSX recreation of the 회사소개 site; copy components from here

Brand essence: civil/infrastructure construction. **Deep navy** (#1A2332) + **brushed gold** (#C89758). Noto Sans KR Black headlines with tight tracking. Korean primary, English as uppercase 0.18em-tracked eyebrows only. No gradients, no emoji, no bouncy motion. Industrial, bold, utilitarian, trustworthy.
