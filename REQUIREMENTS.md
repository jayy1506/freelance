# Requirements Specification: GDPF.IN

## Functional Requirements

### 1. Build & Image Pipeline
- **FR1.1**: Dynamic story folder discovery from `/photos/<story-name>/*` at build time without hard-coded image file names.
- **FR1.2**: Automated image generation using `sharp` or custom pipeline:
  - Full optimized WebP (`1600px` max dimension).
  - Thumbnail WebP (`600px` max dimension).
  - Ultra-light low-quality image placeholder (LQIP/blur) for zero Cumulative Layout Shift (CLS).
- **FR1.3**: Fallback handling for missing or unoptimized images.
- **FR1.4**: Card cover image assigned automatically as the first photo of each story folder.

### 2. Design, Aesthetics & Motion Fidelity
- **FR2.1**: Exact brand visual identity: Luxury dark & gold palette (`#08080a`, `#d4af37`, `#f4e4b5`), typography combining *Cormorant Garamond* and *Inter*.
- **FR2.2**: Curtain intro animation with camera shutter flash effect and sound synthesis / visual burst.
- **FR2.3**: Custom interactive cursor with gold halo, hover state scale-up, and magnetic snap on interactive elements (disabled automatically on touch devices).
- **FR2.4**: Lenis smooth scroll synchronized seamlessly with GSAP ScrollTrigger.
- **FR2.5**: 3D interactive tilt cards with realistic perspective transformation, specular sheen, and depth layers.
- **FR2.6**: Process section ("The Journey") detailing Consultation -> Conceptualization -> The Wedding Day -> The Curation & Cinematic Film.

### 3. Three.js 3D Photo Tunnel
- **FR3.1**: Interactive 3D tunnel rendering real wedding photography textures floating in perspective space.
- **FR3.2**: Smooth camera movement along Z-axis tied to user scrolling and mouse parallax.
- **FR3.3**: Depth-of-field effect: distant frames blur or fade smoothly into deep shadow, while in-focus frames appear crisp with gold ambient lighting.
- **FR3.4**: Subtle light sweep / particle dust effect drifting through the tunnel.
- **FR3.5**: Frames fly toward the camera on hover or click, transitioning seamlessly into the story modal/lightbox.
- **FR3.6**: Graceful fallback if WebGL is unavailable or fails to initialize.
- **FR3.7**: Performance adaptation for mobile devices (fewer meshes, reduced geometry, throttled render loop).

### 4. Story Pages & Lightbox Experience
- **FR4.1**: Clicking any story card opens a full story gallery view (cinematic 3D slider / horizontal reel / masonry lightbox).
- **FR4.2**: Keyboard navigation (Left/Right arrows to step, Esc to close).
- **FR4.3**: Mobile touch gestures (smooth swipe left/right, pinch/double-tap to zoom, swipe down to dismiss).
- **FR4.4**: Next & Previous story switcher allowing clients to seamlessly browse through all weddings.
- **FR4.5**: Smooth animated page transitions between home view and story views.

### 5. Client Enquiries & Contact
- **FR5.1**: Floating / sticky WhatsApp booking button with high-contrast luxury styling.
- **FR5.2**: Interactive enquiry form capturing:
  - Couple's Names
  - Event Date(s)
  - Event Type (Wedding, Pre-Wedding, Destination, Engagement, Editorial)
  - City / Venue (Nagpur or Destination)
  - Estimated Guest Count & Budget
  - Personal vision / notes
- **FR5.3**: Form submission formats and triggers a pre-filled WhatsApp message URL redirect directly opening WhatsApp chat with Gaurav Dhage.
- **FR5.4**: Centralized `config.js` containing phone number, email, Instagram URL, WhatsApp link, and social profiles with prominent `TODO` placeholders.

### 6. Client Self-Service Content Architecture
- **FR6.1**: Testimonials slider with couple reviews, venue tags, and ratings.
- **FR6.2**: Investment / Packages section displaying wedding packages (Silver, Gold, Platinum/Royal).
- **FR6.3**: Driven entirely by `content.json` so the client can update pricing, packages, and testimonials without altering source code.

### 7. SEO, Social Sharing & Metadata
- **FR7.1**: Title tag: "Gaurav Dhage Photography & Films | Luxury Wedding Photographer in Nagpur".
- **FR7.2**: Meta description highlighting bespoke wedding cinema and candid storytelling in Nagpur and destinations.
- **FR7.3**: OpenGraph and Twitter card image previews (`og:image`, `og:title`, `og:description`).
- **FR7.4**: JSON-LD Structured Data for `LocalBusiness` / `PhotographyBusiness` with Nagpur geographic coordinates, address, service radius, and price range.
- **FR7.5**: `sitemap.xml`, `robots.txt`, and high-res SVG / WebP favicons.

### 8. Accessibility & Responsiveness
- **FR8.1**: Respect `prefers-reduced-motion` media queries (disabling intense 3D motion and smooth scroll overrides).
- **FR8.2**: Automated meaningful `alt` text generated from folder names and filenames.
- **FR8.3**: Visible focus states for keyboard-only navigation.
- **FR8.4**: Perfect viewport scaling across 360px, 768px, 1280px, and 1920px without layout shifts or horizontal clipping.

---

## Acceptance Criteria
| ID | Requirement | Target Metric |
|---|---|---|
| AC-1 | Build verification | `npm run build` exits with code 0, 0 errors, 0 warnings |
| AC-2 | Lighthouse Mobile Performance | >= 85 |
| AC-3 | Lighthouse Mobile Accessibility | >= 95 |
| AC-4 | Lighthouse Mobile SEO | >= 95 |
| AC-5 | Multi-resolution layout integrity | No layout shift (CLS < 0.05), zero horizontal overflow at 360px, 768px, 1280px, 1920px |
| AC-6 | 3D rendering performance | Smooth 60fps on desktop, 60fps on mobile with WebGL fallback |
| AC-7 | Interaction completeness | Curtain intro, shutter flash, tunnel scroll, card tilt, lightbox, form submission all functional |
| AC-8 | Client documentation | Comprehensive README explaining story folder dropping and zero-configuration deploy |
