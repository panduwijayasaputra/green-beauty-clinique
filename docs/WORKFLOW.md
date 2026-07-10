# Workflow: Building a Premium Client Website with Claude Code

Five steps. Each one produces a file the next step reads. Don't skip ahead
to the build — an agent without grounded facts invents plausible-sounding
ones, and fake prices or fake credentials on a client site are worse than
no content at all.

Three of the five steps are slash commands. Run them from the project root.

```
1. /research  →  2. References  →  3. /build-site  →  4. /swap-assets  →  5. Enhance
   business-       references/       index.html         real photos         animation,
   context.md      (any images)      + assets           replace the         components,
                                     checklist          placeholders        polish
```

---

## 1. Research — `/research`

```
/research Luminara Dental Clinic · luminara.example · Jakarta
```

Gathers **every verifiable fact about the client** — who they are, what
they sell, where they are, how they talk about themselves, and who they
compete with — with a source URL on every claim, and everything that
couldn't be confirmed listed explicitly at the bottom instead of guessed
at.

That closing "unverified / open items" list is the point of the whole
exercise. It's what tells the builder which parts of the site must be
placeholders.

**Output:** `docs/business-context.md`

---

## 2. Reference preparation

Drop the brand marks, brand visuals, and inspiration into
[`references/`](../references/). **File names don't matter** — the build
agent reads every image in the folder and classifies it. See that
folder's [README](../references/README.md).

What matters is the **style cascade**. Color, typography, and visual
identity come from the highest-ranked category actually present:

```
logo  >  brand visual  >  inspiration
```

| Category | What it is | Contributes |
|---|---|---|
| **Logo** | The brand mark or wordmark | Exact colors, wordmark typography, mark shape |
| **Brand visual** | Instagram grid, packaging, storefront, print collateral | Photography mood, palette as used in the wild |
| **Inspiration** | A site or design from *another* brand | Layout and structure — and style **only** if there's no brand material at all |

Layout sits outside the cascade: structure always comes from the
inspiration. A logo tells you nothing about where the hero sits.

Ranking the references is the difference between a site that averages
your images and one that looks like the brand.

---

## 3. Build — `/build-site`

```
/build-site Luminara Dental Clinic · dental clinic · hero, about, services, doctors, location, contact
```

Produces two deliverables on purpose: the site *and*
`docs/required-assets.md`, a checklist of every image the site needs —
file name, expected ratio, description, whether it needs a photoshoot or
can be AI-generated, and the generation prompt if so. All image assets
are specified as `.png`, `.jpg`, or `.jpeg`.

The checklist is what a non-technical teammate or the client reads to
know exactly what to send back. It's a bullet list of checkboxes, and
each box gets ticked in step 4.

Everything unknown ships as a visually distinct placeholder, flagged both
in an HTML comment at the image slot and as a bullet in the checklist.
The comment names the asset's **filename** — that's the join key step 4
relies on.

**Output:** `index.html`, `css/style.css`, `js/main.js`,
`docs/required-assets.md`

---

## 4. Iterate: swap placeholders for real assets — `/swap-assets`

```
/swap-assets                      # every delivered asset
/swap-assets hero-reception.jpg   # just this one
```

As the client delivers assets into `assets/`, run the command. It joins
the checklist, the `IMAGE SLOT` comments, and the delivered files on
filename, then for each match: replaces the placeholder markup with a
real `<img>`, changes the *minimum* CSS, verifies in a browser, and only
then flips `- [ ]` to `- [x]`.

A checked box means **"this is on the site and I looked at it."** File
presence alone never ticks it — the moment a checked box means anything
weaker, the checklist stops being worth reading.

Delivered files that miss their spec (a 1.7 MB JPEG where the spec said
under 250 KB) get swapped in and **flagged**, not blocked. That's a later
optimization pass, not a reason to leave a placeholder on the page.

---

## 5. Enhance

Once real content is in, upgrade the surface: richer components, scroll and
hover animation, micro-interactions, refined type scale. Component sources
like [21st.dev](https://21st.dev) are useful here.

Do this **last**. Animating a layout that's still full of placeholder
silhouettes means redoing the animation when the real photos change the
proportions.

---

## Files

Shipped with the starter:

| File | Role |
|---|---|
| [`.claude/commands/research.md`](../.claude/commands/research.md) | Step 1 — `/research` |
| [`references/README.md`](../references/README.md) | Step 2 — what goes in the folder, and the style cascade |
| [`.claude/commands/build-site.md`](../.claude/commands/build-site.md) | Step 3 — `/build-site` |
| [`.claude/commands/swap-assets.md`](../.claude/commands/swap-assets.md) | Step 4 — `/swap-assets` |

Generated per project, not shipped:

| File | Produced by |
|---|---|
| `docs/business-context.md` | Step 1 — the content source of truth |
| `docs/required-assets.md` | Step 3 — the client-facing asset checklist |
| `index.html`, `css/`, `js/`, `assets/` | Step 3, filled in by step 4 |
