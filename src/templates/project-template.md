---
# REQUIRED FIELDS (validated by src/content.config.ts)
title: "Project Title"
summary: "One- or two-sentence technical overview shown on the homepage project card."
date: 2026-12-14
# Must be one of: "Embedded" | "Robotics" | "Software" | "Mechanical" | "CAD" | "Other"
category: "Embedded & PCB"
# Must be one of: "Deployed" | "In Progress" | "Archived"
status: "In Progress"
stack: ["KiCad", "ESP32", "C++"]

# OPTIONAL FIELDS (delete or leave commented out if not applicable)
# repoUrl: "https://github.com/simonmclaurin/repo-name"
featured: false
# Media (shown in a "Media" section at the end of the page). Files go in public/.
# image: ../../assets/photo.JPEG  # optimized; path relative to this file
# imageAlt: "What the photo shows"
# video: /media/clip.mp4
# cad:
#   - src: /cad/enclosure.stl
#     label: Enclosure (STL)
# documents:
#   - src: /docs/schematic.pdf
#     label: Schematic (PDF)
---

## Project Goal
The goal of the project

## Project Overview
Brief summary of the problem, why you built a custom solution instead of buying off-the-shelf, and the end result.

## Specifications
- HARDWARE: (info goes here)
- SOFTWARE: (info goes here)

## Potential Future Improvements
- Planned hardware revisions, sensor expansions, or software features.

<!--
Inline media can go anywhere in the text:
<cad-viewer src="/cad/enclosure.stl" height="480"></cad-viewer>
<pdf-embed src="/docs/schematic.pdf" label="Schematic" height="600"></pdf-embed>
![Caption](/media/photo.jpg)
-->