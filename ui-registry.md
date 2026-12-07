# UI Registry

## Baseline — Established 2026-12-07

This baseline reflects the existing dark portfolio theme. Keep contextual
variations where called out rather than forcing every component into one card
style.

| Property | Correct class |
| --- | --- |
| Page background | `bg-primary` |
| Card background | `bg-tertiary` for standard cards; `bg-black-200` for testimonial cards |
| Section panel background | `bg-black-100` |
| Card border | None by default; add only for a clear interaction or separation need |
| Card radius | `rounded-2xl` by default; `rounded-full` for avatars and circular media |
| Text primary | `text-white` |
| Text secondary | `text-secondary` |
| Text muted | `text-white-100` |
| Input background | `bg-tertiary` |
| Input border | `border-none`; add visible focus treatment when updating form controls |
| Spacing | Keep component-specific spacing consistent with nearby cards and sections |
| Shadow | Use only where the existing hierarchy calls for it (`shadow-card`, or a restrained button shadow) |
| Accent | Use the existing violet/gradient treatments; centralize raw color values when the theme is next updated |

### Logo Showcase

File: `src/components/LogoShowcase.jsx`  
Last updated: 2026-12-07

| Property | Class |
| --- | --- |
| Background | Transparent section; logos use no panel background |
| Border | None |
| Border radius | None |
| Text — primary | `text-white` |
| Text — secondary | `styles.sectionSubText` (`text-secondary`) |
| Spacing | `mb-5` heading; logo groups use `gap-8` |
| Hover state | `opacity-70 hover:opacity-100`; pause marquee on hover |
| Shadow | None |
| Accent usage | Dark gradient edge fades |

**Pattern notes:** Use imported logo assets with company names as alt text.
Keep logos contained and muted by default in a seamless duplicated horizontal
marquee. Respect `prefers-reduced-motion`.

### Project Card

File: `src/components/Works.jsx`  
Last updated: 2026-12-07

| Property | Class |
| --- | --- |
| Background | `bg-tertiary` |
| Border | `border border-white/10` |
| Border radius | `rounded-2xl` |
| Text — primary | `text-white` |
| Text — secondary | `text-secondary` |
| Spacing | `p-5`; cards use `gap-6` in the responsive project grid |
| Hover state | `group-hover:bg-black` on the project link label |
| Shadow | `shadow-card` |
| Accent usage | Existing tag gradients |

**Pattern notes:** The project preview is a semantic external link with a
visible “View project” label. Keep descriptive alt text and
`rel="noopener noreferrer"` for new-tab links. Keep projects visible without
requiring an in-view animation trigger; the long project section can exceed the
viewport height and otherwise remain below animation thresholds.

### Testimonial Card

File: `src/components/Feedbacks.jsx`  
Last updated: 2026-12-07

| Property | Class |
| --- | --- |
| Background | `bg-black-200` |
| Border | None |
| Border radius | `rounded-2xl` |
| Text — primary | `text-white` |
| Text — secondary | `text-secondary` |
| Spacing | `p-6 sm:p-8`; reviewer details use `pt-7` |
| Hover state | None |
| Shadow | None |
| Accent usage | `blue-text-gradient` for the reviewer mention |

**Pattern notes:** Use a responsive one/two/three-column grid with intrinsic
card heights, keep reviewer details anchored after the review text, and use
small viewport thresholds so the section animates into view on mobile.
Testimonials use the supplied local client images.

## Follow-up audit notes

- `Hero.jsx` and `Experience.jsx` contain hardcoded accent/timeline colors;
  centralize these if the color system is refactored.
- `Contact.jsx` removes the native input outline; add a visible focus treatment
  when the form styles are next revised.
- Existing radius, spacing, and shadow differences are retained where they
  serve distinct component roles; they are not treated as defects by default.
