# Three.js Activities — Activity 4.2 & Activity 4.3

This repository contains two Three.js learning activities used for ITE-18 coursework:

- Activity 4.2 — Realistic Rendering (folder: `Activity 4.2-realistic-render`)
- Activity 4.3 — Code Structuring for Bigger Projects (folder: `Activity 4.3-code-structuring-for-bigger-projects`)

This top-level README provides a unified reference: objectives, prerequisites, how to run each activity, project layout, and quick troubleshooting tips.

## Goals & Objectives

Activity 4.2 — Realistic Rendering

- Learn to set up a scene with realistic materials and environment maps.
- Load and display a glTF model (FlightHelmet) with high-quality lighting and PBR textures.
- Understand environment maps, tone mapping, and renderer configuration for realistic output.

Activity 4.3 — Code Structuring for Bigger Projects

- Demonstrate how to structure a larger Three.js app into modular components (Experience, World, Utils).
- Learn to separate responsibilities: rendering, resource loading, time/sizes utilities, and world objects.
- Provide a reproducible dev environment using Vite and sensible project conventions.

## Prerequisites

- Node.js v16 or later (LTS recommended)
- npm (bundled with Node.js)
- A modern browser (Chrome, Edge, Firefox)

## Quick start — run each activity

Each activity is a separate folder with its own `package.json` and can be run independently.

PowerShell (Windows):

```powershell
# From the repository root, choose an activity folder and run these commands
cd "Activity 4.2-realistic-render"
npm install
npm run dev

# OR
cd "Activity 4.3-code-structuring-for-bigger-projects"
npm install
npm run dev
```

- Vite will print the local dev URL (usually `http://localhost:5173`). Open that URL in your browser.
- `npm run build` is available in each activity to create a production bundle.

## Folder overview

- Activity 4.2-realistic-render/

  - `src/` — HTML, JS (`script.js`), and CSS for the realistic render exercise
  - `static/` — models, textures, and draco decoders
  - `package.json` — has `dev` and `build` scripts

- Activity 4.3-code-structuring-for-bigger-projects/
  - `src/` — modular Experience implementation (Experience/, Utils/, World/)
  - `static/` — models and textures used by the project
  - `package.json` — Vite setup and dependencies (three, lil-gui)

## How the apps are organized (high level)

- Entry point: `src/script.js` — finds the canvas and instantiates the main `Experience` class.
- `Experience` — orchestrates renderer, scene, camera, sizes, time, and world.
- `World` & subcomponents — build the scene using loaded resources and utility classes.
- `Resources` — centralized loader for textures/models so multiple modules can wait for assets.

## Developer tips

- Keep large assets in `static/` and reference them by path (e.g., `/static/models/...`). Vite serves files from root during dev.
- If you encounter a blank screen, open DevTools and check the console for file 404s or JS errors.
- For quick debugging, open the browser console and look for a global `experience` object — Activity 4.3 exposes it for convenience.
- If Vite doesn't hot-reload after changes, stop and restart the dev server.


