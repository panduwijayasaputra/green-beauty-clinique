# References

Drop the visual inputs for the build here **before** running the website
build prompt. File names don't matter — the build agent reads every image
in this folder and classifies it. What matters is knowing which category
each image falls into, because the category decides how it gets used.

Any image format the agent can read works (`.png`, `.jpg`, `.webp`,
`.svg`). Several images per category is fine.

## Three categories

| Category | What it is | What it contributes |
|---|---|---|
| **Logo** | The brand mark or wordmark. | Exact colors, wordmark typography, the mark's shape language. |
| **Brand visual** | Anything the brand made itself — Instagram grid, product packaging, storefront, printed collateral. | Photography mood, and how the palette is used in the wild. |
| **Inspiration** | A site or design you like, usually from *another* brand. | Layout and structure: hero composition, section order, card and grid shapes. |

## The style cascade

Style — color, typography, visual identity — comes from the
highest-ranked category **actually present in the folder**:

```
logo  >  brand visual  >  inspiration
```

- Logo in the folder? Style follows the logo.
- No logo, but a brand visual? Style follows the brand visual.
- Neither? Only then does style fall back to the inspiration.

Lower-ranked references don't get a vote on style once a higher one
exists. A brand visual can *fill gaps* the logo is silent on — the logo
has no photography mood — but it cannot override a color the logo
already establishes.

**Layout sits outside the cascade.** Structure always comes from the
inspiration, whatever else is in the folder. A logo tells you nothing
about where the hero sits.

## Why rank them instead of averaging them

Two failures, one rule each.

Hand an agent a folder of images without ranking them and it averages
them — the client's site comes out tinted with the *inspiration site's*
colors, which belong to a different company. The cascade exists to make
brand material outrank borrowed material, always.

The fallback direction matters too. Plenty of clients arrive with no
logo, or a logo that's a scanned JPEG of a fax. When there's genuinely
no brand material, the inspiration is all you have, and inventing a
palette from nothing is worse than borrowing a coherent one. Say so out
loud in the build, and flag the palette as provisional.
