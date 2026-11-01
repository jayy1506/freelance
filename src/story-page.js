import './styles/main.css';
import gsap from 'gsap';
import storiesData from './data/stories.json';
import { FilmStrip3D } from './components/FilmStrip3D.js';
import { Lightbox } from './components/Lightbox.js';

class StoryPage {
  constructor() {
    this.stories = storiesData.stories || [];
    this.currentStory = null;
    this.filmstrip = null;
    this.lightbox = null;

    this.init();
  }

  init() {
    // Determine story from URL query params
    const params = new URLSearchParams(window.location.search);
    const slug = params.get('story') || 'shubham-siddhi';

    this.currentStory = this.stories.find(s => s.slug === slug) || this.stories[0];
    if (!this.currentStory) return;

    this.updateHead();
    this.renderHeaderInfo();
    this.initFilmStrip();
    this.renderMasonryGrid();
    this.setupStoryNav();
    this.setupLightbox();
    this.hideLoader();
  }

  updateHead() {
    document.title = `${this.currentStory.title} | Gaurav Dhage Photography (GDPF.IN)`;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        `Explore the luxury wedding story of ${this.currentStory.title} by Gaurav Dhage, wedding photographer in Nagpur.`
      );
    }
  }

  renderHeaderInfo() {
    const titleEl = document.getElementById('storyTitle');
    const catEl = document.getElementById('storyCategory');
    const metaEl = document.getElementById('storyMeta');

    if (titleEl) titleEl.textContent = this.currentStory.title;
    if (catEl) catEl.textContent = this.currentStory.category;
    if (metaEl) {
      metaEl.textContent = `${this.currentStory.photoCount} Master Frames • Nagpur & Destinations`;
    }
  }

  initFilmStrip() {
    const canvasContainer = document.getElementById('filmstripCanvas');
    if (!canvasContainer) return;

    this.filmstrip = new FilmStrip3D(canvasContainer, this.currentStory.photos, (index) => {
      if (this.lightbox) {
        this.lightbox.open(this.currentStory.slug, index);
      }
    });
  }

  renderMasonryGrid() {
    const masonryContainer = document.getElementById('storyMasonry');
    if (!masonryContainer) return;

    masonryContainer.innerHTML = this.currentStory.photos.map((p, idx) => `
      <div class="story-masonry-item" data-index="${idx}">
        <div class="story-photo-frame">
          <img 
            src="${p.thumb}" 
            alt="${p.alt}" 
            loading="lazy"
            width="${p.width}"
            height="${p.height}"
            class="story-photo-img"
          />
          <div class="photo-overlay-glass">
            <span class="photo-expand-icon">🔍 View Frame</span>
          </div>
        </div>
      </div>
    `).join('');

    masonryContainer.querySelectorAll('.story-masonry-item').forEach(item => {
      item.addEventListener('click', () => {
        const idx = parseInt(item.getAttribute('data-index'), 10);
        if (this.lightbox) {
          this.lightbox.open(this.currentStory.slug, idx);
        }
      });
    });
  }

  setupStoryNav() {
    const currentIndex = this.stories.findIndex(s => s.slug === this.currentStory.slug);
    const prevStory = this.stories[(currentIndex - 1 + this.stories.length) % this.stories.length];
    const nextStory = this.stories[(currentIndex + 1) % this.stories.length];

    const prevLink = document.getElementById('prevStoryLink');
    const nextLink = document.getElementById('nextStoryLink');

    if (prevLink) {
      prevLink.href = `/stories/?story=${prevStory.slug}`;
      prevLink.textContent = `← ${prevStory.title}`;
    }

    if (nextLink) {
      nextLink.href = `/stories/?story=${nextStory.slug}`;
      nextLink.textContent = `${nextStory.title} →`;
    }
  }

  setupLightbox() {
    const modalEl = document.getElementById('storyModal');
    if (modalEl) {
      this.lightbox = new Lightbox(modalEl, this.stories);
    }
  }

  hideLoader() {
    const loader = document.getElementById('gdpLoader');
    if (loader) {
      gsap.to(loader, {
        opacity: 0,
        duration: 0.8,
        delay: 0.2,
        onComplete: () => {
          loader.style.display = 'none';
        }
      });
    }
  }
}

window.addEventListener('DOMContentLoaded', () => {
  new StoryPage();
});
