# Fluent Forms 7.0: Every screen redesigned

An interactive showcase of the new Fluent Forms 7.0 interface. Scroll through the page to watch each admin screen change from the old look to the new one.

**Live page:** https://ah-rasel5.github.io/fluentforms-7-0/

**Fluent Forms:** https://fluentforms.com/

## What's on the page

- A before and after view of every redesigned screen in Fluent Forms 7.0 (Free and Pro)
- A guided tour you can follow by scrolling
- A jump menu to go straight to any area
- Drag sliders to compare the old and new screens side by side

## How it's built

A static site with no framework and no build step. GitHub Pages serves the files as they are.

| File | Purpose |
|---|---|
| `index.html` | Page structure |
| `style.css` | Styling |
| `data.js` | The screens, their text and before/after images |
| `app.js` | Builds the sections and runs the animations |
| `img/` | Screenshots (`NN-old.webp` / `NN-new.webp`) |
| `assets/` | Logo and favicons |

Libraries, loaded from CDNs:

- [GSAP](https://gsap.com/) with ScrollTrigger and SplitText for the scroll animations
- [Lenis](https://lenis.darkroom.engineering/) for smooth scrolling
- Google Fonts: Inter Tight and Instrument Serif

## Run it locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000/

## Deploying

Push to `main`. GitHub Pages publishes the root of the branch, and the live page updates in about a minute.
