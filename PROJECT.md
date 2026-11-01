# Project: Gaurav Dhage Photography & Films (GDPF.IN)

## Overview
Production luxury wedding photography website for **Gaurav Dhage Photography & Films** (based in Nagpur, India; domain: `GDPF.IN`).
The site delivers an editorial, high-fashion, cinematic experience designed to convert high-budget wedding clients through immersive visuals, silky-smooth motion, and instant WhatsApp booking frictionlessness.

---

## Brand Identity & Aesthetic
- **Niche**: High-end Wedding Photography, Monsoon Pre-weddings, Destination Weddings, Cinematic Films.
- **Location**: Nagpur, Maharashtra, India (serving destination weddings across India & worldwide).
- **Visual Direction**: Editorial Dark & Warm Champagne Gold palette (`#0a0a0c`, `#141418`, `#d4af37`, `#f3e5ab`, `#f9f9fb`).
- **Typography**: 
  - Headlines & Accents: *Cormorant Garamond* (classy, high-fashion editorial serif).
  - Body, Metadata & UI: *Inter* (ultra-clean, legible grotesque sans-serif).
- **Signature Interactions**:
  - Curtain intro reveal with shutter sound/flash effect.
  - Interactive Three.js 3D Photo Tunnel reacting to scroll and cursor movement.
  - Interactive 3D tilt gallery cards with depth-of-field and light sweep.
  - Immersive full-screen lightbox and multi-story cinematic viewers with keyboard/swipe controls.
  - Micro-interactions: bespoke custom cursor, magnetic buttons, gold shimmer accents.

---

## Technical Stack & Architecture
- **Bundler & Tooling**: Vite 6+ (optimized static build output).
- **Core Languages**: HTML5 (semantic, accessible), Modern Vanilla JavaScript (ESNext modules), CSS3 (custom properties, responsive grid, glassmorphism).
- **Graphics & 3D**: Three.js (WebGL 3D tunnel, perspective photo plane projection, depth-of-field shaders, particle light sweeps).
- **Motion & Physics**: GSAP 3 (ScrollTrigger, Flip, Timeline animations) + Lenis smooth scrolling.
- **Image Pipeline**: Automated build-time processing via `sharp`:
  - 1600px Full WebP (optimized quality, responsive srcset).
  - 600px Thumbnail WebP (card covers & preview grids).
  - Ultra-light base64/blur placeholders for instant zero-CLS loading.
  - Dynamic filesystem story auto-discovery (no hardcoding of image filenames).
- **Configuration & Content Management**:
  - `config.js`: Studio contact details (WhatsApp, phone, email, Instagram, booking calendar link).
  - `content.json`: Testimonials, packages, pricing tiers, FAQs, client editable without code modifications.
- **SEO & Structured Data**:
  - Rich JSON-LD LocalBusiness schema for Nagpur wedding photographer.
  - Complete OpenGraph and Twitter card metadata.
  - Automated `sitemap.xml` and `robots.txt`.

---

## Deployment Targets
- Fully static output (`dist/`) deployable directly to:
  - Netlify
  - Vercel
  - Standard cPanel / Apache / Nginx web hosting.
