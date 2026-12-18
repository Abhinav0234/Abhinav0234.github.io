# Abhinav Boora — personal portfolio

Personal website at [abhiboora.com](https://abhiboora.com), hosted on GitHub Pages.

The site uses static HTML, CSS, and vanilla JavaScript. There is no build step or package installation.

## Local preview

Run from the repository root:

```sh
python -m http.server 8080 --bind 127.0.0.1
```

Open http://127.0.0.1:8080. The website is a single page.

## Files

- `index.html` contains the cover, recognition, projects, profile, and contact information.
- `projects.html` redirects old project URLs to the corresponding showcase.
- `style.css` defines typography, responsive layouts, and animation.
- `script.js` handles navigation, the Virginia clock, project views, previews, achievement filters, and optional motion.
- `Abhinav-Boora-Resume.pdf` is linked from the cover, chapter navigation, and profile.
- `fonts/` contains Anton, Instrument Serif, and Geist Variable (Latin WOFF2) with their SIL Open Font Licenses.
- `img/` includes the CyberQuest photograph, gameplay screenshot, and the original [IndyHAX logo](https://indyhax.com/logo.PNG). The cover uses an inline SVG clipping path traced around the subject of the original 1600 × 1067 photograph.
- `img/badges/` contains the scholarship and Pearson certification badges as lossless WebP files.
- `favicon.svg` is the site monogram.
- `CNAME` specifies the custom domain on GitHub Pages.

## Interaction and accessibility

The cover and profile both open the full CyberQuest photograph. Badges and the gameplay screenshot open in the same image viewer. The project showcase displays one project at a time. List view displays every description inline. Every project and credential remains readable when JavaScript is unavailable. Escape closes an open mobile menu or preview.

Animations respect `prefers-reduced-motion`. The footer motion control saves the visitor's choice in local storage when available.

Unfolded's CSS door illustration is concept artwork. The Expedikiro image is a gameplay screenshot.

## Editing

Add each project as an article in `.reel` and link its ID from `.picker`. Keep existing IDs stable for direct links. Edit the lists in `.record` and retain the groups' `data-category="cert"` or `data-category="comp"` attributes for filtering. Update the résumé separately when details change.
