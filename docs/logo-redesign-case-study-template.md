# Logo & identity redesign case study template

An updated template for identity work on the Ukoha Obinna portfolio. It was built by
studying how leading studios present redesigns, then tuned to the constraints of this static
site, the existing Coders Triangle material and the source PDF
*Transforming Ideas into Iconic Marks* (2020).

Use this document for the next logo or rebrand project as well as for maintaining the
Coders Triangle page. Keep the voice plain and specific, and let the evidence carry the story.

---

## 1. What the best studio case studies do

| Studio / project | How the story is built | What to borrow |
| --- | --- | --- |
| **Pentagram — Mastercard (2016)** | A widely recognised mark is simplified, not replaced for novelty; the two circles are kept and the system is shown across cards, digital products, retail and environments. | Show what is retained and what is removed. Move quickly from the mark to the system in real contexts. |
| **Pentagram — Slack (2019)** | The problem with the existing mark is stated plainly; many explorations are shown before the final octothorpe is explained as two simple shapes; the palette and rolling applications follow. | Process is evidence of judgement. Show the rejected routes, then make the final logic feel inevitable. |
| **COLLINS — Dropbox (2017)** | A business shift (from file storage to a connected workspace) is connected to one creative idea (syncing teams); the identity, system and applications follow; results are reported separately and with numbers. | Put the strategic idea between the context and the identity. Do not blend measured impact with visual description. |
| **Ragged Edge — Solflare (2025)** | The story is chaptered: *Overview → Define → Create → Commit → The different reality*. Each chapter answers one question, and quantified outcomes appear only after the identity and rollout have been shown. | Use an explicit chapter arc. Outcomes belong at the end, and only when there is something real to report. |

**Suggested URLs**

- Pentagram, Slack: <https://pentagram.com/work/slack>
- Pentagram, Mastercard: <https://www.pentagram.com/work/mastercard>
- COLLINS, Dropbox: <https://wearecollins.com/case-studies/dropbox>
- Ragged Edge, Solflare: <https://raggededge.com/partnerships/solflare>

### Principles to carry into every identity case study

1. **Start with a change, not a logo.** State the gap between what the client is becoming and
   what the current identity says.
2. **Show the old identity before the new one.** Let the reader see why the redesign was needed.
3. **Turn research into constraints.** A quote is only useful when it changes a design decision.
4. **Show the work.** Sketches, discarded routes and side-by-side concepts prove that the final
   mark was chosen.
5. **Explain the system.** Cover geometry, colour and typography, not just the lockup.
6. **Prove it in use.** Applications should come after the system is clear.
7. **Keep outcomes honest.** Report only what happened and can be sourced. If a mockup has not
   been produced, mark a placeholder instead of generating fake evidence.
8. **Close with scope and credits.** Make it easy to see who did what and where to see more.

---

## 2. Page architecture

Keep chapter titles short and literal, and keep the body copy free of em dashes (`—` or
`&mdash;`): use commas, colons, brackets or a full stop instead. For Coders Triangle, also
keep personal names out of the narrative and jump labels; refer to interviewees by role
(for example, `CEO and Lead Developer`). The author's name still appears in site chrome,
the `author` meta tag and JSON-LD.

### Hero and metadata

- **Kicker:** sequence number, discipline and year, e.g. `Rebranding · 2020`.
- **Title:** `Coders Triangle Logo Redesign` on Coders Triangle (`<h1>`, `<title>`, Open Graph,
  Twitter and JSON-LD `name` all match). For a new project use `<Client> Logo Redesign` or the
  client name.
- **Deck:** one line that frames the work. For Coders Triangle the PDF title, *Transforming
  ideas into iconic marks*, supplies this.
- **Cover:** the strongest single image of the finished identity. Use a 16:9 hero for new
  projects; set `width` and `height` to the real file dimensions and load it eagerly.
- **Meta row:** scope, year, a short summary, and a definition list for client, role, interview
  (role only), context, tools and original post.
- **Rule:** keep facts in the meta row to things that are known from the source material or
  the existing site. Do not add unverified claims, team sizes or dates.

