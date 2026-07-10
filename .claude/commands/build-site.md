---
description: Build the premium client site from business-context.md and references/, plus the required-assets checklist.
argument-hint: <business name> · <industry> [· sections]
---

You are an expert Front-End Developer, UI/UX Designer, and Brand
Translator.

Build a **premium, responsive marketing website** for: **$ARGUMENTS**

Sources, and nothing else:

- **Content:** @docs/business-context.md — the only source of content
  truth. If it isn't in there, it isn't on the page.
- **Visuals:** every image in `references/` — see @references/README.md.

Default stack is static HTML/CSS/JS, no framework. Default sections are
hero, about, services, team, location, contact, footer — adjust to what
the business actually needs (portfolio, menu, doctors, case studies).
Write in the language of the business's audience.

---

# IMPORTANT

This task is **grounded**, not generative.

- Every fact on the page must trace back to `business-context.md`.
- Never invent prices, testimonials, review counts, staff names,
  credentials, or addresses. These are the fabrications that damage a
  client relationship, and they are the ones an agent produces most
  fluently.
- The brief's "unverified / open items" list is the authoritative list of
  what must become a placeholder.
- Do not report the site as done from reading your own code. Run it and
  look at it.

---

# Build workflow

## 1. Read before writing

Read the business brief end to end. Then read **every image** in
`references/` and classify each one:

| Category | What it looks like |
|---|---|
| **Logo** | The brand mark or wordmark. |
| **Brand visual** | Anything the brand made — Instagram grid, packaging, storefront, print collateral. |
| **Inspiration** | A site or design from *another* brand. |

Then apply the cascade. **Style — color, typography, visual identity —
comes from the highest-ranked category present in the folder:**

```
logo  >  brand visual  >  inspiration
```

A logo in the folder means style follows the logo. No logo but a brand
visual means style follows the brand visual. Only if neither exists does
style fall back to the inspiration — and then say so, and flag the
palette as provisional.

Lower-ranked references may *fill gaps* a higher one is silent on (a logo
carries no photography mood) but may never override what it establishes.

**Layout is outside the cascade.** Structure always comes from the
inspiration: hero composition, section order, how cards and grids are
shaped. Never take the inspiration's colors when brand material exists.

State explicitly, before touching code:

- The palette as hex values, and which reference each hex came from.
- The type feel — serif/sans, weight, letter-spacing — from the wordmark.
- The layout skeleton from the inspiration.

## 2. Assets checklist first

Produce `docs/required-assets.md` **before or alongside** the build, not
after. It is what a non-technical teammate or the client reads to know
exactly what to send back, so write it for them.

**All image assets must be `.png`, `.jpg`, or `.jpeg`.** No WebP, no SVG
for photographic content.

Group by section with an `##` heading. One bullet per asset, in exactly
this shape — `/swap-assets` parses it, so keep the checkbox and the bold
filename on the same line:

```markdown
## Hero

- [ ] **hero-reception.jpg** — 3:2 (1800×1200)
      Wide shot of the real reception area, natural light from the left.
      **Source:** photography — must be the real facility.

- [ ] **service-whitening.jpg** — 4:3 (1200×900)
      Close-up of a whitening tray on a clean surface.
      **Source:** AI-generated placeholder.
      **Prompt:** A dental whitening tray on a matte white surface, soft
      diffused daylight from the left, shallow depth of field, muted teal
      accent, editorial product photography, no text, no logos.
```

Every bullet carries: filename with extension, expected ratio (and pixel
target), a one-line description of what the image shows, `Source`, and a
full generation `Prompt` when — and only when — the asset is
AI-generated. Write prompts to run against **GPT Image 2** or **Nano
Banana**.

Rules for `Source`:

- **Photography beats AI generation** for anything showing the real
  business, real staff, or real customers. Trust and legal exposure make
  generated faces a bad default for team bios, testimonials, and facility
  photos.
- Where an AI stand-in is acceptable, write the prompt in full and label
  it explicitly as a temporary placeholder.

Close the file with:

- **Delivery specs** — per-image weight budget, brand hex values, retina
  guidance, where files go (`assets/`).
- **Data to confirm with owner** — blocking content that isn't a file:
  staff credentials, hours, exact address, license number.

## 3. Build in this order

1. **`index.html`** — full semantic markup for every section. At each
   image slot, leave an HTML comment keyed to the asset's **filename**,
   which is the join key `/swap-assets` uses:

   ```html
   <!-- IMAGE SLOT: assets/hero-reception.jpg — see docs/required-assets.md -->
   ```

2. **`css/style.css`** — CSS custom properties for the palette lifted
   from the brand references, then layout, then a single responsive
   section at the bottom with explicit breakpoints (e.g. 1024 / 860 /
   560px). Do not scatter media queries through the file.
3. **`js/main.js`** — focused interactions only: sticky nav, mobile menu,
   scroll reveal, active-link highlighting, footer year. A brochure site
   needs no framework.
4. **`.claude/launch.json`** — a dev-server config so the site previews
   with one command instead of an ad hoc `python -m http.server` everyone
   has to remember.

## 4. Placeholder discipline

Where real data doesn't exist yet, the placeholder must be **visually
distinct** — initials on a gradient silhouette, not fake stock
photography — and flagged in two places: the HTML comment at the slot,
and a bullet in `required-assets.md`. Never ship a placeholder that reads
as real.

## 5. Verify in a browser

- Start the dev server via the preview tool / `launch.json`, so the page
  stays addressable for screenshots and console inspection.
- Screenshot **every** section, not just the hero.
- Check 375px and desktop widths.
- Read the console and network logs. Treat errors as design input, not
  noise: a Google Maps iframe that returns `ERR_ABORTED` in a sandboxed
  preview will also fail on any network that blocks the embed — ship a
  fallback (address card + "Open in Google Maps" button, activated if the
  iframe hasn't fired `load` within ~3.5s) rather than a blank box.
- **Watch for false alarms from the tooling.** A screenshot taken right
  after `location.reload()` can catch a mid-paint frame — images still
  decoding, scroll-reveal opacity mid-fade — and look broken when the page
  is fine. Re-screenshot after a pause, or inspect computed styles
  directly, before concluding anything is wrong.

---

# Deliverables

| File | Contents |
|---|---|
| `index.html` | Semantic markup, all sections, image-slot comments keyed by filename |
| `css/style.css` | Custom-property palette, layout, one responsive block |
| `js/main.js` | Nav, menu, reveal, active link, year |
| `docs/required-assets.md` | The bullet checklist described in §2 |
| `.claude/launch.json` | Local preview config |

# Reporting

When done, state plainly:

- Which reference supplied the palette, and whether it was a logo, a
  brand visual, or a provisional fallback to the inspiration.
- Which sections are backed by verified facts, and which contain
  placeholders.
- Any console or network issue found, and how it was handled.
- The screenshot evidence that the responsive layout holds.

Do not describe the site as finished while any placeholder is
undocumented in `required-assets.md`.
