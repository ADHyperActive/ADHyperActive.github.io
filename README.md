# Engineering Portfolio

Personal engineering portfolio for Simon J. McLaurin: electrical engineering,
embedded systems, PCB design and robotics.

Built with [Astro](https://astro.build) and Tailwind CSS. Static output,
deployed to GitHub Pages via `.github/workflows/deploy.yml`.

## Development

```sh
npm install
npm run dev      # http://localhost:4321
npm run build
npm run preview
```

## Project content

Each project is a Markdown file in `src/content/projects/`. Frontmatter is
validated by the schema in `src/content.config.ts`:

```yaml
title: "9-Station ESPHome Irrigation Controller"
summary: "One-line description shown on the project card."
date: 2026-12-11
category: "Embedded & PCB" # Embedded & PCB | Robotics & Control | Systems & Software | Mechanical & CAD
status: "Deployed" # Deployed | In Progress | Archived
stack: ["KiCad", "ESP32", "ESPHome"]
repoUrl: "https://github.com/..." # optional
featured: true # optional
```

## Media

Media attached through frontmatter appears in the **Media** section at the end
of the project page:

```yaml
# Optimized through Astro's image pipeline; path is relative to the Markdown file.
image: ../../assets/photo.JPEG
imageAlt: "Description for screen readers"
# Files served as-is from public/.
video: /media/clip.mp4
cad:
  - src: /cad/enclosure.stl
    label: Enclosure (STL)
documents:
  - src: /docs/schematic.pdf
    label: Schematic (PDF)
```

CAD files (`.stl`) render in an interactive 3D viewer (`<cad-viewer>`,
three.js is loaded lazily only when a model is present). PDFs render with an
inline preview plus a download link (`<pdf-embed>`).

### Inline media

The same elements can be dropped anywhere inside a project's Markdown text as
raw HTML:

```md
![Caption](/media/photo.jpg)

<video controls src="/media/clip.mp4"></video>

<cad-viewer src="/cad/enclosure.stl" height="480"></cad-viewer>

<pdf-embed src="/docs/schematic.pdf" label="Schematic" height="600"></pdf-embed>
```

Relative image paths (e.g. `../../assets/photo.JPEG`) also work inline and are
optimized automatically.

Suggested folders: `public/media/` for video and photos, `public/cad/` for STL
models, `public/docs/` for PDFs.