### Jump index and short version

- A `<nav class="ct-index">` lists the chapters in order. On Coders Triangle it has ten links
  (`#about`, `#previous-logo`, `#understanding`, `#ideation`, `#concepts`, `#logo`, `#colors`,
  `#typography`, `#result`, `#brand-application`). Keep each `href` matched to its section `id`
  and each `aria-labelledby` matched to its `<h2 id>`. Number eyebrows with a middle dot
  (e.g. `01 · Context`), not an em dash.
- The site's global `scroll-padding-top` clears the fixed header, so do not add a second
  `scroll-margin-top` to section targets.
- A short `case-note` gives the whole story in one sentence for skimmers.

### 01 About the Brand (`#about`)

- Exactly two sentences describing the brand: who it is, what it does, its values and where
  it is headed.
- No personal names and no process timeline.

### 02 Previous Logo (`#previous-logo`)

- A two-column block (`.ct-oldmark`): written diagnosis beside `legacy-lockup.webp`.
- Explain what is wrong with the old identity in concrete terms (density, tone, scalability,
  relevance). Do not insult the old work.
- No criterion cards: keep this section to the diagnosis and the old logo.

### 03 Understanding Coders Triangle (`#understanding`)

- Keep the `.ct-heard` three-column table: *question → what was heard → what it meant* (eight
  rows on Coders Triangle).
- Quotes must be verbatim from the interview or source document. Preserve the speaker's
  wording; if a typo or grammar slip needs handling, use an ellipsis or square brackets
  rather than silently editing. Mark removed words with `[…]`.
- Paraphrase in the third column. That is where your thinking belongs.
- Refer to the interviewee by role only, never by personal name.

### 04 Ideation and Exploration (`#ideation`)

- Chapter head, the sketching prose, up to three checkmarks (`.ct-checks--row`) and the sketch
  sheet full width (`.ct-sketch`) below.
- **The sketch image must be upright.** PDF image extraction returns raw pixels without the
  page rotation matrix; rotate the raster to match how it appears on the PDF page and set
  `width`/`height` to the rotated dimensions. On Coders Triangle page 6 that means a 90° CCW
  rotation (`Image.Transpose.ROTATE_90`), giving a landscape sheet (`2050×1444`).
- Keep the copy free of em dashes. Say what you were testing and what survived, and name the
  forms visible in the sheet.

### 05 New Logo Concepts (`#concepts`)

- Present concepts on a dark, gallery-like board (`.ct-board`) so both are judged under the
  same conditions.
- Give each concept a tag (`Evolve the crest`, `Chosen direction`), matching image framing, a
  short description of how it works and a bolded "Why it worked / Why it won" note.
- Close with a short pull quote if the source contains a memorable line. Do not write a quote
  your client never said.

### 06 The New Logo (`#logo`)

- Use a plain heading such as **The New Logo**.
- First show the **full logo lockup with the wordmark** (`full-lockup.webp`, 2000×800 on brand
  navy, `.ct-lockup`).
- Immediately below it, show a visual **Before and after** (`.ct-compare`): two equal-size
  `.case-media` cards labelled `Before` and `After` (`legacy-lockup.webp` and
  `logo-lockup-card.webp`, both 1168×856). Because both files share pixel dimensions and the
  page never crops them, the pair lines up cleanly and opens in the lightbox.

### 07 Colors (`#colors`)

- Its own section with the heading `Colors`.
- Short colour rationale, four swatches with hex values and roles (`.ct-swatches`, 2×2 grid)
  beside the primary mark (`mark.webp`) in `.ct-colorgrid`.
- Sample values from the final artwork, not from a low-quality thumbnail.

### 08 Typography (`#typography`)

- Its own section with the heading `Typography`.
- Wordmark specimen (`wordmark.webp`) beside a brief explanation of the weight contrast with
  small pills (`.ct-pills`) in `.ct-type`. Avoid setting the wordmark live in a webfont unless
  licensing allows; use the supplied artwork.
