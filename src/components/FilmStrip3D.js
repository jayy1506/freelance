import * as THREE from 'three';

export class FilmStrip3D {
  constructor(container, photos, onPhotoClick) {
    this.container = container;
    this.photos = photos || [];
    this.onPhotoClick = onPhotoClick;

    this.scene = null;
    this.camera = null;
    this.renderer = null;
    this.cylinderGroup = null;
    this.meshes = [];

    this.isDragging = false;
    this.previousMouseX = 0;
    this.rotationVelocity = 0;
    this.targetRotationY = 0;
    this.currentRotationY = 0;
    this.animationFrameId = null;

    this.init();
  }

  init() {
    if (this.photos.length === 0) return;

    const width = this.container.clientWidth || window.innerWidth;
    const height = this.container.clientHeight || 500;

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(50, width / height, 1, 2000);
    this.camera.position.set(0, 0, 680);

    this.renderer = new THREE.WebGLRenderer({
      powerPreference: 'high-performance',
      antialias: true,
      alpha: true
    });
    this.renderer.setSize(width, height);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    this.container.appendChild(this.renderer.domElement);

    // Warm golden lighting
    const ambient = new THREE.AmbientLight(0xfff5e0, 1.2);
    this.scene.add(ambient);

    const dirLight = new THREE.DirectionalLight(0xd4af37, 1.5);
    dirLight.position.set(0, 200, 400);
    this.scene.add(dirLight);

    // Build the 3D cylindrical film-strip ribbon
    this.cylinderGroup = new THREE.Group();
    this.scene.add(this.cylinderGroup);

    this.buildRibbon();

    // Event listeners for drag, wheel, keyboard
    this.bindEvents();
    this.animate();
  }

  buildRibbon() {
    const textureLoader = new THREE.TextureLoader();
    const count = this.photos.length;
    const radius = Math.max(340, count * 26);
    const frameGeo = new THREE.PlaneGeometry(160, 110);

    for (let i = 0; i < count; i++) {
      const p = this.photos[i];
      const angle = (i / count) * Math.PI * 2;

      const x = Math.sin(angle) * radius;
      const z = Math.cos(angle) * radius - radius * 0.35;

      const texture = textureLoader.load(p.thumb);
      texture.generateMipmaps = true;

      const mat = new THREE.MeshStandardMaterial({
        map: texture,
        side: THREE.DoubleSide,
        roughness: 0.35,
        metalness: 0.15
      });

      const mesh = new THREE.Mesh(frameGeo, mat);
      mesh.position.set(x, 0, z);
      mesh.rotation.y = angle;

      // Golden film border
      const borderGeo = new THREE.EdgesGeometry(frameGeo);
      const borderMat = new THREE.LineBasicMaterial({ color: 0xd4af37, opacity: 0.6, transparent: true });
      mesh.add(new THREE.LineSegments(borderGeo, borderMat));

      mesh.userData = { index: i, photo: p };
      this.cylinderGroup.add(mesh);
      this.meshes.push(mesh);
    }
  }

  bindEvents() {
    const el = this.container;

    // Pointer Drag with Momentum
    el.addEventListener('pointerdown', (e) => {
      this.isDragging = true;
      this.previousMouseX = e.clientX;
      this.rotationVelocity = 0;
      el.style.cursor = 'grabbing';
    });

    window.addEventListener('pointermove', (e) => {
      if (!this.isDragging) return;
      const deltaX = e.clientX - this.previousMouseX;
      this.previousMouseX = e.clientX;
      this.rotationVelocity = deltaX * 0.005;
      this.currentRotationY += this.rotationVelocity;
    });

    window.addEventListener('pointerup', () => {
      this.isDragging = false;
      el.style.cursor = 'grab';
    });

    // Mouse Wheel
    el.addEventListener('wheel', (e) => {
      e.preventDefault();
      this.rotationVelocity -= e.deltaY * 0.0008;
    }, { passive: false });

    // Keyboard Arrow Keys
    window.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') {
        this.rotationVelocity += 0.04;
      } else if (e.key === 'ArrowRight') {
        this.rotationVelocity -= 0.04;
      }
    });

    // Resize
    window.addEventListener('resize', () => {
      if (!this.renderer || !this.camera) return;
      const width = el.clientWidth;
      const height = el.clientHeight;
      this.camera.aspect = width / height;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(width, height);
    });

    // Raycast Click
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();

    el.addEventListener('click', (e) => {
      if (Math.abs(this.rotationVelocity) > 0.01) return; // Ignore drag clicks
      const rect = el.getBoundingClientRect();
      mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(mouse, this.camera);
      const hits = raycaster.intersectObjects(this.meshes);
      if (hits.length > 0 && this.onPhotoClick) {
        this.onPhotoClick(hits[0].object.userData.index);
      }
    });
  }

  animate() {
    this.animationFrameId = requestAnimationFrame(this.animate.bind(this));

    // Momentum damping
    if (!this.isDragging) {
      this.currentRotationY += this.rotationVelocity;
      this.rotationVelocity *= 0.94; // friction damping

      // Idle drift
      if (Math.abs(this.rotationVelocity) < 0.0005) {
        this.currentRotationY += 0.0012;
      }
    }

    if (this.cylinderGroup) {
      this.cylinderGroup.rotation.y = this.currentRotationY;
    }

    this.renderer.render(this.scene, this.camera);
  }

  destroy() {
    if (this.animationFrameId) cancelAnimationFrame(this.animationFrameId);
    if (this.renderer && this.renderer.domElement) {
      this.renderer.dispose();
      this.container.removeChild(this.renderer.domElement);
    }
  }
}
