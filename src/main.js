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
import { DateChecker } from './components/DateChecker.js';
import { BeforeAfterSlider } from './components/BeforeAfterSlider.js';
import { InstagramStrip } from './components/InstagramStrip.js';

import { i18n } from './utils/i18n.js';
import { sound } from './utils/sound.js';

gsap.registerPlugin(ScrollTrigger);

class GDPFApp {
  constructor() {
    this.stories = storiesData.stories || [];
    this.content = contentData;
    this.lenis = null;
    this.tunnel3D = null;
    this.lightbox = null;
    this.currentTheme = localStorage.getItem('gdpf_theme') || 'dark';

    this.init();
  }

  init() {
    this.setupTheme();
    this.setupSound();
    this.setupI18n();
    this.setupSmoothScroll();
    this.setupCursor();
    this.setupCurtain();
    this.setupLightbox();
    this.setup3DTunnel();
    this.setupHeroVideo();
    this.renderDateChecker();
    this.renderStories();
    this.renderInstagramStrip();
    this.renderProcess();
    this.renderBeforeAfter();
    this.renderPackages();
    this.renderTestimonials();
    this.setupContact();
    this.setupNavigation();
    this.bindConfig();
  }

  setupTheme() {
    document.documentElement.setAttribute('data-theme', this.currentTheme);
    const themeBtn = document.getElementById('themeToggleBtn');
    if (!themeBtn) return;

    this.updateThemeIcon(themeBtn);

    themeBtn.addEventListener('click', () => {
      sound.playHoverTick();
      this.currentTheme = this.currentTheme === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', this.currentTheme);
      localStorage.setItem('gdpf_theme', this.currentTheme);
      this.updateThemeIcon(themeBtn);
    });
  }

  updateThemeIcon(btn) {
    if (this.currentTheme === 'light') {
      btn.innerHTML = `
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="12" cy="12" r="5"/>
          <line x1="12" y1="1" x2="12" y2="3"/>
          <line x1="12" y1="21" x2="12" y2="23"/>
          <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/>
          <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
          <line x1="1" y1="12" x2="3" y2="12"/>
          <line x1="21" y1="12" x2="23" y2="12"/>
          <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/>
          <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
        </svg>
      `;
      btn.setAttribute('title', 'Switch to Dark Mode');
    } else {
      btn.innerHTML = `
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
        </svg>
      `;
      btn.setAttribute('title', 'Switch to Light Mode');
    }
  }

  setupSound() {
    const soundBtn = document.getElementById('soundToggleBtn');
    if (!soundBtn) return;

    const updateSoundUI = (enabled) => {
      if (enabled) {
        soundBtn.classList.add('active');
        soundBtn.innerHTML = `
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
            <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"/>
          </svg>
        `;
        soundBtn.setAttribute('title', 'Mute Sound');
      } else {
        soundBtn.classList.remove('active');
        soundBtn.innerHTML = `
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
            <line x1="23" y1="9" x2="17" y2="15"/>
            <line x1="17" y1="9" x2="23" y2="15"/>
          </svg>
        `;
        soundBtn.setAttribute('title', 'Enable Sound (Shutter & Music)');
      }
    };

    updateSoundUI(sound.isEnabled);
    sound.onStateChange(updateSoundUI);

    soundBtn.addEventListener('click', () => {
      sound.toggle();
    });
  }

