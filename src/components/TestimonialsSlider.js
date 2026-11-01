export class TestimonialsSlider {
  constructor(containerElement, testimonials) {
    this.container = containerElement;
    this.testimonials = testimonials;
    this.currentIndex = 0;
    this.timer = null;

    this.init();
  }

  init() {
    if (!this.testimonials || this.testimonials.length === 0) return;

    this.render();
    this.startAutoPlay();

    this.container.addEventListener('mouseenter', () => this.stopAutoPlay());
    this.container.addEventListener('mouseleave', () => this.startAutoPlay());
  }

  render() {
    this.container.innerHTML = `
      <div class="testimonial-quote-icon">“</div>
      <div class="testimonials-slides-wrapper">
        ${this.testimonials.map((t, i) => `
          <div class="testimonial-slide ${i === 0 ? 'active' : ''}" data-index="${i}">
            <p class="testimonial-text">"${t.quote}"</p>
            <h4 class="testimonial-author">${t.couple}</h4>
            <span class="testimonial-venue">${t.location} • ${t.venue}</span>
          </div>
        `).join('')}
      </div>
      <div class="testimonial-nav-dots">
        ${this.testimonials.map((_, i) => `
          <button class="testimonial-dot ${i === 0 ? 'active' : ''}" data-index="${i}" aria-label="Go to testimonial ${i + 1}"></button>
        `).join('')}
      </div>
    `;

    this.slides = this.container.querySelectorAll('.testimonial-slide');
    this.dots = this.container.querySelectorAll('.testimonial-dot');

    this.dots.forEach((dot) => {
      dot.addEventListener('click', (e) => {
        const idx = parseInt(e.currentTarget.getAttribute('data-index'), 10);
        this.goTo(idx);
      });
    });
  }

  goTo(index) {
    this.slides[this.currentIndex].classList.remove('active');
    this.dots[this.currentIndex].classList.remove('active');

    this.currentIndex = index;

    this.slides[this.currentIndex].classList.add('active');
    this.dots[this.currentIndex].classList.add('active');
  }

  next() {
    const nextIdx = (this.currentIndex + 1) % this.testimonials.length;
    this.goTo(nextIdx);
  }

  startAutoPlay() {
    this.stopAutoPlay();
    this.timer = setInterval(() => this.next(), 6000);
  }

  stopAutoPlay() {
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
  }
}
