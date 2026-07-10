# Required assets — Green Beauty Clinique website

Checklist for the client (and for `/swap-assets`). Every unchecked box is
currently a **labeled placeholder** on the site. Drop delivered files into
`assets/` using **exactly these file names**, then run `/swap-assets`.

All images must be `.png`, `.jpg`, or `.jpeg`.

---

## Brand

- [ ] **logo.png** — 1:1 (min 600×600), transparent background preferred
      The GREEN wordmark ("GREEN / Beauty Clinique") as a clean export —
      vector-derived PNG, not a screenshot. The current site renders the
      wordmark as styled text; this file replaces it in the nav and footer.
      **Source:** client's original logo files.

## Hero

- [ ] **hero-treatment.jpg** — 4:5 (1200×1500)
      A real GREEN treatment moment: therapist's gloved hands during a
      facial/laser session, patient relaxed, bright soft light, sage/white
      environment. Faces may be cropped if patient consent is an issue.
      **Source:** photography — must be the real clinic. The Instagram feed
      already has many usable frames; send the original file, not a screenshot.
      **Interim free stock (Pexels, free license):**
      [gloved hands / clay-mask close-up](https://www.pexels.com/photo/unrecognizable-beautician-removing-clay-mask-from-woman-face-12115040/) ·
      [facial treatment in modern clinic](https://www.pexels.com/photo/woman-getting-a-facial-treatment-7446659/)
      — generic illustration only; must not be captioned as GREEN's clinic.

## Hero — cinematic video variant (Variant A)

A second hero section sits **above** the original one on the page. Both are
live; the client picks one and the loser gets deleted. These three files
back the video variant.

- [ ] **hero-cinematic.mp4** — 16:9 (1920×1080), ~10 s, silent, looping
      A calm, slow treatment moment filmed at GREEN — a laser handpiece,
      booster application, or facial in progress. No speech, no music
      (the site plays it muted). Steady shot, bright clinical light.
      **Source:** videography — must be the real clinic.
      **Currently:** interim stock (Pexels 4264902), trimmed and re-encoded
      to 10 s / 1080p / 713 KB.

- [ ] **hero-cinematic-720.mp4** — 16:9 (1280×720), same clip as above
      Mobile rendition, served below 860 px to save data.
      **Source:** same footage as `hero-cinematic.mp4`, downscaled.
      **Currently:** interim stock, 326 KB.

- [ ] **hero-cinematic-poster.jpg** — 16:9 (1920×1080)
      First frame of the video. Shown before playback starts, and shown
      *instead* of the video for visitors who prefer reduced motion.
      **Source:** frame export from the final video.
      **Currently:** interim stock frame, 78 KB.

## About / founder

- [ ] **founder-portrait.jpg** — 4:5 (1200×1500)
      Professional portrait of dr. Maya Suryanti in the clinic, soft natural
      light, ivory/sage backdrop.
      **Source:** photography strongly preferred — this is a real, named,
      identifiable physician. See the warning below before generating.
      **Reference on file:** `assets/owner.png` (her own Instagram photo:
      hijab, pale-blue knit cardigan, seated in a bright pastel interior).
      Use it as the identity reference for any image-to-image edit.

### Identity anchor (paste into every prompt about her)

> Indonesian woman in her mid-40s, warm medium skin tone, softly rounded
> face, dark almond eyes, gentle closed-lip smile, neatly draped plain
> hijab framing the face. Same person as the attached reference photo —
> preserve her exact facial identity, proportions, and age.

### Prompt — image-to-image (recommended, run with `owner.png` attached)

> Using the attached photograph as the identity reference, create a
> professional clinic portrait of the **same woman** — identical face, facial
> structure, skin tone, eye shape, smile, and age. Do not idealise, slim,
> lighten, or otherwise alter her likeness.
>
> **Wardrobe:** a crisp white medical coat over a soft sage-green blouse;
> plain sage-green or ivory hijab, neatly draped, no pattern. Remove the
> pouch and every object from her hands; hands relaxed and lightly clasped,
> or arms softly folded.
>
> **Setting:** a calm modern aesthetic clinic, background thrown gently out
> of focus — ivory wall, hint of a white treatment cabinet, one blurred
> potted plant at the frame edge. No signage, no text, no clutter.
>
> **Light:** soft diffused daylight from the left, gentle fill from the
> right, no harsh shadows, no flash, no clinical fluorescent cast.
>
> **Framing:** vertical 4:5 portrait, waist-up. Place her slightly left of
> centre, turned a few degrees so she faces into the open right side of the
> frame (the website sets text to her right). Comfortable headroom. Shallow
> depth of field around f/2.2, tack-sharp on the eyes.
>
> **Palette:** sage green #95B6AD, ivory #F6F3EC, off-white #FFFAFE, deep
> green #222B24 accents only.
>
> **Avoid:** text, watermarks, logos, name tags, instruments in hand, other
> people, extra fingers, beauty-filter skin smoothing, oversaturated colour,
> any change to her facial identity.

### Prompt — variant B (tighter crop, same identity anchor)

> Head-and-shoulders portrait, 4:5. White medical coat, sage hijab. Plain
> ivory studio backdrop with a soft sage gradient. Even, soft frontal light.
> Direct eye contact, warm closed-lip smile. Everything else as above.

### ⚠ Before you publish a generated likeness

`owner.png` is a real, named doctor. An AI-generated image of her presented
as her photograph on a medical clinic's website is a misrepresentation risk,
regardless of how good the likeness is — and it needs **her explicit
consent** either way. Order of preference:

1. **A real new photo** (a phone portrait by a window beats any generation).
2. **A retouch of `owner.png`** — crop to 4:5, clean the background, relight.
   Preserves the truth of the image.
3. **AI image-to-image**, only with her sign-off, and never captioned in a
   way that implies it is a photograph.

## Treatments (category cards)

These five may ship as AI stand-ins **temporarily** — they are styled
close-ups without identifiable faces. Replace with real treatment
photography when available.

- [ ] **treatment-injectables.jpg** — 4:3 (1200×900)
      Close-up of a fine syringe and ampoule on a clean tray.
      **Source:** AI-generated placeholder.
      **Prompt:** A fine cosmetic syringe and glass ampoule resting on a
      brushed steel tray, sage green cloth beneath, soft diffused daylight
      from the left, shallow depth of field, editorial clinical photography,
      airy ivory background, no hands, no faces, no text, no logos.
      **Interim free stock (Pexels, free license):**
      [anti-aging injection close-up, cottonbro studio](https://www.pexels.com/photo/botox-injection-treatment-7582568/) ·
      [forehead injectable procedure](https://www.pexels.com/photo/dermatologist-injecting-botox-on-client-s-forehead-7581583/)

- [ ] **treatment-booster.jpg** — 4:3 (1200×900)
      Serum vials / skin-booster ampoules with soft botanical shadow.
      **Source:** AI-generated placeholder.
      **Prompt:** Three small glass serum vials with droppers on a matte
      ivory surface, soft leaf shadows falling across, pale sage green
      accents, luxury skincare editorial photography, bright airy light,
      shallow depth of field, no text, no logos, no faces.
      **Interim free stock (free license):**
      [minimalist serum + dropper (Pexels)](https://www.pexels.com/photo/natural-skincare-serum-in-minimalist-setting-34939744/) ·
      [serum poured from dropper (Unsplash)](https://unsplash.com/photos/serum-is-being-poured-from-a-dropper-bottle-j24HPh0Q84g) ·
      [cream jars + dropper on beige (Unsplash)](https://unsplash.com/photos/cosmetic-cream-jars-serum-dropper-bottle-and-dry-flowers-leaves-on-beige-background-natural-skincare-products-organic-beauty-products-ShuXkYOkDvs)

- [ ] **treatment-laser.jpg** — 4:3 (1200×900)
      A modern aesthetic-laser handpiece on a clean counter.
      **Source:** AI-generated placeholder.
      **Prompt:** A sleek white cosmetic laser handpiece resting on a clean
      white clinic counter, subtle sage green wall in the background, soft
      clinical daylight, minimalist medical aesthetic, editorial product
      photography, no people, no text, no logos.
      **Interim free stock (Pexels, free license):**
      [light-therapy device facial](https://www.pexels.com/photo/professional-facial-treatment-in-spa-setting-32078961/) ·
      [aesthetic procedure in clinic](https://www.pexels.com/photo/professional-aesthetic-treatment-in-clinic-setting-34297951/)

- [ ] **treatment-lifting.jpg** — 4:3 (1200×900)
      Abstract close-up suggesting lifting/threads: rolled cotton, fine
      thread spools on tray.
      **Source:** AI-generated placeholder.
      **Prompt:** Fine surgical thread spools and folded gauze arranged on a
      ceramic tray, ivory and sage palette, soft window light, elegant
      minimal clinical still life, shallow depth of field, no people, no
      text, no logos.
      **Interim free stock:** no faithful free match found for thread-lift
      imagery — use the AI prompt above, or as a neutral stand-in:
      [spa still life — soap, brush, towels (Pexels)](https://www.pexels.com/photo/stack-of-natural-soap-brush-and-towels-4210374/)

- [ ] **treatment-facial.jpg** — 4:3 (1200×900)
      Facial-treatment still life: mask brush, bowl, rolled towels.
      **Source:** AI-generated placeholder.
      **Prompt:** A ceramic bowl with white clay mask, wooden mask brush and
      rolled white towels on a pale stone surface, single eucalyptus sprig,
      sage green and ivory palette, bright spa editorial photography, no
      people, no text, no logos.
      **Interim free stock (Pexels, free license):**
      [spa still life — soap, brush, towels](https://www.pexels.com/photo/stack-of-natural-soap-brush-and-towels-4210374/) ·
      [soothing facial mask session](https://www.pexels.com/photo/relaxing-spa-facial-treatment-session-37229301/) ·
      more at [pexels.com/search/clay mask](https://www.pexels.com/search/clay%20mask/)

## Signature — Glass Skin Peel

- [ ] **glass-skin-peel.jpg** — 4:5 (1200×1500)
      Real Glass Skin Peel session at GREEN (mid-treatment close-up, gloved
      hands, glowing skin).
      **Source:** photography preferred — the clinic posts this treatment
      often; an original frame from their own content is ideal.
      **Interim free stock (Pexels, free license):**
      [facial treatment at skincare clinic](https://www.pexels.com/photo/facial-treatment-at-a-skincare-clinic-30809944/) ·
      [cosmetic procedure in clinic](https://www.pexels.com/photo/professional-cosmetic-procedure-in-clinic-setting-30809947/)

## Facility

> **All three are currently filled with GREEN's *own* photographs**, lifted
> from the Instagram grid capture in `references/ig-visual.png` and upscaled
> from ~312 px tiles to 1248×936. They are genuinely the real facility — but
> they are **soft**, roughly a quarter of the specified resolution. Boxes stay
> unchecked until the client sends the originals. No stock was used here: every
> stock candidate carried another business's signage or an off-brand palette.

- [ ] **clinic-reception.jpg** — 4:3 (1600×1200)
      The real reception / waiting area.
      **Source:** photography — must be the real facility.
      **Currently:** GREEN's own waiting area (green velvet sofas), upscaled
      from Instagram. Page caption reads "Ruang tunggu" because no reception
      desk is visible in the frame.

- [ ] **clinic-treatment-room.jpg** — 4:3 (1600×1200)
      A treatment room with beds, clean and bright.
      **Source:** photography — must be the real facility.
      **Currently:** GREEN's own laser room (therapist in goggles at the
      device), upscaled from Instagram. Caption: "Ruang perawatan & alat laser".

- [ ] **clinic-glow-corner.jpg** — 4:3 (1600×1200)
      The "Glow Photo Corner" set-piece (flower wall / green sofa).
      **Source:** photography — must be the real facility.
      **Currently:** GREEN's own Glow Photo Corner, upscaled from Instagram.
      The clinic's own "GLOW Photo Corner" lettering is part of the set.

## Trust / accreditation

- [ ] **accreditation-certificate.jpg** — A4 portrait (min 1200×1700)
      High-resolution scan of the Kemenkes accreditation certificate
      no. YM.02.01/D/46373/2024 (level Paripurna). A pinned Instagram photo
      of it exists; the site needs the clean scan.
      **Source:** client document scan.

## Promo

- [ ] **promo-current.jpg** — 1:1 (1080×1080)
      The current month's promo artwork, exactly as posted to Instagram.
      Replace monthly.
      **Source:** client's own campaign art.
      **Currently:** GREEN's own "Special Anniversary — 20 Years of Glowing
      Confidence" artwork, upscaled from the Instagram grid capture. It is a
      real GREEN asset but **not this month's promo** — swap it for the
      current campaign, at full resolution, before launch.

---

## Interim free-stock policy

Where a bullet lists an **Interim free stock** line, those images come from
[Pexels](https://www.pexels.com/license/) / [Unsplash](https://unsplash.com/license)
— both free for commercial use, no attribution required. Rules:

- They are **temporary stand-ins only**; the checkbox stays **unchecked**
  until the client's real asset replaces them.
- Never caption or position them as GREEN's own clinic, staff, or patients
  (both licenses forbid implying endorsement by identifiable people).
- **Not eligible for stock under any circumstances:** `founder-portrait.jpg`,
  the three `clinic-*.jpg` facility shots, `accreditation-certificate.jpg`,
  `promo-current.jpg`, `logo.png` — a stock substitute there would present
  someone else's face, premises, or documents as GREEN's.
- The **hero video** is the highest-risk stock asset on the page: full-bleed
  footage of a stranger's clinic reads as GREEN's own room. It is acceptable
  for a design review, but should not go live to patients before the clinic
  shoots ~10 seconds of its own footage (a phone on a tripod is enough).

## Delivery specs

- **Weight budget:** ≤ 300 KB per image (hero and certificate ≤ 450 KB).
  Export at 2× the display size listed above for retina, JPEG quality ~80.
- **Video budget:** ≤ 1.5 MB for the 1080p hero clip, ≤ 500 KB for the 720p
  rendition. H.264 MP4, `yuv420p`, no audio track, `+faststart`. Keep it
  under ~12 s — it loops.
- **Where files go:** the `assets/` folder at the project root, with the
  exact file names above. `/swap-assets` joins on filename.
- **Brand colors (for any artwork):** sage `#95B6AD` · off-white `#FFFAFE`
  · deep green `#222B24` · champagne gold `#CDC899`.
- **No text baked into photos** (except `promo-current.jpg` and the
  certificate scan).

## Data to confirm with owner (blocking content, not files)

These are live placeholders in the site copy until confirmed — see
`docs/business-context.md` §16 for the full list:

1. **Opening hours** — sources conflict (09:00–20:00 vs 10:00–18:00 daily).
2. **Public phone number** — two numbers circulate (0811-7038-008 vs
   +62 851-0000-8005); the site currently links only the clinic's own
   published WhatsApp link (`wa.me/message/4WDBKUUAPF7WF1`) and shows no
   phone digits.
3. **Current price list** — no prices are shown on the site until supplied.
4. **Definitive treatment menu** — cards reflect the clinic's own Instagram;
   confirm names/spellings ("Celskin", "Subsisi + EGF", "Green Glow Lift").
5. **Testimonial permission** — quotes from @xeesoojin, @dessynataliirwn and
   the Sept 2025 testimonial card are used with attribution to Instagram;
   confirm the clinic has/obtains permission, or they come off.
6. **Address spelling** — site uses "Ruko Central **Kencana**" per the
   Kemenkes certificate; Google listing says "Kecana". Confirm and align.
7. **Google rating & review count** — not on the site yet; supply to add to
   the trust bar.
8. **Email address** — none published; contact section omits email.
9. **Pregnancy/nursing-safe treatments** — mentioned in FAQ as "tanyakan ke
   dokter"; confirm before promising.
