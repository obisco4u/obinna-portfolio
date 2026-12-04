# Obinna — Graphic Designer Portfolio

A personal branding site for **Obinna**, a graphic designer working across brand identity,
packaging and campaigns since 2017. Built as a fast, dependency-free static site with a custom
editorial design system, six illustrated project covers and an exportable résumé.

![Portfolio preview](assets/og-image.png)

## Highlights

- **Custom art direction** — warm paper palette, oversized Space Grotesk type, Instrument Serif
  accents and a hand-built poster composition.
- **No build step, no dependencies** — plain HTML, CSS and JavaScript. Deploy anywhere.
- **Six project case studies** — each card opens an accessible native `<dialog>` with role,
  deliverables and tools.
- **Self-hosted fonts** — Inter, Space Grotesk and Instrument Serif (no third-party requests).
- **Résumé included** — responsive `cv.html` plus a one-page `assets/obinna-cv.pdf` export.
- **Designed for conversion** — clear services, process, availability, contact form and social proof
  without fake client logos.
- **Accessible and fast** — semantic landmarks, skip link, keyboard support, reduced-motion support
  and Lighthouse scores of 100 for Accessibility, Best Practices and SEO.
- **GitHub Pages ready** — deployment workflow included.

## Preview locally

Because everything is static, you can open `index.html` directly. For correct font loading and
same-origin behaviour, a tiny local server is better:

```bash
# From the project folder
python -m http.server 4173
# then open http://localhost:4173
```

Or use any static server, for example:

```bash
npx serve .
```

## Project structure

```text
obinna-portfolio/
├─ index.html                 # Main one-page portfolio
├─ cv.html                    # Web résumé (print-optimised)
├─ css/
│  ├─ styles.css              # Design system, layout, motion
│  └─ cv.css                  # Résumé + A4 print styles
├─ js/
│  └─ main.js                 # Menu, reveals, project dialogs, copy, form
├─ assets/
│  ├─ fonts/                  # Self-hosted WOFF2 files
│  ├─ work/                   # Six original SVG project covers
│  ├─ favicon.svg
│  ├─ og-image.png            # 1200 × 630 social preview
│  └─ obinna-cv.pdf           # One-page PDF résumé
├─ .github/workflows/deploy.yml
├─ .nojekyll
└─ robots.txt
```

## Before you publish — customise these

The site is ready to launch, but a few details are placeholders. Search and replace as needed:

| What | Where | Current value |
| --- | --- | --- |
| Email address | `index.html`, `cv.html`, `js/main.js`, structured data | `hello@obinna.design` |
| Social profiles | `index.html` header/footer/contact, `cv.html` | Behance, Dribbble, Instagram, LinkedIn homepages |
| Project details | `js/main.js` → `projects` object, plus card copy in `index.html` | Six concept projects |
| Résumé content | `cv.html` | Capability-based CV |
| SEO / social copy | `<head>` of `index.html` | Title, description, Open Graph |
| Portrait | `.portrait-card` in `index.html` | Typographic placeholder card |
| PDF résumé | `assets/obinna-cv.pdf` | Generated from `cv.html` |

### Add your photo

Replace the `.portrait-card` block inside `.about__visual` with an image, keeping the card frame:

```html
<div class="portrait-card">
  <img src="assets/portrait.jpg" alt="Obinna, graphic designer" width="800" height="1000" />
</div>
```

Then add this to `css/styles.css`:

```css
.portrait-card img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
```

### Replace the concept projects

The six covers in `assets/work/` and their case-study copy are original concept work created for
this template. Swap in real projects before actively promoting the site:

1. Add your images to `assets/work/`.
2. Update the matching card in `index.html` (image, alt text, title, year, tags).
3. Update the `projects` object in `js/main.js` with the real story, role, deliverables and tools.
4. Remove the “Concept presentation…” note in the dialog once the work is yours.

### Regenerate the PDF résumé

`assets/obinna-cv.pdf` was exported from `cv.html` using the print stylesheet. Update `cv.html`,
then in a Chromium browser choose **Print → Save as PDF** (A4, no headers/footers), or run:

```bash
msedge --headless --no-pdf-header-footer \
  --print-to-pdf=assets/obinna-cv.pdf cv.html
```

The download button on `cv.html` opens the browser print dialog.

### Regenerate the social image

The social preview is `assets/og-image.png` (1200 × 630). After editing the design, export a new
image at that size and keep the same filename, or update the `og:image` / `twitter:image` tags.

## Deploy to GitHub Pages

1. Create a repository and push this folder:

   ```bash
   git remote add origin https://github.com/<your-username>/obinna-portfolio.git
   git push -u origin main
   ```

2. In the repository, open **Settings → Pages** and set **Source** to **GitHub Actions**.
3. Every push to `main` will publish the site via `.github/workflows/deploy.yml`.

No build step is required. If you use a custom domain, add a `CNAME` file containing the domain
and configure it under **Settings → Pages**.

## Design system

| Token | Value | Use |
| --- | --- | --- |
| `--bone` | `#f2ece0` | Page background |
| `--paper` | `#faf6ec` | Cards, panels |
| `--ink` | `#16140f` | Primary text, dark sections |
| `--orange` | `#e7542a` | Accent, emphasis |
| `--blue` | `#2233cc` | Supporting artwork |
| `--butter` | `#f2c452` | Badges, highlights |
| `--sage` | `#c6cfb4` | Artwork |

- **Display:** Space Grotesk (500/700)
- **Text:** Inter (400–700)
- **Accent:** Instrument Serif (italic)
- Spacing, type sizes and layout use fluid `clamp()` values for smooth scaling.

## Accessibility notes

- Semantic landmarks, heading order and a skip link.
- Visible focus styles and keyboard-operable menu, cards and dialog.
- Native `<dialog>` with Escape/backdrop close and focus return.
- Reduced-motion media query disables parallax, reveals and marquees.
- Contrast checked with Lighthouse (Accessibility: 100).

## Credits

- Typefaces: [Inter](https://rsms.me/inter/), [Space Grotesk](https://fonts.google.com/specimen/Space+Grotesk)
  and [Instrument Serif](https://fonts.google.com/specimen/Instrument+Serif), all licensed under the
  SIL Open Font License.
- All layout, illustrations and SVG covers created for this project.

## License

The code is free to use and adapt for your own portfolio. The written content, project concepts and
artwork are personal to Obinna — replace or credit them appropriately if you reuse the template.
