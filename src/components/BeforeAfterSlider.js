import beforeAfterData from '../../content/before-after.json';

export class BeforeAfterSlider {
  constructor(container) {
    this.container = container;
    this.pairs = beforeAfterData.pairs || [];
    this.activePairIndex = 0;
    this.sliderPosition = 50; // percentage
    this.isDragging = false;

    this.init();
  }

  init() {
    if (this.pairs.length === 0) return;
    this.render();
    this.bindEvents();
  }

  render() {
    const pair = this.pairs[this.activePairIndex];

    this.container.innerHTML = `
      <div class="before-after-wrapper">
        <div class="before-after-header">
          <div class="ba-pair-selector">
            ${this.pairs.map((p, idx) => `
              <button class="ba-selector-btn ${idx === this.activePairIndex ? 'active' : ''}" data-index="${idx}">
                ${p.title}
              </button>
            `).join('')}
          </div>
        </div>

        <div class="ba-stage" id="baStage" tabindex="0" role="slider" aria-valuenow="50" aria-valuemin="0" aria-valuemax="100" aria-label="Before after photo comparison slider">
          <!-- After Image (Background layer) -->
          <div class="ba-layer ba-after-layer">
            <img src="${pair.afterImg}" alt="${pair.afterLabel}" class="ba-img" />
            <span class="ba-tag tag-after">${pair.afterLabel}</span>
          </div>

          <!-- Before Image (Clipped layer) -->
          <div class="ba-layer ba-before-layer" id="baBeforeLayer" style="clip-path: inset(0 ${100 - this.sliderPosition}% 0 0);">
            <img src="${pair.beforeImg}" alt="${pair.beforeLabel}" class="ba-img" />
            <span class="ba-tag tag-before">${pair.beforeLabel}</span>
          </div>

          <!-- Draggable Divider Handle -->
          <div class="ba-handle" id="baHandle" style="left: ${this.sliderPosition}%;">
            <div class="ba-handle-line"></div>
            <div class="ba-handle-grip" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                <polyline points="8 16 4 12 8 8"/>
                <polyline points="16 8 20 12 16 16"/>
              </svg>
            </div>
            <div class="ba-handle-line"></div>
          </div>
        </div>

        <p class="ba-caption-note">
          Drag slider left or right to inspect the dynamic range, color rendition, and heirloom skin tones of Gaurav Dhage's signature color science.
        </p>
      </div>
    `;
  }

  bindEvents() {
    const stage = this.container.querySelector('#baStage');
    const handle = this.container.querySelector('#baHandle');
    const beforeLayer = this.container.querySelector('#baBeforeLayer');

    const updateSlider = (clientX) => {
      const rect = stage.getBoundingClientRect();
      const x = clientX - rect.left;
      let percent = (x / rect.width) * 100;
      percent = Math.max(0, Math.min(100, percent));

      this.sliderPosition = percent;
      handle.style.left = `${percent}%`;
      beforeLayer.style.clipPath = `inset(0 ${100 - percent}% 0 0)`;
      stage.setAttribute('aria-valuenow', Math.round(percent));
    };

    // Pointer events
    stage.addEventListener('pointerdown', (e) => {
      this.isDragging = true;
      stage.setPointerCapture(e.pointerId);
      updateSlider(e.clientX);
    });

    stage.addEventListener('pointermove', (e) => {
      if (!this.isDragging) return;
      updateSlider(e.clientX);
    });

    const stopDrag = (e) => {
      if (this.isDragging) {
        this.isDragging = false;
        try { stage.releasePointerCapture(e.pointerId); } catch (_) {}
      }
    };

    stage.addEventListener('pointerup', stopDrag);
    stage.addEventListener('pointercancel', stopDrag);

    // Keyboard support
    stage.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        this.sliderPosition = Math.max(0, this.sliderPosition - 5);
        this.updateDirect();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        this.sliderPosition = Math.min(100, this.sliderPosition + 5);
        this.updateDirect();
      }
    });

    // Pair switcher buttons
    this.container.querySelectorAll('.ba-selector-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const idx = parseInt(e.currentTarget.getAttribute('data-index'), 10);
        this.activePairIndex = idx;
        this.sliderPosition = 50;
        this.render();
        this.bindEvents();
      });
    });
  }

  updateDirect() {
    const handle = this.container.querySelector('#baHandle');
    const beforeLayer = this.container.querySelector('#baBeforeLayer');
    const stage = this.container.querySelector('#baStage');

    if (handle && beforeLayer && stage) {
      handle.style.left = `${this.sliderPosition}%`;
      beforeLayer.style.clipPath = `inset(0 ${100 - this.sliderPosition}% 0 0)`;
      stage.setAttribute('aria-valuenow', Math.round(this.sliderPosition));
    }
  }
}
