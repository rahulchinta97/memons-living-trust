# Memons Living Trust — property site

Static site for four rental communities in Pasadena, Texas. Built with
[Astro](https://astro.build). Every page, route, sitemap entry and schema block
is generated from one data file — you should never need to edit markup to
change a rent figure or add a property.

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # writes dist/
npm run preview   # serves dist/ exactly as it will deploy
```

---

## Before this goes live

Search the project for `TODO` and work through the list. The important ones:

1. **`src/data/communities.js`** — all rents, deposits, square footage,
   addresses, availability, amenities and coordinates are realistic
   **placeholders**. Nothing there has been confirmed. Fix this first.
   **Memons Living Trust Homes** is the exception worth understanding: its 17
   addresses are real, but every rent, bedroom, bathroom and square-footage
   value is deliberately `null`, so those homes show "Call for rent" instead of
   an invented figure. Fill any value in and that house immediately starts
   showing real figures and joins the price and bedroom filters — no code
   changes needed. All 17 are currently marked `occupied`; set a status to
   `available` and the house appears on `/availability`.
2. **`public/send-inquiry.php`** — set `MAIL_TO` and `MAIL_FROM`. The form
   posts here and will not deliver until `MAIL_FROM` is a real mailbox on the
   domain (see below).
3. **`astro.config.mjs`** and **`public/robots.txt`** — set the real domain.
4. **Photography** — every image is a placeholder frame. See
   `public/images/README-IMAGE-SPECS.md` for the exact size each slot expects.

---

## Two kinds of property

The `communities` array holds both:

- **Apartment-style properties** (Enchanted Oaks, Riviera Palm, Memon Lane,
  Fairmont) — repeating floor plans, each with a name like "The Oak".
- **House collections** (Memons Living Trust Homes) — individual addresses, each
  rented on its own lease. Set `isHouseCollection: true` on the community and
  give each unit a `streetCity`. The site then says "houses" instead of "plans",
  draws detached-house placeholders, and shows the address as the unit name.

Both use the same data shape and the same page templates.

### Prices are optional

Any unit may set `rent`, `deposit`, `bedrooms`, `bathrooms` or `squareFeet` to
`null`. The UI degrades to "Call for rent" / "Call for size and layout" rather
than printing a wrong number. Unpriced entries stay **visible under every
filter** — hiding a home because it has no published price would mean a renter
never learns it exists.

## Add a community

Append one object to the `communities` array in `src/data/communities.js`. That
is the whole job. You get, automatically:

- `/communities/<slug>` and `/communities/<slug>/units`
- a row in the property rail on every page
- a card on `/communities`, included in the filters
- its available units on `/availability`
- two new sitemap entries
- `ApartmentComplex` JSON-LD with its units and amenities

```js
{
  slug: 'new-community-name',        // becomes the URL — lowercase, hyphens
  name: 'New Community Name',        // full name, used in headings and titles
  shortName: 'New Community',        // used in the rail and tight spaces
  tagline: 'One plain sentence about what it is and where.',
  address: '1234 Example Street',
  city: 'Pasadena',
  state: 'TX',
  zip: '77505',
  neighborhood: 'Fairmont Park',     // shown on the index card
  description: ['Paragraph one.', 'Paragraph two.', 'Paragraph three.'],
  heroImage: '/images/communities/new-community/hero.jpg',
  heroAlt: 'Describe the actual building, not "house exterior".',
  gallery: [{ src: '...', alt: '...' }],
  amenities: ['Assigned parking', 'On-site laundry'],
  petPolicy: '...',
  parking: '...',
  laundry: '...',
  utilitiesIncluded: ['Water', 'Trash'],
  coordinates: { lat: 29.6580, lng: -95.1350 },
  units: [ /* see below */ ],
}
```

Then create `public/images/communities/new-community/` and drop the photos in.

## Add a unit

Append to that community's `units` array:

```js
{
  id: 'nc-plan-name',                // unique across the whole site
  floorPlanName: 'The Example',
  bedrooms: 2,
  bathrooms: 1.5,                    // decimals are fine
  squareFeet: 1080,
  rent: 1250,                        // number, not a string — it is sorted on
  deposit: 800,
  status: 'available',               // 'available' | 'occupied' | 'coming-soon'
  availableDate: '2026-08-01',       // YYYY-MM-DD, or null when occupied
  floorPlanImage: '/images/communities/new-community/plan-example.png',
  floorPlanAlt: 'Describe the layout the drawing shows.',
  photos: [{ src: '...', alt: '...' }],
  features: ['Two stories', 'Private patio'],
}
```

**Only `status: 'available'` units appear on `/availability`.** To take a unit
off the market, change its status — do not delete it, or you lose the floor plan
from the community page.

`rent`, `bedrooms` and `availableDate` drive the sorting on `/availability`, so
they must be a number, a number, and a `YYYY-MM-DD` string respectively.

## Swap images

Paths in `communities.js` point at files in `public/`. A path of
`/images/communities/fairmont/hero.jpg` means the file lives at
`public/images/communities/fairmont/hero.jpg`.

Until a real file exists, the slot renders a dashed placeholder printing the
size it wants. Match the dimensions in
[`public/images/README-IMAGE-SPECS.md`](public/images/README-IMAGE-SPECS.md) and
nothing on the page will shift when you drop the photo in.

Every image needs alt text describing **that specific property** — "brick
townhouse fronts with white trim at Enchanted Oaks", not "house exterior". It is
written next to the image path in `communities.js`.

## The inquiry form

The form posts to **`public/send-inquiry.php`**, which deploys to `public_html/`
with the rest of the site and runs on Hostinger's PHP. Nothing third-party is
involved and no inquiry data leaves your hosting account.

**Two things to set in that file before launch:**

```php
const MAIL_TO   = ['Manzoorm786@aol.com', 'Amberm786@aol.com'];
const MAIL_FROM = 'inquiries@memonslivingtrust.com';  // must be a real mailbox
```

`MAIL_FROM` has to be an address **on your own domain**, created in hPanel →
**Emails**. This matters: Hostinger sends as your hosting account, so a message
claiming to be *from* an `aol.com` address fails SPF and gets spam-filed or
rejected. The visitor's own address goes into `Reply-To`, so hitting reply in
the inbox still answers the renter directly.

The script also:

- **re-validates every field server-side** — the browser checks are for the
  visitor's benefit, not security
- **strips CR/LF from input** so a form value cannot inject mail headers
- **rejects cross-origin POSTs** so other sites cannot use it as a relay
- **carries a honeypot field** (`company`, positioned off-screen) that silently
  absorbs bot submissions

### Testing it

**PHP does not run under `npm run dev` or `npm run preview`.** Submitting
locally gets a 405 and the visitor sees the "call the office" fallback — that is
expected, not a bug. The form only works once uploaded to Hostinger. Test it
there by sending yourself a real inquiry after the first deploy.

### Using a hosted service instead

Change `ENDPOINT` in `src/pages/contact.astro` to the provider's URL. The
`FormData` body works as-is for both Formspree and Web3Forms (Web3Forms also
needs a hidden `access_key` field).

---

## Deploy to Hostinger

```bash
npm run build
```

Everything to upload is in `dist/`.

**Via hPanel File Manager**

1. hPanel → **Files** → **File Manager**
2. Open `public_html/`. Delete what is in there if this replaces an existing
   site — but download a copy first.
3. Upload **the contents of `dist/`**, not the `dist` folder itself.
   `public_html/index.html` must exist when you are done, and
   `public_html/send-inquiry.php` alongside it.

**Via FTP**

1. hPanel → **Files** → **FTP Accounts**, get the host, username, password.
2. Connect with FileZilla and upload the contents of `dist/` into
   `public_html/`.

**After the first deploy**

- Set the real domain in `astro.config.mjs` (`site`) and `public/robots.txt`,
  then rebuild. Canonical URLs, OG tags and the sitemap all read from it.
- Turn on free SSL: hPanel → **Security** → **SSL**.
- Submit `https://yourdomain.com/sitemap.xml` in Google Search Console.

No `.htaccess` is needed. The build emits real directories with `index.html`
inside, so `/contact` resolves without rewrite rules.

---

## How it is put together

```
src/
├── data/communities.js       ← the single source of truth. Start here.
├── layouts/BaseLayout.astro  ← <head>, SEO, JSON-LD, header/footer/call bar
├── components/
│   ├── PropertyRail.astro    ← the four-community rail (see below)
│   ├── UnitRow.astro         ← one unit; used on detail + availability
│   ├── Gallery.astro         ← lazy grid + keyboard lightbox
│   ├── InquiryPanel.astro    ← sticky desktop panel on detail pages
│   ├── MapEmbed.astro        ← lazy Google Maps iframe, no API key
│   ├── SiteHeader.astro
│   ├── SiteFooter.astro      ← contact details on every page
│   └── MobileCallBar.astro   ← fixed call button under 1024px
└── pages/
    ├── index.astro
    ├── communities/index.astro
    ├── communities/[slug]/index.astro   ← one template, four pages
    ├── communities/[slug]/units.astro
    ├── availability.astro
    ├── contact.astro
    ├── apply.astro
    ├── 404.astro
    └── sitemap.xml.js
```

**The design** follows property-portal conventions: a full-bleed hero with an
overlaid search bar, photo-led cards with the price badged over the image, icon
spec rows (bed / bath / sq ft), an icon feature row, and filter bars on the
listing pages. The hero search hands its filters to `/availability` as query
parameters, which that page reads on load.

## Logo and brand colour

The logo lives in `public/images/brand/`:

| File | What it is | Used on |
|---|---|---|
| `logo.png` | the original artwork as supplied | source of truth |
| `logo-mark.png` | just the "M" monogram, trimmed | header |
| `logo-full.png` | the whole lockup, trimmed | footer |

The two variants are **derived from `logo.png`** — replace that file and run:

```bash
node scripts/make-logo-variants.mjs
```

The palette is sampled from the logo: **navy `#0C3054`** and **leaf green
`#609C30`**. All tokens are in `src/styles/global.css` under `:root`.

Two things to know if you change the brand colours:

- The token names `--brick`, `--oak` and `--canopy` are **historical**. They now
  hold navy and green, not the brick and oak they were originally named for.
  The comments next to each say what it actually is.
- `--canopy` is the true logo green, but it only reaches **3.3:1** against
  white — white text on it fails WCAG AA. `--signal` is a darkened version
  (`#47741F`, 5.6:1) used wherever the colour carries text. Use `--canopy` for
  decoration, `--signal` for buttons and labels.

The `--sh-*` shadow tokens are what give the cards depth; they are the main
lever if the design ever reads flat again.

**Typography** is Poppins (display, headings, prices, spec figures) and Open Sans
(body). Loaded from Google Fonts in `BaseLayout.astro`; to self-host for speed,
download the woff2 files into `public/fonts/` and replace that `<link>` with
`@font-face` rules.

**Placeholder photography** is generated by `node scripts/make-placeholders.mjs`
into `public/images/`. These are deliberately illustrative SVGs, not fake
photos — nobody should mistake them for the real buildings. Delete
`public/images/` and re-run the script to regenerate. When real photos arrive,
drop them in at the same paths and change the extensions in `communities.js`.

## Accessibility and performance notes

Things that are easy to break — check them if you change the markup:

- Every image carries `width` and `height`, which is what prevents layout shift.
  Keep them if you swap a photo, and match the real aspect ratio.
- Gallery and below-the-fold images use `loading="lazy"`. Hero images do not,
  deliberately — they are the largest contentful paint.
- Status is never signalled by colour alone. Available/occupied/coming-soon each
  get a different pip shape as well as a different colour.
- `prefers-reduced-motion` is honoured globally in `global.css`. If you add an
  animation, it is already covered.
- Form inputs are `font-size: 1rem` (16px) so iOS does not zoom on focus.
  Dropping below 16px reintroduces that.
- Tap targets are `min-height: 44px`.

## What is not built

Named plainly so nothing is a surprise:

- **No `srcset`.** Each slot ships one image with a correct `sizes` hint. If you
  generate multiple widths, add `srcset` in the components — the `sizes` values
  are already right.
- **No image optimisation step.** Astro's `<Image>` component is not used
  because the images are placeholders. Compress before uploading, or switch the
  components to `astro:assets` once real photography exists.
## What was verified in a browser

Driven with headless Chrome against the built output:

- **No horizontal overflow** at 375, 640, 768, 1024, 1280 and 1440px on the
  home, community detail and availability pages.
- **The rail switches correctly** — horizontal scroll-snap strip below 1024px
  (scrolling inside itself, not the page), 272px vertical rail above it.
- **Mobile call bar** shows below 1024px and hides above it.
- **Availability filters and sorting** — bedrooms, price, rail-as-filter, all
  four sort orders verified in the right order, and both clear buttons reset
  the rail's pressed state.
- **Empty state** appears on a genuinely impossible combination (3 bed under
  $1,100) and clears correctly.
- **Lightbox** opens on click, ArrowLeft/ArrowRight move, Escape closes, focus
  returns to the thumbnail that opened it.
- **Contact form** flags 4 fields on empty submit, catches a short phone number
  and a malformed email, clears each once fixed, and prefills the community
  from `?community=`.

- **Mobile menu** opens on tap and closes on Escape.
- **Hero search handoff** — selecting a community and bedroom count on the home
  page lands on `/availability` with both filters already applied.

Real bugs found and fixed this way: page-wide horizontal overflow from a grid
child missing `min-width: 0`; a lightbox that never opened because
`display: grid` silently overrode the `hidden` attribute; sub-44px tap targets
on footer, breadcrumb and card links; and a communities filter that price-tested
a community's cheapest plan overall instead of the cheapest plan at the selected
bedroom count.

Still worth a human eye: the site has only been checked programmatically, so
typography, spacing and colour balance have not been judged by anyone. Open it
with `npm run dev` before showing the client.
