export class CustomCursor {
  constructor() {
    this.cursor = document.querySelector('.custom-cursor');
    this.follower = document.querySelector('.custom-cursor-follower');

    this.mouse = { x: -100, y: -100 };
    this.followerPos = { x: -100, y: -100 };
    this.isTouch = window.matchMedia('(pointer: coarse)').matches || window.innerWidth <= 992;
    this.isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    this.init();
  }

  init() {
    if (this.isTouch || this.isReducedMotion || !this.cursor || !this.follower) {
      if (this.cursor) this.cursor.style.display = 'none';
      if (this.follower) this.follower.style.display = 'none';
      return;
    }

    window.addEventListener('mousemove', (e) => {
      this.mouse.x = e.clientX;
      this.mouse.y = e.clientY;

      this.cursor.style.transform = `translate3d(${this.mouse.x}px, ${this.mouse.y}px, 0) translate(-50%, -50%)`;
    });

    // Hover state hooks
    const interactives = 'a, button, input, select, textarea, .story-card, .tunnel-canvas-container';
    document.addEventListener('mouseover', (e) => {
      if (e.target.closest(interactives)) {
        this.cursor.classList.add('active');
        this.follower.classList.add('active');
      }
    });

    document.addEventListener('mouseout', (e) => {
      if (e.target.closest(interactives)) {
        this.cursor.classList.remove('active');
        this.follower.classList.remove('active');
      }
    });

    this.render();
  }

  render() {
    // Smooth lerp follower toward mouse
    this.followerPos.x += (this.mouse.x - this.followerPos.x) * 0.15;
    this.followerPos.y += (this.mouse.y - this.followerPos.y) * 0.15;

    this.follower.style.transform = `translate3d(${this.followerPos.x}px, ${this.followerPos.y}px, 0) translate(-50%, -50%)`;

    requestAnimationFrame(this.render.bind(this));
  }
}
