# Corporate Site UI Kit — 서진공사

A pixel-leaning recreation of the 회사소개 corporate website, derived from the user-supplied reference screenshot and the design system in this project.

## Files

- `index.html` — interactive click-thru of the corporate site (hero → 사업분야 → 시공실적 → 시공절차 → 온라인문의 → footer). Internal page state lets the user submit the inquiry form and see a confirmation.
- `Header.jsx` — sticky transparent-on-hero header that solidifies on scroll.
- `Hero.jsx` — landing hero with eyebrow, two-line headline, sub-copy, dual CTA, geometric circle motif, and 4-up stat cluster.
- `BusinessAreas.jsx` — 3-up grid for 건축 · 토목 · 인테리어.
- `Projects.jsx` — 시공실적 grid of project cards, filterable by category tab.
- `ProcessSteps.jsx` — 5-step 시공절차 timeline.
- `InquiryForm.jsx` — 온라인 문의 form on dark surface.
- `Footer.jsx` — dark footer with company info and legal links.
- `Primitives.jsx` — shared `<Button>`, `<Eyebrow>`, `<SectionHeading>`, `<Stat>` primitives.

## Out of scope

Real form submission, real CMS data, accessibility audit, mobile responsive (desktop-first 1280px design width).
