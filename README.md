# Ukoha Obinna — Graphic Designer Portfolio

A personal branding site for **Ukoha Obinna**, a graphic designer and design lead based in Port
Harcourt, Nigeria. Obinna has been designing since 2017 and currently leads the design department at
IBrand Africa, working across brand identity, campaigns, motion and product design.

Built as a fast, dependency-free static site with a custom editorial design system, seven real
Dribbble projects and a two-page résumé.

![Portfolio preview](assets/og-image.png)

## Highlights

- **Real experience, front and centre** — current role at IBrand Africa, measurable launch results
  and a career timeline drawn from the résumé.
- **Custom art direction** — warm paper palette, oversized Space Grotesk type, Instrument Serif
  accents and a hand-built poster composition.
- **No build step, no dependencies** — plain HTML, CSS and JavaScript. Deploy anywhere.
- **Seven real projects** — NotJustEvent, Fly Birdie, REI Opt Outside, Pay with Tether, Truzact,
  Coders Triangle and SkiipeApp, each linking back to its original Dribbble shot. Every card opens
  an accessible native `<dialog>` with role, deliverables, tools, a gallery and project video where
  available.
- **Self-hosted fonts** — Inter, Space Grotesk and Instrument Serif (no third-party requests).
- **Résumé included** — responsive `cv.html` plus a two-page `assets/obinna-cv.pdf` export.
- **Designed for conversion** — services, process, availability, direct contact details and a
  contact form without fake client logos or invented testimonials.
- **Accessible and fast** — semantic landmarks, skip link, keyboard support, reduced-motion support
  and Lighthouse scores of 100 for Accessibility, Best Practices and SEO.
- **GitHub Pages ready** — deployment workflow included and live.

## Live site

<https://obisco4u.github.io/obinna-portfolio/>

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
│  ├─ work/                   # Project covers, galleries, videos and posters
│  ├─ hero-portrait.webp      # Portrait framed in the hero poster
│  ├─ favicon.svg
│  ├─ og-image.png            # 1200 × 630 social preview
│  └─ obinna-cv.pdf           # Two-page PDF résumé
├─ .github/workflows/deploy.yml
├─ .nojekyll
└─ robots.txt
```

## Contact details used

| Detail | Value |
| --- | --- |
| Name | Ukoha Obinna |
| Role | Graphic Designer & Design Lead |
| Location | Port Harcourt, Nigeria |
| Email | `obiscosys@gmail.com` |
| Phone | `+234 806 918 4309`, `+234 809 343 8207` |
| Current role | IBrand Africa (design lead since Feb 2026) |
| Portfolio | <https://obisco4u.github.io/obinna-portfolio/> |

The site links to email, phone, `cv.html` and the PDF résumé. No social profiles were supplied, so
placeholder Behance/Dribbble/Instagram/LinkedIn links were removed rather than pointing at empty
homepages. Add real profile URLs to `.socials` in `index.html` and `.footer__nav` when they exist.

## Keep these in sync

If you change any of the following, update both the website and the résumé:

1. **Résumé content** — `cv.html` is the source of truth. Update the timeline in `index.html`
   (`.timeline`) and the experience copy in the About section to match.
2. **Contact details** — search for `obiscosys@gmail.com`, `+2348069184309` and
   `+2348093438207` across `index.html`, `cv.html`, `js/main.js` and the structured data block.
3. **PDF résumé** — regenerate `assets/obinna-cv.pdf` after editing `cv.html` (see below).
4. **Social preview** — regenerate `assets/og-image.png` if the positioning or contact details
   change.

## Customise further

### Add a photo

Replace the `.portrait-card` block inside `.about__visual` with an image, keeping the card frame:

```html
<div class="portrait-card">
  <img src="assets/portrait.jpg" alt="Ukoha Obinna, graphic designer" width="800" height="1000" />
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

### Update the project work

The seven cards in `index.html` and the `projects` object in `js/main.js` mirror the live Dribbble
portfolio. Each project folder in `assets/work/` contains a `cover.webp`, numbered gallery images and,
where the shot includes one, `video.mp4` plus `video-poster.webp`.

1. Add the new images and video to `assets/work/<project>/`.
2. Update the matching card in `index.html` (cover, alt text, title, year, tag).
3. Update the `projects` object in `js/main.js` with the summary, role, deliverables, tools, media
   list and Dribbble URL.
4. Keep covers at a 4:3 crop where possible and videos short, silent and web-sized so the page stays
   fast. Media is loaded on demand inside the dialog.

### Regenerate the PDF résumé

`assets/obinna-cv.pdf` was exported from `cv.html` using the print stylesheet. After editing
`cv.html`, open it in a Chromium browser and choose **Print → Save as PDF** (A4, no headers/footers),
or run:

```bash
msedge --headless --no-pdf-header-footer \
  --print-to-pdf=assets/obinna-cv.pdf cv.html
```

On Windows, the full path is usually:

```powershell
& "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe" `
  --headless=new --disable-gpu --no-pdf-header-footer `
  --print-to-pdf="assets\obinna-cv.pdf" "cv.html"
```

The print layout is two A4 pages: page one covers profile, experience and education; page two covers
selected projects, tools, skills, courses, awards and volunteering. The **Print** button in
`cv.html` opens the browser print dialog.

### Regenerate the social image

The social preview is `assets/og-image.png` (1200 × 630). After editing the design, export a new
image at that size and keep the same filename, or update the `og:image` / `twitter:image` tags.

## Deploy to GitHub Pages

The site is already published from the `main` branch with GitHub Actions:

1. Push changes to `main`.
2. The workflow in `.github/workflows/deploy.yml` uploads the repository root and deploys it.
3. In **Settings → Pages**, the source is set to **GitHub Actions**.

No build step is required. If you use a custom domain, add a `CNAME` file containing the domain and
configure it under **Settings → Pages**.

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

- **Display:** Space Grotesk (300/500/700)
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
- All layout, illustrations and project media created by Ukoha Obinna. Project images and videos are
  sourced from his [Dribbble portfolio](https://dribbble.com/obisco4u) and each dialog links back to
  the original shot.

## License

The source code is available under the MIT License (see `LICENSE`). The written content, project
work and artwork are personal to Ukoha Obinna — replace or credit them appropriately if you reuse
the template.
