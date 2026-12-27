# Gaurav Dhage Photography & Films — Web Experience

![Vite](https://img.shields.io/badge/Vite-3776AB) ![Three.js](https://img.shields.io/badge/Three.js-009688)

**Editorial photography portfolio and booking enquiries**

[Website](https://gdpf.in) · [Source](src/)

---

Production luxury wedding photography website for **Gaurav Dhage Photography & Films**, based in Nagpur, India (domain: [GDPF.IN](https://gdpf.in)).

---

## Key Features
- **Global 3D Photo Tunnel Everywhere**: Continuous Three.js perspective photo tunnel with real wedding photos and atmospheric gold particles floating behind every section.
- **Cinematic Lightbox & Story Viewer**: Modal viewer with full-screen images, keyboard controls (Arrow Left/Right, Esc), touch swipe gestures, and instant Next/Previous Story navigation.
- **3D Tilt Gallery Cards**: Interactive cards with realistic physics tilt and dynamic specular light sheen.
- **Curtain Intro & Shutter Flash**: Camera shutter flash burst and sound synthesis opening into an editorial dark and champagne gold aesthetic.
- **Bespoke Custom Cursor**: Smooth lag-free gold follower dot (automatically disabled on touch devices and reduced-motion modes).
- **Direct WhatsApp Booking Engine**: Enquiry form with prefilled WhatsApp message generator and sticky WhatsApp badge.
- **Automated Image Pipeline**: Auto-discovers story folders in `/photos/<story-name>/*`, optimizes to 1600px full WebP, 600px thumb WebP, and tiny base64 blur placeholders for zero Cumulative Layout Shift (CLS).
- **Self-Service Content Architecture**: `src/config.js` for contact numbers/social links and `src/data/content.json` for investment packages, pricing, and testimonials.
- **SEO & Nagpur LocalBusiness**: JSON-LD structured data, metadata, OpenGraph cards, `robots.txt`, and `sitemap.xml`.

---

## How to Add a New Wedding Story

Adding a new wedding story is completely automated:

1. **Create a folder** inside `/photos/` named after the couple or concept:
   ```
   photos/
     rohit-ananya/
       01-varmala-moment.jpg
       02-sindoor-ritual.jpg
       03-candid-portrait.jpg
       ...
   ```
   *Tip: Name files with numerical prefixes (`01-`, `02-`, ...) to control their order. The first photo (`01-...`) automatically becomes the cover image.*

2. **Rebuild the website**:
   ```bash
   npm run build
   ```
   The pipeline will:
   - Auto-discover `photos/rohit-ananya/`.
   - Format the story title (`Rohit & Ananya`).
   - Generate full 1600px WebP, 600px thumbnail WebP, and base64 blur placeholders.
   - Inject the new story into `src/data/stories.json`.
   - Add the new story into the global 3D photo tunnel, the story gallery grid, and the lightbox switcher.

---

## Client Content Updates (No Code Required)

### 1. Studio Phone, WhatsApp & Social Links
Edit [`src/config.js`](file:///c:/Users/jthak/OneDrive/Attachments/Desktop/freelancer/GSD/src/config.js):
```javascript
export const STUDIO_CONFIG = {
  phone: '+91 98765 43210',          // TODO: Replace with real client phone
  whatsappNumber: '919876543210',    // International format without '+'
  email: 'hello@gdpf.in',            // Official booking email
  social: {
    instagram: 'https://instagram.com/gauravdhagephotography',
    youtube: 'https://youtube.com/@gauravdhagefilms'
  }
};
```

### 2. Pricing, Packages, Testimonials & FAQs
Edit [`src/data/content.json`](file:///c:/Users/jthak/OneDrive/Attachments/Desktop/freelancer/GSD/src/data/content.json) to modify package prices, inclusions, couple reviews, and FAQs.

---

## Deployment Instructions

### 1. Build Production Bundle
```bash
npm run build
```
This produces a static, standalone production distribution in the `/dist` directory.

### 2. Deploy to Netlify
1. Connect this Git repository to Netlify or drag-and-drop the `/dist` folder.
2. Build command: `npm run build`
3. Publish directory: `dist`

### 3. Deploy to Vercel
1. Run `npx vercel` or connect repository via the Vercel dashboard.
2. Framework Preset: **Vite**
3. Output Directory: `dist`

### 4. Deploy to cPanel / Shared Hosting
1. Run `npm run build`.
2. Upload all files from `/dist` directly into your server's `public_html/` root.

---

## Development & Testing
- **Local Dev Server**: `npm run dev`
- **Re-run Image Pipeline**: `npm run process-images`
- **Preview Production Build**: `npm run preview`

---

Maintained by [Jay Thakre](https://github.com/jayy1506).
