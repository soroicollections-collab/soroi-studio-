# Soroi Collection — Design Rules

## HTML-First Design Rule

All design work begins in HTML/CSS. Claude generates a complete single-file HTML design using the brand guidelines, inspiration references, and colour system provided by Yasin. This HTML file is then converted to PDF via Puppeteer (`scripts/html-to-pdf.js`) and uploaded to Canva as a locked template layer.

**Never use Canva AI generation for brand design work.**

---

## Brand Guidelines by Property

### Soroi Blue Diani

**Fonts**
- Headlines / Titles: Cinzel (serif, elegant)
- Body / Supporting: Poppins (sans-serif, clean)

**Colour Palette — Beach Properties (2026 refresh)**
| Name | Hex | Usage |
|------|-----|-------|
| Warm Cream | `#f4e9df` | Background, light fills |
| Cloud White | `#FFFFFF` | Pure white space |
| Sage Teal | `#92beb1` | Secondary accent, dividers |
| Sky Blue | `#4ca3c3` | Secondary brand accent |
| Teal | `#2a8183` | Primary brand colour |
| Deep Teal | `#1b5f7a` | Dark accent, headlines |
| Warm Greige | `#ccc6b5` | Neutral accent, shared with the bush/safari palette |
| Bronze Gold | `#C4A265` | Accent only — use sparingly |

**Aesthetic:** Barefoot coastal luxury. Warm and airy rather than the previous cool-blue register. Ocean-influenced without being kitsch. Bronze Gold is a premium accent — never use it as a fill.

**Confirmed:** 2026-09-04, via the official Soroi Brand Guidelines 2026 PDF, per Yasin's direct instruction to treat it as a colour palette update — the "Beach Properties" swatches above replace the prior Alice Blue / Jordy Blue / Tufts Blue / Cobalt Blue set (a shift from a cool blue coastal register to a warmer teal/cream one). Cloud White and Bronze Gold are unaddressed by the 2026 doc and carried over unchanged.

**Accessibility:** A stairlift is installed on the main staircase, giving guests step-free access to the 2nd Floor (Shimoni, Zanzibar, Bahari Blue, Tiwi). Confirmed by Yasin, 2026-09-14, with a supporting photo of the installed unit.

---

### Soroi Amboseli

**Fonts**
- Headlines / Titles: Cinzel (serif), weights 400 and 600
- Body / Supporting: Poppins (sans-serif), weights 300 and 400

**Colour Palette — Bush / Safari (shared Soroi Collection earth palette, 2026 refresh)**
| Name | Hex | Usage |
|------|-----|-------|
| Parchment | `#FBF8F4` | Base background |
| Parchment Mid | `#f3eadf` | Cards, tinted sections, photo placeholders |
| Parchment Line | `#D4C9B8` | Dividers, rules, borders |
| Parchment Dark | `#ccc6b5` | Captions, muted labels |
| Ink | `#2C2C2C` | Body text |
| Ink Mid | `#4A4035` | Secondary body |
| Ink Light / Soroi Taupe | `#766553` | Labels, captions |
| Bronze | `#C4A265` | Accent — thin rules, labels, bullet dots only. Never as fill |
| Tsavo Earth | `#3D2B1F` | Dark headings, strong accents |
| Mara Gold | `#8B6914` | Section category labels, `[TBC]` placeholder text |
| Savannah Sand | `#C4956A` | Warm mid-tone accents |

**Motifs:** Kilimanjaro silhouette is the hero visual — referenced in copy, not kitsch illustration. Maasai cultural references are central. Unit names (Olkeri through Emayian, Oldonyo, Enkang, Boma) are brand assets — use them in copy and wayfinding design. Forested setting is a key differentiator from other Amboseli properties.

**Aesthetic:** Luxury safari editorial (Condé Nast Traveller Africa register). Parchment background reads as warm African earth, not white paper. Cinzel headlines are commanding and widely tracked; Poppins body at weight 300 is unhurried and airy. Bronze used sparingly as accent only. Earth tones throughout — never blue (blue is Diani-exclusive). No gradients, no box shadows, no decorative effects. Restraint is the luxury signal.

