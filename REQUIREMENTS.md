# Requirements Specification: GDPF.IN

## Target Audience & SEO
- **Target Keyword**: "wedding photographer in Nagpur"
- **Geographic Focus**: Nagpur, Maharashtra, India, and destination weddings across India and worldwide.

---

## Content Rules
1. **Never invent contact details, prices, reviews, ratings, testimonials or availability.**
2. All contact numbers, emails, and Instagram URLs reside strictly in `src/config.js` with prominent `TODO: Replace with client production value` markers.
3. Pricing, testimonials, availability dates, and private client records reside in modular JSON files under `/content/`.
4. All visible user-facing text is localized via `/content/i18n/en.json`, `/content/i18n/hi.json`, and `/content/i18n/mr.json`.

---

## Phase Requirements

### PHASE 1: Foundation
- **FR1.1 Image Pipeline**: WebP full (1600px), thumbnail (600px), and base64 blur placeholder for every photo in `/photos/<story-name>/*`. Never ship originals.
- **FR1.2 Story Pages**: Clean URLs (`/stories/<slug>`) with dedicated story templates.
- **FR1.3 Page Transitions**: Smooth GSAP page-to-page transitions with luxury loader displaying the GDP monogram logo.
- **FR1.4 SEO Integration**: Descriptive title, meta tags, OpenGraph cards, Twitter cards, LocalBusiness JSON-LD schema for Nagpur, sitemap.xml, robots.txt, SVG favicon. Target keyword: "wedding photographer in Nagpur".

### PHASE 2: 3D and Motion
- **FR2.1 Photo-to-Story Transition**: Clicking any story card flies that photo mesh toward the camera, smoothly expanding fullscreen, and morphing into the story view (shared-element transition). Back button reverses it.
- **FR2.2 Depth Blur & Light Sweep**: Distant frames in the 3D tunnel receive soft-focus depth-of-field, with a warm golden light sweep passing across frames on scroll.
- **FR2.3 Film-Strip 3D Gallery**: On the story page, render a horizontal 3D cylinder/ribbon of photos with momentum dragging, mouse wheel, and keyboard arrow controls.
- **FR2.4 Hero Video Loop**: Muted, looping highlight reel behind the hero with poster image fallback, lazy loading, intersection observer pausing when off-screen, and floating 3D frames overlaid. Falls back to 3D photo tunnel if no video exists or on slow connections.
- **FR2.5 Sound Engine**: Soft shutter click on interactive triggers and optional ambient soundtrack. Default OFF, small speaker toggle, choice saved in `localStorage`, strict adherence to autoplay policies.

### PHASE 3: Features that Win Clients
- **FR3.1 Wedding Date Checker**: Couples select a wedding date and receive instant feedback (Available or Booked) powered by `/content/availability.json` with Google Calendar iCal sync support. If booked, suggests nearby free dates. Available dates prefill the enquiry form.
- **FR3.2 Package Prefill**: Investment cards from `/content/packages.json` include "Request this package", which automatically scrolls to the enquiry form and prefills selected package and event date.
- **FR3.3 Testimonials Slider**: Couple quotes from `/content/testimonials.json` with couple photo, name, venue, and quote (with honest placeholders).
- **FR3.4 Instagram Feed Strip**: Dynamic strip below the gallery loading from an external feed JSON URL in `config.js` (e.g. Behold/Elfsight) with curated static fallback images.
- **FR3.5 Private Client Galleries**: `/client` login portal with gallery code and password (hashed client-side via SHA-256 + salt or Netlify Function), signed image URLs, individual and zip download, favorites checklist, and expiry date.
- **FR3.6 Before/After Color Grading Slider**: Draggable interactive divider comparing raw camera shot vs master color-graded photograph, configured via `/content/before-after.json`.

### PHASE 4: Polish, Growth & Accessibility
- **FR4.1 Light/Dark Theme Switch**: Dark luxury mode by default with light editorial mode option, persisted in `localStorage`.
- **FR4.2 Multi-Language Switch**: English, Hindi (हिंदी), and Marathi (मराठी) with typography supporting Devanagari (*Noto Sans Devanagari* / *Rozha One*), choice saved in `localStorage`.
- **FR4.3 Google Reviews Badge**: Link and widget placeholder without fabricated ratings.
- **FR4.4 Floating WhatsApp Engine**: Persistent WhatsApp button with prefilled message; enquiry form dispatches to WhatsApp URL or email. All numbers sourced strictly from `config.js`.
- **FR4.5 Mobile Optimization**: Lighter 3D scene (fewer frames, disabled postprocessing, disabled custom cursor, touch-friendly swipe).
- **FR4.6 Accessibility**: `prefers-reduced-motion` compliance, alt text derived from folder and file names, visible focus outlines, full keyboard navigation, zero audio autoplay.

---

## Acceptance Criteria
- [ ] `npm run build` succeeds with 0 errors and 0 warnings.
- [ ] Lighthouse mobile: Performance 85+, Accessibility 95+, SEO 95+.
- [ ] Multi-resolution verification: No horizontal scroll or clipped content at 360, 768, 1280, and 1920 px.
- [ ] All photos render without layout shift; 3D falls back gracefully without WebGL.
- [ ] Every feature operational: fly-in transition, depth blur, film strip drag, video hero fallback, sound toggle, date checker, package prefill, language switcher (EN/HI/MR), theme switch, before/after slider.
- [ ] Private gallery rejects invalid passwords and protects URLs.
- [ ] README thoroughly documents: adding stories, editing JSON files, setting contact info, availability, Instagram feed, private galleries, and deployment.