  setupI18n() {
    i18n.init();

    const langBtns = document.querySelectorAll('.lang-btn');
    langBtns.forEach(btn => {
      const lang = btn.getAttribute('data-lang');
      if (lang === i18n.currentLang) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }

      btn.addEventListener('click', () => {
        sound.playHoverTick();
        i18n.setLanguage(lang);
        langBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
      });
    });
  }

  setupHeroVideo() {
    const video = document.getElementById('heroVideo');
    if (!video) return;

    // Check slow connection or Save-Data preference
    const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    if (connection && (connection.saveData || connection.effectiveType === '2g' || connection.effectiveType === 'slow-2g')) {
      // Keep video paused and rely purely on poster and 3D floating frames
      video.pause();
      video.style.display = 'none';
      return;
    }

    // IntersectionObserver to pause video when off-screen to preserve battery & GPU
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      });
    }, { threshold: 0.1 });

    observer.observe(video);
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
      sound.playShutterClick();
      if (this.lightbox) {
        this.lightbox.open(storySlug, photoIndex);
      }
    });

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

  renderDateChecker() {
    const container = document.getElementById('dateCheckerSection');
    if (container) {
      new DateChecker(container);
    }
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

    const cardEls = container.querySelectorAll('.story-card');
    cardEls.forEach((card) => {
      new TiltCard(card);

      const triggerStoryTransition = () => {
        sound.playShutterClick();
        const slug = card.getAttribute('data-slug');
        const img = card.querySelector('.story-card-img');

        if (!img) {
          window.location.href = `/stories/?story=${slug}`;
          return;
        }

        // Shared element fly-in zoom transition
        const rect = img.getBoundingClientRect();
        const clone = img.cloneNode(true);
        clone.className = 'story-flyin-clone';
        clone.style.top = `${rect.top}px`;
        clone.style.left = `${rect.left}px`;
        clone.style.width = `${rect.width}px`;
        clone.style.height = `${rect.height}px`;
        document.body.appendChild(clone);

        // Animate clone expand to full viewport
        gsap.to(clone, {
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          borderRadius: 0,
          duration: 0.65,
          ease: 'power3.inOut',
          onComplete: () => {
            window.location.href = `/stories/?story=${slug}`;
          }
        });
      };

      card.addEventListener('click', triggerStoryTransition);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          triggerStoryTransition();
        }
      });
    });
  }

  renderInstagramStrip() {
    const container = document.getElementById('instagramSection');
    if (container) {
      new InstagramStrip(container);
    }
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

  renderBeforeAfter() {
    const container = document.getElementById('beforeAfterContainer');
    if (container) {
      new BeforeAfterSlider(container);
    }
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

    container.querySelectorAll('.package-cta-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        sound.playShutterClick();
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
    const header = document.getElementById('siteHeader');
    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) {
        header?.classList.add('scrolled');
      } else {
        header?.classList.remove('scrolled');
      }
    }, { passive: true });

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', (e) => {
        const targetId = anchor.getAttribute('href');
        if (targetId && targetId !== '#') {
          const targetEl = document.querySelector(targetId);
          if (targetEl) {
            e.preventDefault();
            sound.playHoverTick();
            if (this.lenis) {
              this.lenis.scrollTo(targetEl, { offset: -70 });
            } else {
              targetEl.scrollIntoView({ behavior: 'smooth' });
            }
          }
        }
      });
    });

    document.getElementById('scrollIndicator')?.addEventListener('click', () => {
      sound.playHoverTick();
      const tunnel = document.getElementById('tunnel');
      if (tunnel) {
        if (this.lenis) this.lenis.scrollTo(tunnel);
        else tunnel.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }

  bindConfig() {
    const yearEl = document.getElementById('currentYear');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    const phoneEl = document.getElementById('configPhone');
    if (phoneEl) phoneEl.textContent = STUDIO_CONFIG.phone;

    const emailEl = document.getElementById('configEmail');
    if (emailEl) emailEl.textContent = STUDIO_CONFIG.email;

    const floatWa = document.getElementById('floatingWhatsapp');
    if (floatWa) {
      floatWa.href = `https://wa.me/${STUDIO_CONFIG.whatsappNumber}?text=${encodeURIComponent(STUDIO_CONFIG.whatsappTemplates.general)}`;
    }

    const reviewBadge = document.getElementById('googleReviewsBadge');
    if (reviewBadge && STUDIO_CONFIG.googleReviewUrl) {
      reviewBadge.href = STUDIO_CONFIG.googleReviewUrl;
    }
  }
}

window.addEventListener('DOMContentLoaded', () => {
  new GDPFApp();
});
