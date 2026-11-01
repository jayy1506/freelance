import { STUDIO_CONFIG } from '../config.js';
import storiesData from '../data/stories.json';

export class InstagramStrip {
  constructor(container) {
    this.container = container;
    this.stories = storiesData.stories || [];
    this.init();
  }

  async init() {
    let posts = [];

    // Attempt to fetch from feed JSON URL if configured
    if (STUDIO_CONFIG.instagramFeedUrl && !STUDIO_CONFIG.instagramFeedUrl.includes('TODO')) {
      try {
        const res = await fetch(STUDIO_CONFIG.instagramFeedUrl);
        if (res.ok) {
          const data = await res.json();
          posts = (data.data || data || []).slice(0, 6).map(item => ({
            img: item.media_url || item.thumbnail_url || item.image,
            caption: item.caption || 'Gaurav Dhage Photography & Films',
            link: item.permalink || STUDIO_CONFIG.socialLinks.instagram
          }));
        }
      } catch (err) {
        console.warn('Instagram live feed fetch failed, using curated portfolio frames:', err);
      }
    }

    // Static fallback using curated real photos
    if (posts.length === 0) {
      const allPhotos = [];
      this.stories.forEach(s => s.photos.forEach(p => allPhotos.push(p)));
      // Select 6 spread-out photos
      const step = Math.max(1, Math.floor(allPhotos.length / 6));
      for (let i = 0; i < 6 && i * step < allPhotos.length; i++) {
        const photo = allPhotos[i * step];
        posts.push({
          img: photo.thumb,
          caption: photo.alt,
          link: STUDIO_CONFIG.socialLinks.instagram
        });
      }
    }

    this.render(posts);
  }

  render(posts) {
    this.container.innerHTML = `
      <div class="insta-strip-wrapper">
        <div class="insta-strip-header">
          <a href="${STUDIO_CONFIG.socialLinks.instagram}" target="_blank" rel="noopener noreferrer" class="insta-profile-link">
            <span class="insta-icon">📷</span>
            <span class="insta-handle">@gauravdhagephotography</span>
            <span class="insta-badge">Follow on Instagram →</span>
          </a>
        </div>

        <div class="insta-photos-grid">
          ${posts.map(p => `
            <a href="${p.link}" target="_blank" rel="noopener noreferrer" class="insta-photo-tile" aria-label="${p.caption}">
              <img src="${p.img}" alt="${p.caption}" loading="lazy" class="insta-tile-img" />
              <div class="insta-tile-overlay" aria-hidden="true">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
                </svg>
              </div>
            </a>
          `).join('')}
        </div>
      </div>
    `;
  }
}