**Confirmed:** 2026-06-14, via the Amboseli Guest Guide brief — values above supersede the prior TBC placeholders. Parchment / Parchment Mid / Parchment Dark updated again 2026-09-04 per the official Soroi Brand Guidelines 2026 PDF (Yasin confirmed to treat it as a colour palette update); Ink, Bronze, Tsavo Earth, Mara Gold and Savannah Sand are unaddressed by that doc and carried over unchanged.

---

### Soroi Mara Bush Camp, Soroi Private Wing, Soroi Luxury Migration Camp

**Fonts**
- Headlines / Titles: Cinzel (serif), weights 400 and 600
- Body / Supporting: Poppins (sans-serif), weights 300 and 400

**Colour Palette — Bush / Safari (shared Soroi Collection earth palette, 2026 refresh)**
| Name | Hex | Usage |
|------|-----|-------|
| Parchment | `#FBF8F4` | Base background |
| Parchment Mid | `#f3eadf` | Cards, tinted sections, photo placeholders |
| Parchment Line | `#D4C9B8` | Dividers, rules, borders |
| Parchment Dark | `#ccc6b5` | Captions, muted labels |
| Ink | `#2C2C2C` | Body text |
| Soroi Taupe | `#766553` | Labels, captions |
| Bronze | `#C4A265` | Accent — thin rules, labels, bullet dots only. Never as fill |
| Tsavo Earth | `#3D2B1F` | Dark headings, strong accents |
| Mara Gold | `#8B6914` | Section category labels, `[TBC]`/flag text |
| Terracotta | `#BF8363` | Warm mid-tone accent |
| Olive Gold | `#C0AD5B` | Secondary warm accent |
| Deep Burgundy | `#790D0D` | Reserved — premium highlight, use sparingly |

**Known aesthetic notes:**
- Private Wing: Mahogany furniture, dark red/maroon and forest green furnishing themes described in-property. No confirmed digital hex for these furnishing tones yet — treat as physical-space description only, not a design system colour, until Yasin confirms. Most exclusive Mara property.
- Mara Bush Camp: Eco-conscious positioning, immersed in foliage. Earthy, natural palette expected.
- Luxury Migration Camp: Photography and migration season focus. Expect a more dramatic, high-contrast visual language.

**Aesthetic:** Luxury safari editorial, matching the shared Soroi Collection bush system used at Amboseli, Larsens Camp and Samburu Lodge. Earth tones throughout — never blue (blue is Diani-exclusive). No gradients, no box shadows.

