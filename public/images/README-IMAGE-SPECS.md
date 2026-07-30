# Image slots and exact dimensions

Every slot below reserves its aspect ratio in CSS, so dropping a real photo in
causes **zero layout shift**. Match the ratio and the site will not move; match
the pixel size and it will also be sharp on a retina phone.

Until a real file exists at a path, the slot shows a dashed placeholder with the
expected size printed in the corner. That is intentional — it makes missing
photography obvious rather than shipping a broken image icon.

## Memons Living Trust Homes — photos still needed

The office supplied 17 photos for these houses, one per address, but they were
**Google Street View captures** — at least one carried a visible "© Google"
watermark. They were **not** used: Street View imagery is not licensed for use
on a commercial site, and the watermark would look unprofessional.

The site currently shows generated placeholders at
`communities/trust-homes/house-<address>.svg`. Replace each with a real photo of
that house, taken by you or the office, at **1000 × 750** (4:3).

## Directory layout

```
public/images/
├── communities/
│   ├── enchanted-oaks/
│   ├── riviera-palm/
│   ├── memon-lane/
│   └── fairmont/
└── og/
```

The folder name under `communities/` is arbitrary — what matters is that the
path matches what you put in `src/data/communities.js`.

## Slots

| Slot | Path pattern | Exact size | Ratio | Notes |
|---|---|---|---|---|
| Community hero | `communities/<folder>/hero.jpg` | **1920 × 1080** | 16:9 | Detail page. Loads eagerly — keep under 250 KB. |
| Home hero / index card | same `hero.jpg` reused | 1920 × 1080 | 16:9 | Rendered at 3:2 and 2:1 crops. Keep the subject centred. |
| Gallery photo | `communities/<folder>/gallery-01.jpg` … | **1200 × 900** | 4:3 | **Currently switched off** — see below. |
| Unit photo | `communities/<folder>/unit-<plan>-01.jpg` | **900 × 600** | 3:2 | Lazy. Optional — a plan with no photos renders fine. |
| Floor plan | `communities/<folder>/plan-<name>.png` | **1000 × 750** | 4:3 | PNG, not JPG. Line drawings compress badly as JPG. |
| Share image | `og/<community-slug>.jpg` | **1200 × 630** | 1.91:1 | Facebook/WhatsApp/iMessage preview. |
| Default share image | `og/default.jpg` | **1200 × 630** | 1.91:1 | Used on home, availability, contact, apply. |

## Photo galleries are switched off

The per-property photo gallery (and its lightbox) has been **removed** from the
detail pages. Showing a grid of obviously-illustrated placeholders made the
pages look unfinished — a gallery is worth having only once real photography
exists.

Every `gallery` array in `src/data/communities.js` is now empty. To switch
galleries back on:

1. Put real photos in `public/images/communities/<folder>/`.
2. Fill the `gallery: []` array for that property with `{ src, alt }` entries.
3. Restore the gallery block on the detail page — it was a `<Gallery>`
   component rendered between the unit list and the map in
   `src/pages/communities/[slug]/index.astro`. The component itself was
   deleted; recover it from version control, or ask for it to be rebuilt.

The `gallery` field is deliberately still in the data model so nothing else
needs changing when that day comes.

## Practical notes

- **Format.** JPG for photographs, PNG for floor plans. If you want WebP, export
  both and change the extension in `communities.js` — the markup does not care.
- **Weight.** Aim under 250 KB for heroes, under 150 KB for gallery images. The
  brief targets a sub-2s load on 4G and images are the whole budget.
- **Orientation.** Shoot landscape. Every slot is landscape; a portrait photo
  will be centre-cropped and you will lose the top and bottom.
- **Alt text.** Written per image in `communities.js`, not here. Describe the
  actual property — "brick townhouse fronts with white trim at Enchanted Oaks",
  not "house exterior". This is both an accessibility and an SEO requirement.
- **The `srcset` question.** Slots currently ship a single `src` with a `sizes`
  hint. If you generate multiple widths later, add a `srcset` attribute in the
  component — the `sizes` values are already correct for the layout.
