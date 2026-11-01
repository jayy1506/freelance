# Roadmap & Execution Plan: GDPF.IN

This execution roadmap follows the **GSD Workflow** and **Ponytail Task Orchestration**, executed through the **Ralph Loop** (Plan -> Build -> Test/Verify in Browser -> Fix -> Commit -> Iterate).

---

## Phase Overview

```mermaid
graph TD
    P1[Phase 1: Project Setup & Asset Pipeline] --> P2[Phase 2: Core Architecture & Design System]
    P2 --> P3[Phase 3: Three.js 3D Photo Tunnel & Dynamic Interactions]
    P3 --> P4[Phase 4: Story View, Lightbox & Contact System]
    P4 --> P5[Phase 5: Content Engine, SEO & Client Config]
    P5 --> P6[Phase 6: Performance Optimization, Ralph Loop Verification & Polish]
```

---

## Phase 1: Project Setup & Asset Discovery Pipeline
- [ ] **Task 1.1**: Initialize Vite project with Vanilla JS, install core dependencies (`three`, `gsap`, `lenis`, `sharp` as dev tool).
- [ ] **Task 1.2**: Set up directory structure: `/reference/`, `/photos/`, `/scripts/`, `/src/`.
- [ ] **Task 1.3**: Build automated image processing script (`scripts/process-images.mjs`) with `sharp`:
  - Auto-discover wedding story folders in `/photos/<story-name>/`.
  - Generate 1600px full WebP, 600px thumbnail WebP, and LQIP blur base64 strings.
  - Output manifest `src/data/stories.json`.
- [ ] **Task 1.4**: Provide fallback sample stories (Shubham-Siddhi, Monsoon Pre-Wedding, Destination Udaipur) so pipeline works immediately.
- [ ] **Verification**: Run `npm run process-images` and verify output assets and `stories.json`. Commit Phase 1.

---

## Phase 2: Core Architecture & Design System
- [ ] **Task 2.1**: Establish CSS design system (`src/styles/theme.css`, `src/styles/base.css`, `src/styles/typography.css`):
  - Gold & Deep Obsidian palette (`#08080a`, `#141418`, `#d4af37`, `#f4e4b5`).
  - Google Fonts integration (*Cormorant Garamond* & *Inter*).
  - Modern responsive reset and fluid typography.
- [ ] **Task 2.2**: Implement Lenis smooth scrolling with GSAP ScrollTrigger sync.
- [ ] **Task 2.3**: Build Curtain Intro component with shutter sound/flash animation and dismiss state.
- [ ] **Task 2.4**: Build bespoke luxury cursor (gold dot + trailing magnetic ring, auto-disabled on touch).
- [ ] **Task 2.5**: Construct Hero Section (Editorial Title, dynamic tagline, CTA, audio/ambient toggle).
- [ ] **Verification**: Test intro reveal and smooth scroll across breakpoints. Commit Phase 2.

---

## Phase 3: Three.js 3D Photo Tunnel & Dynamic Interactions
- [ ] **Task 3.1**: Create Three.js canvas controller (`src/components/Tunnel3D.js`):
  - Perspective camera with responsive FOV.
  - Dynamic photo plane meshes mapped with real story textures from `stories.json`.
  - Scroll-driven camera trajectory along Z-axis.
- [ ] **Task 3.2**: Implement Depth-of-field effect, gold particle light sweep, and ambient fog.
- [ ] **Task 3.3**: Implement mouse raycasting & interactive hover flight (frames drift toward camera on hover/click).
- [ ] **Task 3.4**: Build 3D Tilt Gallery Cards for featured wedding stories (vanilla 3D transform with specular glare reflection).
- [ ] **Task 3.5**: Implement mobile adaptation (reduced geometry, disabled postprocessing, high FPS fallback).
- [ ] **Verification**: Benchmark 60fps performance on desktop and mobile viewports. Commit Phase 3.

---

## Phase 4: Story View, Cinematic Lightbox & Real Contact
- [ ] **Task 4.1**: Create full Story Gallery view / modal with 3D carousel and cinematic slider.
- [ ] **Task 4.2**: Implement keyboard navigation (arrows, esc), swipe gestures, and next/prev story switcher.
- [ ] **Task 4.3**: Implement full-screen Lightbox with zoom, photo metadata, and story context.
- [ ] **Task 4.4**: Build Centralized Config (`src/config.js`) for phone, email, WhatsApp, Instagram with clear `TODO` markers.
- [ ] **Task 4.5**: Build Enquiry Form with real-time validation and automatic WhatsApp URL prefill generator.
- [ ] **Task 4.6**: Add persistent luxury floating WhatsApp booking badge.
- [ ] **Verification**: Test form submission flow and WhatsApp URL formatting. Commit Phase 4.

---

## Phase 5: Content Engine, SEO & Client Config
- [ ] **Task 5.1**: Build `content.json` containing:
  - Testimonials (reviews, venue names, ratings).
  - Investment / Packages (Silver, Gold, Royal Platinum tiers with feature checklists).
  - FAQ section and "The Journey" 4-step process.
- [ ] **Task 5.2**: Render dynamic Testimonials slider and Packages grid driven by `content.json`.
- [ ] **Task 5.3**: Complete SEO integration:
  - Title, meta descriptions, OpenGraph tags, Twitter cards.
  - JSON-LD LocalBusiness schema for Nagpur wedding photographer.
  - Static `robots.txt` and `sitemap.xml`.
- [ ] **Task 5.4**: Add favicon assets (SVG gold monogram + Apple touch icon).
- [ ] **Verification**: Validate JSON-LD with structured data linter. Commit Phase 5.

---

## Phase 6: Performance Optimization, Ralph Loop Verification & Polish
- [ ] **Task 6.1**: Implement `prefers-reduced-motion` fallbacks across 3D and GSAP animations.
- [ ] **Task 6.2**: Test and refine layout across 360px, 768px, 1280px, and 1920px viewports with browser subagent.
- [ ] **Task 6.3**: Verify production build (`npm run build`) with zero warnings and zero errors.
- [ ] **Task 6.4**: Run Lighthouse audits (Mobile: Perf >= 85, A11y >= 95, SEO >= 95).
- [ ] **Task 6.5**: Create comprehensive `README.md` with instructions on adding new stories and 1-click deployment.
- [ ] **Task 6.6**: Final Ralph Loop verification and print DONE.
