export class Lightbox {
  constructor(modalElement, stories) {
    this.modal = modalElement;
    this.stories = stories;

    this.currentStoryIndex = 0;
    this.currentPhotoIndex = 0;
    this.isOpen = false;

    // Elements
    this.storyTitleEl = this.modal.querySelector('.story-modal-story-title');
    this.counterEl = this.modal.querySelector('.story-modal-counter');
    this.imgEl = this.modal.querySelector('.story-modal-img');
    this.captionEl = this.modal.querySelector('.story-modal-caption');
    this.closeBtn = this.modal.querySelector('.story-modal-close-btn');
    this.prevBtn = this.modal.querySelector('.story-modal-arrow-btn.prev');
    this.nextBtn = this.modal.querySelector('.story-modal-arrow-btn.next');
    this.prevStoryBtn = this.modal.querySelector('.story-switcher-btn.prev-story');
    this.nextStoryBtn = this.modal.querySelector('.story-switcher-btn.next-story');

    // Touch gesture state
    this.touchStartX = 0;
    this.touchEndX = 0;

    this.init();
  }

  init() {
    this.closeBtn.addEventListener('click', () => this.close());
    this.prevBtn.addEventListener('click', () => this.prevPhoto());
    this.nextBtn.addEventListener('click', () => this.nextPhoto());

    if (this.prevStoryBtn) {
      this.prevStoryBtn.addEventListener('click', () => this.prevStory());
    }
    if (this.nextStoryBtn) {
      this.nextStoryBtn.addEventListener('click', () => this.nextStory());
    }

    // Effect switching buttons
    this.effectBtns = this.modal.querySelectorAll('.effect-chip-btn');
    this.activeEffect = 'gold';
    this.imgEl.classList.add('effect-gold');

    this.effectBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        const effect = e.currentTarget.getAttribute('data-effect');
        this.setEffect(effect);
      });
    });

    // Backdrop click
    this.modal.addEventListener('click', (e) => {
      if (e.target === this.modal || e.target.classList.contains('story-modal-stage')) {
        this.close();
      }
    });

    // Keyboard navigation
    window.addEventListener('keydown', (e) => {
      if (!this.isOpen) return;
      if (e.key === 'Escape') this.close();
      if (e.key === 'ArrowLeft') this.prevPhoto();
      if (e.key === 'ArrowRight') this.nextPhoto();
    });

    // Mobile touch gestures
    this.modal.addEventListener('touchstart', (e) => {
      this.touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    this.modal.addEventListener('touchend', (e) => {
      this.touchEndX = e.changedTouches[0].screenX;
      this.handleSwipe();
    }, { passive: true });
  }

  handleSwipe() {
    const diff = this.touchStartX - this.touchEndX;
    if (Math.abs(diff) > 50) {
      if (diff > 0) {
        // Swiped left -> next photo
        this.nextPhoto();
      } else {
        // Swiped right -> prev photo
        this.prevPhoto();
      }
    }
  }

  open(storySlug, photoIndex = 0) {
    const sIndex = this.stories.findIndex(s => s.slug === storySlug);
    if (sIndex === -1) return;

    this.currentStoryIndex = sIndex;
    this.currentPhotoIndex = Math.max(0, Math.min(photoIndex, this.stories[sIndex].photos.length - 1));

    this.isOpen = true;
    this.modal.classList.add('active');
    this.modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    this.render();
  }

  close() {
    this.isOpen = false;
    this.modal.classList.remove('active');
    this.modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  nextPhoto() {
    const currentStory = this.stories[this.currentStoryIndex];
    if (this.currentPhotoIndex < currentStory.photos.length - 1) {
      this.currentPhotoIndex++;
      this.render();
    } else {
      // Loop to next story
      this.nextStory();
    }
  }

  prevPhoto() {
    if (this.currentPhotoIndex > 0) {
      this.currentPhotoIndex--;
      this.render();
    } else {
      // Jump to end of prev story
      this.prevStory(true);
    }
  }

  nextStory() {
    this.currentStoryIndex = (this.currentStoryIndex + 1) % this.stories.length;
    this.currentPhotoIndex = 0;
    this.render();
  }

  prevStory(goToLastPhoto = false) {
    this.currentStoryIndex = (this.currentStoryIndex - 1 + this.stories.length) % this.stories.length;
    const currentStory = this.stories[this.currentStoryIndex];
    this.currentPhotoIndex = goToLastPhoto ? currentStory.photos.length - 1 : 0;
    this.render();
  }

  render() {
    const story = this.stories[this.currentStoryIndex];
    const photo = story.photos[this.currentPhotoIndex];

    this.storyTitleEl.textContent = `${story.title} • ${story.category}`;
    this.counterEl.textContent = `${this.currentPhotoIndex + 1} / ${story.photos.length}`;
    this.captionEl.textContent = photo.alt;

    // Smooth image transition with blur placeholder fallback
    this.imgEl.style.opacity = '0';
    this.imgEl.src = photo.placeholder;

    const fullImg = new Image();
    fullImg.src = photo.full;
    fullImg.onload = () => {
      this.imgEl.src = photo.full;
      this.imgEl.alt = photo.alt;
      this.imgEl.style.opacity = '1';
    };
  }

  setEffect(effectName) {
    this.activeEffect = effectName;
    this.imgEl.classList.remove('effect-gold', 'effect-cinema', 'effect-bw', 'effect-raw');
    this.imgEl.classList.add(`effect-${effectName}`);

    if (this.effectBtns) {
      this.effectBtns.forEach(btn => {
        if (btn.getAttribute('data-effect') === effectName) {
          btn.classList.add('active');
        } else {
          btn.classList.remove('active');
        }
      });
    }
  }
}