- Use the site's paper/ink tokens for page chrome and the fixed brand navy for artwork panels
  so the brand's colours hold in both light and dark themes.

### 09 The Result (`#result`)

- Open with exactly **two sentences** on how the new logo better positions the brand. Ground
  both in the client's stated audience and goals from the source material.
- Then show the **motion example** and the **banner example**, both full grid width
  (`.ct-rollout__item--wide` inside `.ct-rollout`). The motion `<video>` uses `autoplay`,
  `controls`, `muted`, `loop`, `playsinline`, `preload="auto"`, a poster and an `aria-label`.
- No separate social-post card and no Reflection section after this. Report metrics only when
  sourced; Coders Triangle has none, so none appear.

### 10 Brand Application (`#brand-application`)

- The **final story section** inside `.case-flow`, holding mockups of the identity in use.
- On Coders Triangle it now shows **six supplied mockups** (all 16:9, `1344×756`) in a 2-up
  `.ct-rollout` grid using `.case-media.ct-rollout__item.ct-rollout__item--half` on each
  figure. Each spans 6 of 12 columns on desktop and goes full width at 700 px and below, with
  no cropping and full lightbox support.
- Never generate or fake mockups to fill a gap. If future renders have not been supplied yet,
  you may temporarily use clearly marked dashed placeholder slots (`.ct-slot`) as shown
  below, and replace them with real `.case-media` figures once the renders arrive.
- There is no separate credits section after Brand Application: client, role, interview,
  context, tools and Dribbble link already live in the hero meta row. Only the shared
  `.case-cta` panel and `.case-more` row follow, as on every case study.

Placeholder markup for future unproduced renders (stationery slot shown; not currently used
on Coders Triangle now that six real mockups are in place):

```html
<!-- Mockup slot: stationery. Replace this block with a standard case-media figure using stationery.webp (3:2 landscape), then delete this note. -->
<figure class="ct-slot ct-slot--card reveal" style="--delay: 0.06s">
  <div class="ct-slot__frame">
    <span class="ct-slot__tag">Mockup slot</span>
    <span class="ct-slot__plus" aria-hidden="true">
      <svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14" /></svg>
    </span>
    <div class="ct-slot__text">
      <p class="ct-slot__title">Business card</p>
      <p class="ct-slot__note">Replace with a 3:2 landscape render</p>
    </div>
  </div>
  <figcaption>Stationery</figcaption>
</figure>
```

When a real render exists, swap the slot for a standard `.case-media` figure. Use
`ct-rollout__item--third` to keep the 4-of-12 column span of a slot row, `--half` for a
6-of-12 item or `--wide` for full width; `--third` becomes 6-of-12 at 700 px and full width at
560 px and below, while `--half` is full width at 700 px and below.

```html
<figure class="case-media ct-rollout__item ct-rollout__item--third reveal">
  <img
    src="../assets/work/coders-triangle/stationery.webp"
    alt="Describe what is visible in the image"
    width="1800"
    height="1200"
    loading="lazy"
    decoding="async"
  />
  <figcaption>Stationery · business card and letterhead</figcaption>
</figure>
```

The existing `js/main.js` lightbox automatically attaches to images matching
`.case-hero__media img, .case-flow .case-media img`, so a replaced slot becomes zoomable
without extra JavaScript.

### CTA and More projects

- Keep the existing CTA panel (including the Dribbble link) and two-card "More projects" row
  unchanged.
- More-projects thumbnails must use the same intrinsic-ratio rule as case-study images. Do
  not crop covers with `object-fit: cover` inside case-study pages.

---

## 3. Content and fact rules

- **PDF/source is authoritative.** For Coders Triangle this means the 2020 PDF, not earlier
  homepage dates. The old `2023` label and any unsupported claim were removed.
- **Two kinds of quote.** Keep client quotes verbatim. The portfolio author's own retrospective
  line, "I was 'betting' on Concept 2", is reported speech with only the word *betting* quoted;
  this avoids inventing a polished quote from the PDF's rougher original sentence.
- **Grounded paraphrases.** Sentences can reframe and interpret the evidence, but every
  proper noun, number, service, audience and outcome must be traceable to a source line.
