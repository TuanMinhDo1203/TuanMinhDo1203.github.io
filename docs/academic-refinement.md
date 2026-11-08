# Unified academic presentation

Owner approved publishing this refinement on 8 November 2026.

## Audit

The legacy stylesheet contains successive design passes with overlapping selectors. Section backgrounds, numbered uppercase headings, large metric panels, the navy capstone card, and several honors card styles created competing hierarchies. Publications placed metadata above the paper title. Default project copy repeated implementation details from publications and the skills inventory.

## Changes

- Centralized presentation tokens and responsive editorial layouts in `src/academic.css`, loaded after the legacy interaction styles. Existing CSS remains for shared navigation, dialogs, and other interactions; a complete legacy CSS deletion is outside this refinement.
- One primary reading font, Inter; restrained blue links and shared neutral light/dark backgrounds.
- Compact section headings, title-first publication entries, exact author ordering, venue/year together, and inline result summaries rather than dashboard panels.
- Three projects share image-left/text-right desktop rows, stacking on mobile. All original figures remain; ongoing status, evaluation axes, limitations, links, and expandable technical methods remain available.
- Six honors groups stay visible. Research awards lead; the four-image gallery remains visible at smaller dimensions.
- Experience titles remain AI Engineer Intern. Shorter contribution bullets and a compact competencies list retain the underlying roles and scientific facts.

## Verification

TypeScript, Oxlint, production build, and all six existing Playwright flows passed. The section-heading test now verifies semantic heading text instead of removed decorative numbering. Full-page light/dark screenshots were inspected at 1440px and 390px, with all images loaded. Existing tests cover additional widths, publication filters, original-image dialogs, keyboard focus, CV downloads, and image resources. Confirmed eight publications, six honors groups, three primary projects, and no broken internal anchors. No numerical claim about the percentage reduction is made.

Earlier PDF exports predate this presentation pass and should be regenerated if needed.

## Subsequent owner-approved refinements

Hero now uses text-left/portrait-right desktop composition, a non-condensed reading scale, concise research identity and two-sentence biography. Quote and repeated visual research strip were removed; the existing research anchor remains accessible. Education dates and GPA are preserved under Education near Contact. Professional links use compact inline icons. Experience includes Undergraduate AI Researcher at FPT University from March 2025, based on owner-confirmed paper/capstone research with Thi-Thu-Hong Phan. All three affiliation logos use equal frames; the honors photograph is larger. Spotlight headers group metadata while preserving the previous results presentation. Global scale is 110%; responsive checks cover 320–1440px without horizontal overflow. Build, lint, and all six Playwright tests passed after these changes.
