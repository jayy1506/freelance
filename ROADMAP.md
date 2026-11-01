# Execution Roadmap: GDPF.IN

This roadmap implements the **GSD Workflow**, orchestrated with **Ponytail Task Tracking**, and executed through the **Ralph Loop**.

---

## Phase Breakdown

```mermaid
graph TD
    P1[Phase 1: Foundation, i18n & Story Routing] --> P2[Phase 2: 3D Depth, Transitions & Sound]
    P2 --> P3[Phase 3: High-Conversion Features & Client Portal]
    P3 --> P4[Phase 4: Multi-Language, Themes & Final Ralph Loop]
```

---

## Phase 1: Foundation, i18n & Story Routing
- [ ] **Task 1.1 Content Architecture**: Create `/content/` directory with `contact.json`, `packages.json`, `testimonials.json`, `availability.json`, `clients.json`, `before-after.json`, and `/content/i18n/` with `en.json`, `hi.json`, `mr.json` containing honest TODO placeholders.
- [ ] **Task 1.2 Multi-Page Routing**: Set up Vite multi-page build for clean URLs: `/` (Home), `/stories/<slug>` (Story Page), and `/client` (Private Gallery).
- [ ] **Task 1.3 Shared GDP Loader & Page Transitions**: Build GSAP page loader with luxury GDP monogram and smooth page-to-page transitions.
- [ ] **Task 1.4 SEO & Devanagari Fonts**: Embed Devanagari Google Fonts (*Rozha One* & *Noto Sans Devanagari*), target keyword "wedding photographer in Nagpur", complete LocalBusiness schema, sitemap, robots, and OpenGraph.
- [ ] **Verification 1**: Run `npm run build`, check routes and manifest. Commit Phase 1.

---

## Phase 2: 3D and Motion
- [ ] **Task 2.1 Photo-to-Story Morph Transition**: Clicking any card flies that 3D mesh toward the camera and expands fullscreen into the story view; back button reverses.
- [ ] **Task 2.2 Depth-of-Field Blur & Light Sweep**: Implement shader-based depth-of-field soft focus on distant tunnel frames and scroll-driven warm light sweep.
- [ ] **Task 2.3 Film-Strip 3D Cylinder Gallery**: Build horizontal 3D rotating cylindrical photo ribbon on story pages with drag momentum, wheel, and keyboard arrow navigation.
- [ ] **Task 2.4 Hero Video Loop with Fallback**: Build hero video player with poster image, intersection observer pause/resume, and fallback to 3D photo tunnel if video is absent or connection is slow.
- [ ] **Task 2.5 Sound Engine**: Web Audio shutter click sound on clicks and ambient audio toggle with persistent state in `localStorage` (default OFF, strictly adhering to autoplay rules).
- [ ] **Verification 2**: Test 3D effects, film-strip cylinder, and sound toggle in browser. Commit Phase 2.

---

## Phase 3: Features that Win Clients
- [ ] **Task 3.1 Live Date Checker**: Build calendar picker checking `availability.json` (and optional Google Calendar iCal URL in `config.js`). Display Available or Booked with suggested alternatives, and prefill enquiry form.
- [ ] **Task 3.2 Package Prefill Integration**: Connect package cards from `packages.json` with "Request this package" prefilling event details and package tier in the enquiry form.
- [ ] **Task 3.3 Testimonials Slider**: Wire testimonials slider to `testimonials.json` with couple photo, venue tags, and quotes (using TODO placeholders).
- [ ] **Task 3.4 Instagram Feed Strip**: Build live feed module with URL in `config.js` and curated static fallback grid.
- [ ] **Task 3.5 Private Client Portal (`/client`)**: Build client login with gallery code, hashed password verification (SHA-256 + salt via Web Crypto API), signed photo view, favorites checklist, individual & zip download, and expiry date check.
- [ ] **Task 3.6 Before/After Color Grading Slider**: Interactive draggable divider comparing raw shot vs master grade from `before-after.json`.
- [ ] **Verification 3**: Test date checker, package prefilling, private gallery password rejection, and before/after slider. Commit Phase 3.

---

## Phase 4: Polish, Growth & Final Acceptance
- [ ] **Task 4.1 Theme Toggle**: Light/Dark mode switcher with smooth CSS variable transition, saved in `localStorage`.
- [ ] **Task 4.2 Language Switcher (EN / HI / MR)**: Toggle between English, Hindi, and Marathi with dynamic DOM string updates and saved preference.
- [ ] **Task 4.3 Google Reviews Badge**: Link and widget placeholder with zero fake ratings.
- [ ] **Task 4.4 WhatsApp Floating Button & Numbers**: Verify all communication hooks query `config.js` only.
- [ ] **Task 4.5 Accessibility & Mobile Optimization**: Reduce 3D frames on mobile, disable postprocessing, disable cursor ring, test `prefers-reduced-motion`.
- [ ] **Task 4.6 Ralph Loop Full Audit & README**: Test 360, 768, 1280, 1920 px viewports, run clean production build, document all setup steps in `README.md`, print DONE.