- **No invented proof.** Do not add performance percentages, launch results, client logos,
  testimonials, awards or "featured in" badges unless they are supplied.
- **Spelling.** Use the site's British spelling in new prose (*colour*, *centre*, *recognised*)
  while leaving quoted material in its original spelling. Keep exact requested headings such
  as `Colors` as specified.
- **No em dashes on the page.** Use commas, colons, middle dots or sentence breaks in titles,
  eyebrows, body copy, captions, alt text and meta descriptions. Check both `—` and `&mdash;`.
- **Character integrity.** Write UTF-8. Use the editor or Node for HTML changes; do not pipe
  text through PowerShell `>` or `Get-Content`. Verify zero `U+FFFD` characters before deploy.

---

## 4. Image and accessibility checklist

- Keep each image's intrinsic aspect ratio. Set `width` and `height` to the real pixel
  dimensions; never apply a crop in CSS inside case-study chapters.
- Hero image: `loading="eager" fetchpriority="high" decoding="async"`.
- All other images: `loading="lazy" decoding="async"`.
- Every image needs alt text that describes the visible content, not "image of".
- A figure that should open in the lightbox must be a `.case-media` inside `.case-flow` with
  an `<img>` child (not a background image). Give the caption in a `<figcaption>`.
- Video needs `controls`, `muted`, `loop`, `playsinline`, a poster and an accessible label;
  add `autoplay` and `preload="auto"` for the full-width motion example.
- The lightbox opens each matching `<img>` at its own index, so an asset that appears twice
  (for example `legacy-lockup.webp` in Previous Logo and again in Before) works fine. Give
  each figure its own clear `<figcaption>`.
- Do not remove focus styles. Anchor targets rely on the global `scroll-padding-top: calc(var(--header-h) + 12px)`; avoid stacking a second `scroll-margin-top` on top of it.
- Check light and dark themes, 320 px to 1440 px widths, reduced motion, keyboard focus and
  horizontal overflow after every change.
- Update the CSS cache-buster (`case-study.css?v=…`) on the page when styles change, and
  bump the shared version across all pages if a shared rule changes.

Recommended export names:

| Pattern | Use | Notes |
| --- | --- | --- |
| `cover.webp` | Hero and social share | 1600 × 900 (16:9) for new projects |
| `legacy-lockup.webp` | Previous Logo and Before card | 1168 × 856; preserve old wordmark and colours |
| `full-lockup.webp` | Full logo with wordmark | 2000 × 800 on brand navy |
| `logo-lockup-card.webp` | After card in Before/After | 1168 × 856 on brand navy; matches `legacy-lockup.webp` size |
| `sketches.webp` | Ideation and Exploration | Upright orientation, uncropped; `2050 × 1444` on Coders Triangle |
| `concept-1.webp`, `concept-2.webp` | New Logo Concepts | Same background, similar framing |
| `mark.webp` | Colors section | Tight crop with even breathing room |
| `wordmark.webp` | Typography specimen | Wide crop, full wordmark in frame |
| `3.webp`, `video.mp4`, `video-poster.webp` | The Result | Keep originals; caption by format |
| `mockup-merchandise.webp`, `mockup-application.webp`, `mockup-apparel.webp` | Brand Application row 1–2 | 1344 × 756 (16:9), 2-up grid with `--half` |
| `mockup-tote-bag.webp`, `mockup-devices.webp`, `mockup-reception.webp` | Brand Application row 2–3 | 1344 × 756 (16:9), 2-up grid with `--half` |
| `stationery.webp`, `app-icon.webp`, `web-hero.webp` | Future renders | Suffix tracks ratio: 3:2, 1:1, 16:10 |

---

## 5. Coders Triangle implementation map

Source: `C:\Users\Enterprise\Documents\Transforming Ideas into Iconic Marks.pdf`, 9 pages,
authored by Ukoha Obinna for Genesys Learnable Product Design Week 6, August 2020.