**Confirmed:** 2026-09-03, in-chat with Yasin — adopted the shared earth palette after finding pre-rendered logo files already produced in it for all three properties (`assets/Soroi Logos /MBC-*.png`, `PW-*.png`, `LMC-*.png`), matching the same hex system as Amboseli, Larsens Camp and Samburu Lodge. Supersedes the prior "TBC" placeholder. Parchment / Parchment Mid / Parchment Dark / Terracotta updated again 2026-09-04 per the official Soroi Brand Guidelines 2026 PDF (Yasin confirmed to treat it as a colour palette update); other accents unaddressed by that doc are carried over unchanged. Property-specific furnishing-tone accents (Private Wing's maroon/forest green) remain unconfirmed as design-system hex values.

---

### Soroi Lions Bluff Lodge, Soroi Leopards Lair, Soroi Cheetah Tented Camp

**Fonts**
- Headlines / Titles: Cinzel (serif), weights 400 and 600
- Body / Supporting: Poppins (sans-serif), weights 300 and 400

**Colour Palette — Bush / Safari (shared Soroi Collection earth palette, 2026 refresh)**
| Name | Hex | Usage |
|------|-----|-------|
| Parchment | `#FBF8F4` | Base background |
| Parchment Mid | `#f3eadf` | Cards, tinted sections, photo placeholders |
| Parchment Line | `#D4C9B8` | Dividers, rules, borders |
| Parchment Dark | `#ccc6b5` | Captions, muted labels |
| Ink | `#2C2C2C` | Body text |
| Soroi Taupe | `#766553` | Labels, captions |
| Bronze | `#C4A265` | Accent — thin rules, labels, bullet dots only. Never as fill |
| Tsavo Earth | `#3D2B1F` | Dark headings, strong accents |
| Mara Gold | `#8B6914` | Section category labels, `[TBC]`/flag text |
| Terracotta | `#BF8363` | Warm mid-tone accent |
| Olive Gold | `#C0AD5B` | Secondary warm accent |
| Deep Burgundy | `#790D0D` | Reserved — premium highlight, use sparingly |

**Known notes:**
- Lions Bluff: Spa and wellness. Elevated luxury in Lumo Conservancy. Panoramic Kenyan views.
- Leopards Lair: Rustic, intimate, character-led. Cozy cottages, not tents.
- Cheetah Tented Camp: Budget-friendlier. Yoga retreats. Panoramic sunset views from shared mess.

**Aesthetic:** Luxury safari editorial, matching the shared Soroi Collection bush system used at Amboseli, Larsens Camp and Samburu Lodge. Earth tones throughout — never blue (blue is Diani-exclusive). No gradients, no box shadows.

**Confirmed:** 2026-09-03, in-chat with Yasin — adopted the shared earth palette after finding pre-rendered logo files already produced in it for all three properties (`assets/Soroi Logos /Lions-Bluff-*.png`, `Leopards-*.png`, `CTC-*.png`), matching the same hex system as Amboseli, Larsens Camp and Samburu Lodge. Supersedes the prior "TBC" placeholder. Parchment / Parchment Mid / Parchment Dark / Terracotta updated again 2026-09-04 per the official Soroi Brand Guidelines 2026 PDF (Yasin confirmed to treat it as a colour palette update); other accents unaddressed by that doc are carried over unchanged.

---

### Soroi Larsens Camp

**Fonts**
- Headlines / Titles: Cinzel (serif), weights 400 and 600
- Body / Supporting: Poppins (sans-serif), weights 300 and 400

**Colour Palette — Bush / Safari (shared Soroi Collection earth palette, 2026 refresh)**
| Name | Hex | Usage |
|------|-----|-------|
| Parchment | `#FBF8F4` | Base background |
| Parchment Mid | `#f3eadf` | Cards, tinted sections, photo placeholders |
| Parchment Line | `#D4C9B8` | Dividers, rules, borders |
| Parchment Dark | `#ccc6b5` | Captions, muted labels |
| Ink | `#2C2C2C` | Body text |
| Ink Mid | `#4A4035` | Secondary body |
| Soroi Taupe | `#766553` | Primary brand colour, logo, labels, captions |
| Bronze | `#C4A265` | Accent — thin rules, labels, bullet dots only. Never as fill |
| Tsavo Earth | `#3D2B1F` | Dark headings, strong accents |
| Terracotta | `#BF8363` | Warm mid-tone accent |
| Olive Gold | `#C0AD5B` | Secondary warm accent |
| Deep Burgundy | `#790D0D` | Reserved — premium highlight, use sparingly |

**Known notes:** Gold Eco-Rated. Named after explorer Eric Larsen. Boutique, refined. The caracal (wild cat) is the logo motif. The Ewaso Ng'iro River is the camp's landscape anchor.

**Aesthetic:** Boutique luxury safari editorial. Warm earth tones on parchment — intimate, refined, exploratory. The caracal logo sets the visual identity. Bronze used sparingly as accent only. No blue (blue is Diani-exclusive). No gradients, no box shadows. Restraint is the luxury signal.

**Confirmed:** 2026-06-29, via welcome card brief — palette derived from logo colour variants and shared Soroi earth system. Parchment / Parchment Mid / Parchment Dark / Terracotta updated again 2026-09-04 per the official Soroi Brand Guidelines 2026 PDF (Yasin confirmed to treat it as a colour palette update); other accents unaddressed by that doc are carried over unchanged.

---

### Soroi Samburu Lodge

**Fonts**
- Headlines / Titles: Cinzel (serif), weights 400 and 600
- Body / Supporting: Poppins (sans-serif), weights 300 and 400

**Colour Palette — Bush / Safari (shared Soroi Collection earth palette, 2026 refresh)**
| Name | Hex | Usage |
|------|-----|-------|
| Parchment | `#FBF8F4` | Base background |
| Parchment Mid | `#f3eadf` | Cards, tinted sections, photo placeholders |
| Parchment Line | `#D4C9B8` | Dividers, rules, borders |
| Parchment Dark | `#ccc6b5` | Captions, muted labels |
| Ink | `#2C2C2C` | Body text |
| Soroi Taupe | `#766553` | Labels, captions |
| Bronze | `#C4A265` | Accent — thin rules, labels, bullet dots only. Never as fill |
| Tsavo Earth | `#3D2B1F` | Dark headings, strong accents, primary brand ink for this property |
| Mara Gold | `#8B6914` | Section category labels, `[TBC]`/flag text |

**Known notes:** Large-format property (50 rooms). Corporate and group capability. Design language should feel more structured and versatile than Larsens. The oryx-head mark is the logo motif (pre-rendered logo variants already exist in `assets/Soroi Logos /SSL-*.png`, in this same shared earth-palette hex system). The Ewaso Nyiro River is the property's landscape anchor.

**Aesthetic:** Luxury safari editorial, matching the shared Soroi Collection bush system used at Amboseli. Earth tones throughout — never blue (blue is Diani-exclusive). No gradients, no box shadows.

**Confirmed:** 2026-08-28, in-chat with Yasin — adopted the shared earth palette after finding pre-rendered SSL logo files already produced in it (`assets/Soroi Logos /SSL-c08361.png`, `SSL-766553.png`, etc.), matching the same system as Amboseli and Larsens. Supersedes the prior ad-hoc rust/ivory palette sampled from one Samburu Lodge Canva fact sheet (design DAGOS-Ngc1s), which was a one-off, not a formally confirmed brand asset. Parchment / Parchment Mid / Parchment Dark updated again 2026-09-04 per the official Soroi Brand Guidelines 2026 PDF (Yasin confirmed to treat it as a colour palette update); other accents unaddressed by that doc are carried over unchanged. Note the pre-rendered SSL logo files above (`SSL-c08361.png`) still reflect the pre-refresh Terracotta value — not re-rendered as part of this update.

---

### Soroi Nairobi

**Brand specifics:** TBC — brand brief pending.

---

## General Design Do / Don't Rules

### Do
- Always use the property's defined font stack — no substitutions
- Maintain sufficient contrast between text and background (WCAG AA minimum)
- Use Bronze Gold (Diani) and equivalent accent colours sparingly — premium implies restraint
- Scale typography relative to canvas size — test at final export dimensions
- Name Canva fields following the `{property}_{section}_{field}_{index}` convention before handing off
- Export to correct dimensions per output type (see `data/rules/canva-rules.md`)
- Flag TBC brand values before starting any design that depends on them

### Don't
- Don't mix brand palettes across properties
- Don't use Canva AI generation for any brand design
- Don't invent hex values, fonts, or motifs for properties with TBC brand data
- Don't use decorative fonts not in the brand stack
- Don't use drop shadows or heavy gradients unless explicitly requested
- Don't over-style the HTML — the template is a locked layer, not the finished product

---

## PDF → Canva Pipeline Notes

1. HTML designs must be self-contained (all CSS inline or in a `<style>` block — no external CDN dependencies that may fail at PDF render time)
2. Use print-safe fonts — embed via `@font-face` or use system-safe fallbacks for PDF rendering
3. Puppeteer renders at the exact pixel dimensions specified — set these in the brief or default to A4 for print, 1080x1350 for Instagram
4. After PDF upload to Canva, the PDF becomes a locked background layer
5. Content fields are placed on top as editable text elements using the field naming convention
6. Never flatten the Canva file before Yasin's review
