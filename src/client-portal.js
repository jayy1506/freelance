import './styles/main.css';
import clientsData from '../content/clients.json';

class ClientPortal {
  constructor() {
    this.clients = clientsData.galleries || [];
    this.activeGallery = null;
    this.favorites = new Set();

    this.loginView = document.getElementById('loginView');
    this.galleryView = document.getElementById('galleryView');
    this.loginForm = document.getElementById('clientLoginForm');
    this.errorMsg = document.getElementById('loginError');

    this.clientEventEl = document.getElementById('clientEvent');
    this.clientCoupleEl = document.getElementById('clientCouple');
    this.clientExpiryEl = document.getElementById('clientExpiry');
    this.photosGrid = document.getElementById('clientPhotosGrid');
    this.favCountEl = document.getElementById('favCount');

    this.logoutBtn = document.getElementById('logoutBtn');
    this.downloadZipBtn = document.getElementById('downloadZipBtn');
    this.downloadFavsBtn = document.getElementById('downloadFavsBtn');

    this.init();
  }

  async hashPassword(password, salt) {
    const encoder = new TextEncoder();
    const data = encoder.encode(password + salt);
    const hashBuffer = await crypto.subtle.digest('SHA-256', data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
  }

  init() {
    this.loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      this.handleLogin();
    });

    this.logoutBtn?.addEventListener('click', () => this.handleLogout());
    this.downloadZipBtn?.addEventListener('click', () => this.handleDownloadZip());
    this.downloadFavsBtn?.addEventListener('click', () => this.handleDownloadFavs());

    // Check existing session
    const savedCode = sessionStorage.getItem('gdpf_client_code');
    if (savedCode) {
      const found = this.clients.find(c => c.code.toLowerCase() === savedCode.toLowerCase());
      if (found) {
        this.unlockGallery(found);
      }
    }
  }

  async handleLogin() {
    this.errorMsg.textContent = '';
    const code = document.getElementById('galleryCode').value.trim();
    const pass = document.getElementById('galleryPassword').value;

    if (!code || !pass) {
      this.errorMsg.textContent = 'Please enter both gallery code and password.';
      return;
    }

    const gallery = this.clients.find(c => c.code.toLowerCase() === code.toLowerCase());
    if (!gallery) {
      this.errorMsg.textContent = 'Invalid gallery code or password.';
      return;
    }

    // Verify password hash
    const inputHash = await this.hashPassword(pass, gallery.salt);
    if (inputHash !== gallery.passwordHash) {
      this.errorMsg.textContent = 'Invalid gallery code or password.';
      return;
    }

    // Check expiration
    if (gallery.expiryDate) {
      const expiry = new Date(gallery.expiryDate);
      if (new Date() > expiry) {
        this.errorMsg.textContent = `Access expired on ${gallery.expiryDate}. Please contact Gaurav Dhage for archive retrieval.`;
        return;
      }
    }

    // Valid authentication
    sessionStorage.setItem('gdpf_client_code', gallery.code);
    this.unlockGallery(gallery);
  }

  unlockGallery(gallery) {
    this.activeGallery = gallery;
    this.loginView.style.display = 'none';
    this.galleryView.style.display = 'block';

    this.clientEventEl.textContent = `${gallery.event} • ${gallery.date}`;
    this.clientCoupleEl.textContent = gallery.couple;
    this.clientExpiryEl.textContent = `Private Access Valid Through: ${gallery.expiryDate}`;

    // Load saved favorites
    const savedFavs = localStorage.getItem(`gdpf_favs_${gallery.code}`);
    this.favorites = savedFavs ? new Set(JSON.parse(savedFavs)) : new Set();
    this.updateFavCount();

    this.renderPhotos();
  }

  renderPhotos() {
    this.photosGrid.innerHTML = this.activeGallery.photos.map(p => {
      const isFav = this.favorites.has(p.id);
      return `
        <div class="client-photo-card" data-id="${p.id}">
          <div class="client-photo-wrap">
            <img src="${p.thumb}" alt="${p.name}" loading="lazy" class="client-photo-img"/>
            <button class="fav-heart-btn ${isFav ? 'active' : ''}" data-id="${p.id}" aria-label="Favorite photo">
              ${isFav ? '❤️' : '🤍'}
            </button>
          </div>
          <div class="client-photo-bar">
            <span class="client-photo-name">${p.name}</span>
            <a href="${p.full}" download="${p.name}" class="photo-dl-btn" aria-label="Download photo">
              📥
            </a>
          </div>
        </div>
      `;
    }).join('');

    this.photosGrid.querySelectorAll('.fav-heart-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = e.currentTarget.getAttribute('data-id');
        this.toggleFavorite(id, e.currentTarget);
      });
    });
  }

  toggleFavorite(photoId, btnEl) {
    if (this.favorites.has(photoId)) {
      this.favorites.delete(photoId);
      btnEl.textContent = '🤍';
      btnEl.classList.remove('active');
    } else {
      this.favorites.add(photoId);
      btnEl.textContent = '❤️';
      btnEl.classList.add('active');
    }

    localStorage.setItem(`gdpf_favs_${this.activeGallery.code}`, JSON.stringify(Array.from(this.favorites)));
    this.updateFavCount();
  }

  updateFavCount() {
    if (this.favCountEl) {
      this.favCountEl.textContent = this.favorites.size;
    }
  }

  handleDownloadZip() {
    if (this.activeGallery && this.activeGallery.zipDownloadUrl) {
      window.open(this.activeGallery.zipDownloadUrl, '_blank');
    } else {
      alert('ZIP archive generation in progress. Download individual photos or contact Gaurav Dhage for direct delivery.');
    }
  }

  handleDownloadFavs() {
    if (this.favorites.size === 0) {
      alert('Please select at least one favorite photo using the heart icon.');
      return;
    }
    const favPhotos = this.activeGallery.photos.filter(p => this.favorites.has(p.id));
    alert(`Downloading ${favPhotos.length} selected favorites...`);
    favPhotos.forEach(p => {
      const a = document.createElement('a');
      a.href = p.full;
      a.download = p.name;
      a.click();
    });
  }

  handleLogout() {
    sessionStorage.removeItem('gdpf_client_code');
    this.activeGallery = null;
    this.galleryView.style.display = 'none';
    this.loginView.style.display = 'block';
  }
}

window.addEventListener('DOMContentLoaded', () => {
  new ClientPortal();
});
