# Client Site Starter

A boilerplate for building premium client marketing websites with Claude
Code. It ships three reusable slash commands and the process that connects
them — no site code, because the site is what you generate.

Extracted from the Luminara Dental Clinic build.

---

## Start a new project

```bash
cp -R ~/Development/client-site-starter ~/Development/<client-name>
cd ~/Development/<client-name>
rm -rf .git && git init
```

Then open the folder in Claude Code and work through the five steps in
[`docs/WORKFLOW.md`](docs/WORKFLOW.md).

---

## What's in here

```
.
├── README.md                    ← you are here
├── .claude/
│   ├── launch.json              local preview server on :4173
│   └── commands/
│       ├── research.md          step 1 — /research
│       ├── build-site.md        step 3 — /build-site
│       └── swap-assets.md       step 4 — /swap-assets
├── docs/
│   └── WORKFLOW.md              the five steps, start here
└── references/
    └── README.md                what images to drop in, and why
```

Nothing else is shipped on purpose. `business-context.md`,
`required-assets.md`, `index.html`, `css/`, `js/`, and `assets/` are all
**outputs** — they get generated per client, and a stale copy of someone
else's would poison the next build.

---

## The five steps, in one breath

1. **`/research`** produces `docs/business-context.md`: every verifiable
   fact about the client with a source URL, and an explicit list of what
   couldn't be confirmed.
2. **References.** Drop the logo, brand visuals, and inspiration into
   `references/` — any file names. See that folder's README for the style
   cascade.
3. **`/build-site`** produces the site *and* `docs/required-assets.md`,
   the checklist you hand the client.
4. **`/swap-assets`** replaces placeholders with real assets as they
   arrive, verifies them in a browser, and ticks the checklist.
5. **Enhance.** Components, animation, polish — last, after real content
   lands.

Full detail in [`docs/WORKFLOW.md`](docs/WORKFLOW.md).

---

## The two rules that make it work

**Never let the agent invent client facts.** Prices, testimonials, staff
credentials, addresses, review counts — an agent produces these fluently
and wrongly. That's why research comes first and why the brief ends with an
"unverified" list. Anything on that list ships as a labeled placeholder, not
as fact.

**Rank the references, don't average them.** Style follows the
highest-ranked category in `references/` that actually exists —
`logo > brand visual > inspiration` — while layout always comes from the
inspiration. Hand an agent an unranked folder and the client's site comes
out tinted with a competitor's colors. Rank it, and the site looks like
the brand.

---

## Preview

`.claude/launch.json` serves the site at `http://127.0.0.1:4173` via
`python3 -m http.server`. Start it through Claude Code's preview tool so
the page stays addressable for screenshots and console inspection — that's
step 3's verification loop, and it's the step that catches blocked map
iframes and broken mobile reflows before the client does.
