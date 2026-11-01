# Project: Gaurav Dhage Photography & Films (GDPF.IN)

## Executive Summary
Production luxury wedding photography website for **Gaurav Dhage Photography & Films** (based in Nagpur, India; primary domain: `GDPF.IN`).
Target keyword: **"wedding photographer in Nagpur"**.
Designed as an editorial, cinematic, high-performance web experience with Three.js 3D depth-of-field photo tunnel, shared-element photo-to-story transitions, 3D film-strip cylinder, client-editable content architecture (i18n in English, Hindi, and Marathi), live availability checker, package prefilling, raw vs edited before/after slider, and private client galleries.

---

## Content Rules & Editorial Honesty
- **No Invented Details**: Contact info, pricing, client names, reviews, ratings, and calendar availability MUST use clearly marked `TODO` placeholders in `config.js` and `/content/*.json`.
- **Zero Hardcoded Visible Copy**: All user-facing strings are driven dynamically through i18n JSON files (`/content/i18n/en.json`, `/content/i18n/hi.json`, `/content/i18n/mr.json`).
- **Client Configuration Files**:
  - `config.js`: Studio phone, WhatsApp number, email, address, Instagram feed URL, Google Calendar iCal URL, private gallery secret/endpoint.
  - `/content/contact.json`: Direct contact links and studio info.
  - `/content/packages.json`: Investment tiers, starting investment placeholders, and feature lists.
  - `/content/testimonials.json`: Real couple quotes with photo links and venue placeholders.
  - `/content/availability.json`: Real dates booked/available for live date checking.
  - `/content/clients.json`: Salted hashes, expiration dates, and collections for private client galleries.
  - `/content/before-after.json`: Raw vs edited photo pairs for interactive color grading showcase.

---

## Technical Stack & Architecture
- **Bundler**: Vite 6+ with Rolldown / Rollup code splitting.
- **Languages**: Semantic HTML5, Vanilla ESNext JavaScript, Modern CSS3 with custom properties and theme tokens.
- **3D & Visuals**: Three.js (Perspective camera, depth-of-field postprocessing blur, ambient fog, floating particle sweeps, 3D film-strip cylindrical ribbon gallery).
- **Motion & Smooth Scroll**: GSAP 3 (ScrollTrigger, Flip, Timeline transitions) + Lenis smooth scrolling.
- **Image Pipeline**: Build-time Node script using `sharp`:
  - 1600px Full WebP
  - 600px Thumbnail WebP
  - Ultra-light base64 blur placeholders (zero CLS)
  - Auto-discovery of `/photos/<story-name>/*` folders.
- **Multi-Language & Typography**:
  - Latin Headlines & Serif: *Cormorant Garamond*
  - Latin Body & UI: *Inter*
  - Devanagari (Hindi / Marathi): *Rozha One* & *Noto Sans Devanagari*
- **Theme**: Dark luxury mode default with seamless Light mode toggle (persisted in `localStorage`).
- **Sound**: Subtle synthesized camera shutter transient and optional ambient audio with persistent user toggle (default OFF, strictly respecting browser autoplay policies).
- **Private Galleries**: Secure password checking (SHA-256 / PBKDF2 with salt) with expiry verification, client favorites list, and zip download capability.

---

## Deployment Target
- Static production output in `dist/` deployable to Netlify, Vercel, cPanel, or GitHub Pages.
- Target Lighthouse Mobile: Performance 85+, Accessibility 95+, SEO 95+.
