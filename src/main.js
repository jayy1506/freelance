import './styles/main.css';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import storiesData from './data/stories.json';
import contentData from './data/content.json';
import { STUDIO_CONFIG } from './config.js';

import { Tunnel3D } from './components/Tunnel3D.js';
import { TiltCard } from './components/TiltCard.js';
import { Lightbox } from './components/Lightbox.js';
import { CurtainIntro } from './components/CurtainIntro.js';
import { CustomCursor } from './components/CustomCursor.js';
import { ContactForm } from './components/ContactForm.js';
import { TestimonialsSlider } from './components/TestimonialsSlider.js';

gsap.registerPlugin(ScrollTrigger);

class GDPFApp {
  constructor() {
    this.stories = storiesData.stories || [];
    this.content = contentData;
    this.lenis = null;
    this.tunnel3D = null;
    this.lightbox = null;

    this.init();
  }

  init() {
    this.setupSmoothScroll();
    this.setupCursor();
    this.setupCurtain();
    this.setupLightbox();
    this.setup3DTunnel();
    this.renderStories();
    this.renderProcess();
    this.renderPackages();
    this.renderTestimonials();
    this.setupContact();
    this.setupNavigation();
    this.bindConfig();
  }

  setupSmoothScroll() {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    this.lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      smoothWheel: true
    });

    this.lenis.on('scroll', ScrollTrigger.update);

    gsap.ticker.add((time) => {
      this.lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);
  }

  setupCursor() {
    new CustomCursor();
  }

  setupCurtain() {
    const curtainEl = document.getElementById('curtainIntro');
    const flashEl = document.getElementById('shutterFlash');

    if (curtainEl) {
      new CurtainIntro(curtainEl, flashEl, () => {
        // Trigger subtle hero entrance animations
        gsap.from('.hero-badge, .hero-title, .hero-subtitle, .hero-actions', {
          opacity: 0,
          y: 28,
          duration: 1,
          stagger: 0.15,
          ease: 'power3.out'
        });
      });
    }
  }

  setupLightbox() {
    const modalEl = document.getElementById('storyModal');
    if (modalEl) {
      this.lightbox = new Lightbox(modalEl, this.stories);
    }
  }

  setup3DTunnel() {
    const canvasContainer = document.getElementById('tunnelCanvas');
    if (!canvasContainer || this.stories.length === 0) return;

    this.tunnel3D = new Tunnel3D(canvasContainer, this.stories, (storySlug, photoIndex) => {
      if (this.lightbox) {
        this.lightbox.open(storySlug, photoIndex);
      }
    });

    // Wire up global page scroll to drive camera through tunnel everywhere
    if (this.lenis) {
      this.lenis.on('scroll', (e) => {
        if (this.tunnel3D && e.progress !== undefined) {
          this.tunnel3D.updateScroll(e.progress);
        }
      });
    }

    ScrollTrigger.create({
      trigger: document.body,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 0.6,
      onUpdate: (self) => {
        if (this.tunnel3D) {
          this.tunnel3D.updateScroll(self.progress);
        }
      }
    });
  }

  renderStories() {
    const container = document.getElementById('storiesGrid');
    if (!container) return;

    container.innerHTML = this.stories.map((story) => `
      <div class="story-card-wrapper">
        <article class="story-card" data-slug="${story.slug}" tabindex="0" role="button" aria-label="Open story ${story.title}">
          <div class="story-card-media">
            <img 
              src="${story.cover.thumb}" 
              alt="${story.cover.alt}" 
              class="story-card-img" 
              loading="lazy"
              width="600"
              height="450"
            />
            <div class="story-card-sheen" aria-hidden="true"></div>
            <span class="story-card-badge">${story.category}</span>
            <span class="story-card-count">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
                <circle cx="8.5" cy="8.5" r="1.5"/>
                <polyline points="21 15 16 10 5 21"/>
              </svg>
              ${story.photoCount} Frames
            </span>
          </div>
          <div class="story-card-details">
            <h3 class="story-card-title">${story.title}</h3>
            <span class="story-card-category">Nagpur &amp; Destinations</span>
            <div class="story-card-footer">
              <span class="story-card-explore-prompt">
                Explore Story 
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </span>
            </div>
          </div>
        </article>
      </div>
    `).join('');

    // Attach 3D tilt effect and click handlers to each card
    const cardEls = container.querySelectorAll('.story-card');
    cardEls.forEach((card) => {
      new TiltCard(card);

      const openStory = () => {
        const slug = card.getAttribute('data-slug');
        if (this.lightbox) {
          this.lightbox.open(slug, 0);
        }
      };

      card.addEventListener('click', openStory);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openStory();
        }
      });
    });
  }

  renderProcess() {
    const container = document.getElementById('processGrid');
    if (!container || !this.content.process) return;

    container.innerHTML = this.content.process.map((step) => `
      <div class="process-card">
        <div class="process-step-num">${step.step}</div>
        <h3 class="process-step-title">${step.title}</h3>
        <p class="process-step-desc">${step.description}</p>
      </div>
    `).join('');
  }

  renderPackages() {
    const container = document.getElementById('packagesGrid');
    if (!container || !this.content.packages) return;

    container.innerHTML = this.content.packages.map((pkg) => `
      <div class="package-card ${pkg.popular ? 'popular' : ''}">
        ${pkg.popular ? `<div class="package-popular-badge">Most Popular Collection</div>` : ''}
        <div class="package-header">
          <h3 class="package-name">${pkg.name}</h3>
          <p class="package-tagline">${pkg.tagline}</p>
          <div class="package-price">${pkg.price}</div>
          <span class="package-price-note">${pkg.priceNote}</span>
        </div>
        <ul class="package-features">
          ${pkg.features.map(feat => `
            <li class="package-feature-item">
              <span class="package-feature-icon">✓</span>
              <span>${feat}</span>
            </li>
          `).join('')}
        </ul>
        <a href="#contact" class="package-cta-btn" data-package="${pkg.name}">
          Reserve This Collection
        </a>
      </div>
    `).join('');

    // Pre-select celebration in enquiry form when clicking package CTA
    container.querySelectorAll('.package-cta-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const pkgName = btn.getAttribute('data-package');
        const notes = document.getElementById('eventNotes');
        if (notes) {
          notes.value = `Interested in the "${pkgName}" collection. `;
        }
      });
    });
  }

  renderTestimonials() {
    const container = document.getElementById('testimonialsSlider');
    if (container && this.content.testimonials) {
      new TestimonialsSlider(container, this.content.testimonials);
    }
  }

  setupContact() {
    const formEl = document.getElementById('enquiryForm');
    if (formEl) {
      new ContactForm(formEl);
    }
  }

  setupNavigation() {
    // Header shadow on scroll
    const header = document.getElementById('siteHeader');
    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) {
        header?.classList.add('scrolled');
      } else {
        header?.classList.remove('scrolled');
      }
    }, { passive: true });

    // Smooth scroll to anchor links using Lenis
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', (e) => {
        const targetId = anchor.getAttribute('href');
        if (targetId && targetId !== '#') {
          const targetEl = document.querySelector(targetId);
          if (targetEl) {
            e.preventDefault();
            if (this.lenis) {
              this.lenis.scrollTo(targetEl, { offset: -70 });
            } else {
              targetEl.scrollIntoView({ behavior: 'smooth' });
            }
          }
        }
      });
    });

    // Scroll indicator click
    document.getElementById('scrollIndicator')?.addEventListener('click', () => {
      const tunnel = document.getElementById('tunnel');
      if (tunnel) {
        if (this.lenis) this.lenis.scrollTo(tunnel);
        else tunnel.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }

  bindConfig() {
    // Current copyright year
    const yearEl = document.getElementById('currentYear');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    // Studio phone & email from config.js
    const phoneEl = document.getElementById('configPhone');
    if (phoneEl) phoneEl.textContent = STUDIO_CONFIG.phone;

    const emailEl = document.getElementById('configEmail');
    if (emailEl) emailEl.textContent = STUDIO_CONFIG.email;

    // Floating whatsapp URL
    const floatWa = document.getElementById('floatingWhatsapp');
    if (floatWa) {
      floatWa.href = `https://wa.me/${STUDIO_CONFIG.whatsappNumber}?text=${encodeURIComponent(STUDIO_CONFIG.whatsappTemplates.general)}`;
    }
  }
}

// Bootstrap application on DOMContentLoaded
window.addEventListener('DOMContentLoaded', () => {
  new GDPFApp();
});