| Chapter | Content and facts used | Source | Asset |
| --- | --- | --- | --- |
| Hero | `Coders Triangle Logo Redesign` title, deck, author meta, programme and year, cover, scope and meta facts (no personal names, no em dashes) | PDF p1 + prior site metadata | `cover.webp` 1600×900 (Concept 2 lockup centred on navy from p7) |
| 01 About the Brand | Two sentences: five developers in Abakaliki; web, app and system automation; simplicity, problem solving, creativity; virtual learning environment ambition | PDF p1–3 | — |
| 02 Previous Logo | Short diagnosis beside the legacy crest; no criterion cards | PDF p2, p4–5 | `legacy-lockup.webp` 1168×856 (rendered from p2) |
| 03 Understanding Coders Triangle | Eight verbatim Q&As from the CEO and Lead Developer interview (role only, no names); structure of `.ct-heard` unchanged | PDF p3–5 | — |
| 04 Ideation and Exploration | Original sketching paragraphs with em dashes removed, three checkmarks and upright landscape sketch sheet | PDF p6 | `sketches.webp` 2050×1444 (embedded p6 raster rotated 90° CCW to match PDF matrix) |
| 05 New Logo Concepts | Concept 1 evolves the old shapes; Concept 2 is a completely new idea; author betting on Concept 2 | PDF p7 | `concept-1.webp` 1758×492; `concept-2.webp` 1752×600 |
| 06 The New Logo | Full lockup with wordmark first, then Before and After cards | PDF p2, p7 | `full-lockup.webp` 2000×800; `legacy-lockup.webp` 1168×856; `logo-lockup-card.webp` 1168×856 |
| 07 Colors | Orange and blue gradient rationale, four swatches and primary mark | PDF p7, sampled colours | `mark.webp` 740×760 |
| 08 Typography | Raleway wordmark specimen, lighter weight for "Coders", SemiBold for "Triangle" | PDF p8 | `wordmark.webp` 2450×650 |
| 09 The Result | Two sentences on brand positioning, then motion loop and digital banner, both full width and autoplaying video | Interview audience answer (PDF p4) + prior site assets | `video.mp4` + `video-poster.webp` 5s motion (`autoplay`, 1080×1080); `3.webp` 1200×457 banner |
| 10 Brand Application | Final story section: six supplied brand mockups in a 2-up 16:9 grid | Supplied by user | `mockup-merchandise.webp`, `mockup-application.webp`, `mockup-apparel.webp`, `mockup-tote-bag.webp`, `mockup-devices.webp`, `mockup-reception.webp` (all 1344×756) |

**Design system values used for the page**

| Token | Value | Role |
| --- | --- | --- |
| `--ct-navy` | `#0e2546` | Fixed artwork backdrop; sampled from PDF pages 7–8 |
| `--ct-orange` | `#f09b30` | Sampled warm-plane midpoint |
| `--ct-orange-bright` | `#f9a61c` | Vector accent / tag highlight |
| `--ct-blue-deep` | `#204888` | Sampled deep-blue shade |
| `--ct-blue-bright` | `#1078b0` | Sampled bright-blue light |

**Maintenance**

1. Add further mockups to `#brand-application` as standard `.case-media` figures inside
   `.ct-rollout` (`ct-rollout__item--half` for the 2-up 16:9 grid, or `--wide` for full width).
   If a render is not yet supplied, use a marked `.ct-slot` placeholder rather than a fake
   image, and remove the placeholder once the real render replaces it.
2. Delete unused legacy assets only after no page references them. `1.webp` (old logo
   screenshot) and `2.webp` (social post) are currently unreferenced by the case study; `1.webp`
   is superseded by `legacy-lockup.webp` and `2.webp` was intentionally removed from the page.
3. Keep `work/coders-triangle.html` hand-edited or add a dedicated generator template. Do not
   overwrite it with the unformatted generator output in `work/` unless that generator is
   extended to reproduce this markup intentionally.
4. Re-run the portfolio checks after any change: no broken images, lightbox opens on every
   `.case-media img`, zero horizontal overflow from 320 px to 1440 px, both themes, valid
   JSON-LD, clean UTF-8.
