# Ayush Vishwakarma — Developer Portfolio

Interactive single-page portfolio built with zero-build Vanilla HTML, CSS, and JavaScript.

## Features

- **Cosmic Canvas Background (`js/canvas.js`)**: Starfield and interactive cyan/violet plexus constellation responding to cursor movement.
- **6-Section Full-Viewport Deck (`js/main.js`)**: Hash-routed (`#/hero`, `#/about`, `#/projects`, `#/experience`, `#/skills`, `#/contact`) with smart wheel/touch scroll-to-travel, keyboard arrows, top progress bar, bottom dot HUD, and responsive mobile drawer.
- **Interactive Project Cards & Modal (`js/data.js`)**: Featured and grid showcase cards with direct **Live Demo** and **GitHub** links plus an accessible detail modal.
- **3D Orbiting Skill Sphere (`js/sphere.js`)**: Draggable Fibonacci-lattice tag cloud featuring your frontend, backend, languages, and AI tools.

## Local Preview

Open a terminal in this folder and serve the static files:

```powershell
python -m http.server 4173
```

Then visit `http://localhost:4173`.

## Customization

All projects, sections, and 3D sphere skills can be updated in `js/data.js` and `index.html`.
