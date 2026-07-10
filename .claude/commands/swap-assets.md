---
description: Swap placeholders for delivered assets, verify in the browser, then tick them off required-assets.md.
argument-hint: [filename ...] — omit to process every delivered asset
---

Swap real assets into the site for the placeholders they replace, and
mark them off the checklist.

Scope: **$ARGUMENTS**

If no filenames are given above, process every delivered asset. If
filenames are given, touch only those and leave the rest alone.

---

# The join key is the filename

Three places refer to the same asset, always by file name:

- A bullet in @docs/required-assets.md — `- [ ] **hero-reception.jpg** — 3:2 …`
- An HTML comment at the slot in `index.html` —
  `<!-- IMAGE SLOT: assets/hero-reception.jpg — see docs/required-assets.md -->`
- The delivered file itself — `assets/hero-reception.jpg`

That is what makes this mechanical. If a delivered file matches no
checklist bullet, do not guess where it goes.

---

# Workflow

## 1. Inventory before editing

- Parse `docs/required-assets.md` into entries: filename, checked state,
  expected ratio, description.
- List what's actually in `assets/`.
- Join the two on filename, and sort every asset into one of four buckets:

  | Bucket | Meaning | Action |
  |---|---|---|
  | **Ready** | Unchecked bullet, file present | Swap it |
  | **Done** | Checked bullet, file present | Skip |
  | **Missing** | Unchecked bullet, no file | Leave unchecked, report |
  | **Orphan** | File present, no bullet | Report, never guess a slot |
  | **Stale** | Checked bullet, no file | Report loudly — someone deleted a live asset |

Report the buckets before you touch a file. If nothing is Ready, say so
and stop.

## 2. Swap each Ready asset

1. Find the `IMAGE SLOT` comment naming that filename in `index.html`.
2. Replace the placeholder markup with a real `<img>`:
   - `alt` written from the bullet's description — descriptive, not the
     filename.
   - `width` and `height` set to the file's true pixel dimensions, so the
     browser reserves space and the page doesn't shift as images decode.
   - `loading="lazy"` on everything except images above the fold.
3. Change the **minimum** CSS — usually just `object-fit` and
   `object-position`. Reuse the existing container shape, shadow, and
   overlay rather than rebuilding them. A swap that rewrites the section's
   layout is a swap that went wrong.
4. Leave the `IMAGE SLOT` comment in place, but rewrite it to record what
   landed: `<!-- hero-reception.jpg — delivered 1800×1200 -->`.

## 3. Check the delivered file against its spec

Read the real pixel dimensions and file size. Compare to the bullet.

**A spec miss is a flag, not a blocker.** Swap it in anyway, then report
it. A 1.7 MB JPEG where the spec said under 250 KB is worth an
optimization pass later; it is not worth leaving a placeholder on the
page today.

Flag when:

- The aspect ratio is off by more than ~2% (the crop will not match the
  container).
- The file is more than 2× the weight budget.
- The image is smaller than the spec's pixel target (it will look soft on
  retina).
- The format isn't `.png`, `.jpg`, or `.jpeg`.

## 4. Verify in the browser, before ticking anything

- Start the dev server via the preview tool / `.claude/launch.json`.
- Screenshot every section you touched, at desktop and at 375px.
- Confirm each swapped image actually renders — not a broken-image icon,
  not a 404 in the network log, not the placeholder still showing because
  a CSS `background-image` was the real source all along.
- A screenshot taken right after `location.reload()` can catch a
  mid-paint frame and look broken when the page is fine. Re-screenshot
  after a pause before concluding anything is wrong.

## 5. Only now, tick the box

Change `- [ ]` to `- [x]` on that bullet — and **only** for assets that
cleared all three gates:

1. The file exists in `assets/`.
2. Its `<img>` is live in `index.html`, placeholder markup gone.
3. You saw it render in a screenshot.

File presence alone is never enough. A checked box means "this is on the
site and I looked at it," and the moment it means anything weaker the
checklist stops being worth reading.

Never edit the description, ratio, or prompt on a bullet while ticking
it. If the delivered asset genuinely supersedes the spec, say so in the
report and let a human change the spec.

---

# Reporting

Close with:

- **Swapped** — filename, section, delivered dimensions.
- **Flagged** — spec misses, with what's wrong and whether it needs a
  follow-up optimization pass.
- **Still missing** — unchecked bullets, so the client knows what to send.
- **Orphans and stale entries** — anything that didn't line up.
- Screenshot evidence for each section you touched.

Then state how many bullets remain unchecked. That number is the honest
answer to "is the site done?"
