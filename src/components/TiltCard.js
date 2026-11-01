export class TiltCard {
  constructor(cardElement) {
    this.card = cardElement;
    this.sheen = this.card.querySelector('.story-card-sheen');
    this.bounds = null;

    this.onMouseEnter = this.onMouseEnter.bind(this);
    this.onMouseMove = this.onMouseMove.bind(this);
    this.onMouseLeave = this.onMouseLeave.bind(this);

    this.init();
  }

  init() {
    this.card.addEventListener('mouseenter', this.onMouseEnter);
    this.card.addEventListener('mousemove', this.onMouseMove);
    this.card.addEventListener('mouseleave', this.onMouseLeave);
  }

  onMouseEnter() {
    this.bounds = this.card.getBoundingClientRect();
  }

  onMouseMove(e) {
    if (!this.bounds) this.bounds = this.card.getBoundingClientRect();

    const mouseX = e.clientX - this.bounds.left;
    const mouseY = e.clientY - this.bounds.top;

    const xPct = mouseX / this.bounds.width - 0.5;
    const yPct = mouseY / this.bounds.height - 0.5;

    const rotateX = -yPct * 16; // tilt up/down
    const rotateY = xPct * 16;  // tilt left/right

    this.card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-4px)`;

    if (this.sheen) {
      const sheenX = (mouseX / this.bounds.width) * 100;
      const sheenY = (mouseY / this.bounds.height) * 100;
      this.sheen.style.background = `radial-gradient(circle at ${sheenX}% ${sheenY}%, rgba(255, 255, 255, 0.22) 0%, transparent 60%)`;
    }
  }

  onMouseLeave() {
    this.card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
    if (this.sheen) {
      this.sheen.style.background = '';
    }
    this.bounds = null;
  }

  destroy() {
    this.card.removeEventListener('mouseenter', this.onMouseEnter);
    this.card.removeEventListener('mousemove', this.onMouseMove);
    this.card.removeEventListener('mouseleave', this.onMouseLeave);
  }
}
