import * as THREE from 'three';

export class Tunnel3D {
  constructor(container, stories, onPhotoSelect) {
    this.container = container;
    this.stories = stories;
    this.onPhotoSelect = onPhotoSelect;

    this.scene = null;
    this.camera = null;
    this.renderer = null;
    this.frames = [];
    this.particles = null;
    this.raycaster = new THREE.Raycaster();
    this.mouse = new THREE.Vector2(-1000, -1000);
    this.hoveredFrame = null;
    this.targetScrollZ = 0;
    this.currentScrollZ = 0;
    this.clock = new THREE.Clock();
    this.isMobile = window.innerWidth < 768;
    this.animationFrameId = null;

    this.init();
  }

  isWebGLAvailable() {
    try {
      const canvas = document.createElement('canvas');
      return !!(window.WebGLRenderingContext && 
        (canvas.getContext('webgl') || canvas.getContext('experimental-webgl')));
    } catch {
      return false;
    }
  }

  init() {
    if (!this.isWebGLAvailable()) {
      console.warn('WebGL is not supported. Graceful fallback active.');
      this.container.classList.add('webgl-fallback');
      return;
    }

    const width = window.innerWidth;
    const height = window.innerHeight;

    // Atmospheric dark luxury scene with soft champagne depth fog
    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.FogExp2(0x070709, 0.00015);

    // Perspective camera setup
    this.camera = new THREE.PerspectiveCamera(55, width / height, 1, 10000);
    this.camera.position.set(0, 0, 500);

    // High performance renderer with tone mapping
    this.renderer = new THREE.WebGLRenderer({
      powerPreference: 'high-performance',
      antialias: !this.isMobile,
      alpha: true
    });
    this.renderer.setSize(width, height);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, this.isMobile ? 1.5 : 2));
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.15;
    this.renderer.setClearColor(0x070709, 1);

    this.container.appendChild(this.renderer.domElement);

    // Ambient & directional luxury gold lighting
    const ambientLight = new THREE.AmbientLight(0xfff6e5, 1.2);
    this.scene.add(ambientLight);

    const dirLight1 = new THREE.DirectionalLight(0xd4af37, 1.4);
    dirLight1.position.set(300, 500, 400);
    this.scene.add(dirLight1);

    const dirLight2 = new THREE.DirectionalLight(0xf4e4b5, 0.8);
    dirLight2.position.set(-300, -300, -1000);
    this.scene.add(dirLight2);

    // Dynamic warm light sweep that passes across frames as user scrolls
    this.sweepLight = new THREE.PointLight(0xffd875, 4.0, 1400);
    this.scene.add(this.sweepLight);

    // Build the grand continuous tunnel
    this.createPhotoFrames();
    this.createAtmosphericParticles();

    // Listeners
    window.addEventListener('resize', this.onResize.bind(this));
    window.addEventListener('mousemove', this.onMouseMove.bind(this));
    window.addEventListener('click', this.onClick.bind(this));

    // Global scroll binding across entire document
    window.addEventListener('scroll', this.onScroll.bind(this), { passive: true });
    this.onScroll();

    this.animate();
  }

  onScroll() {
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    this.updateScroll(progress);
  }

  createPhotoFrames() {
    const textureLoader = new THREE.TextureLoader();
    
    // Collect all photos from all stories
    const allPhotos = [];
    this.stories.forEach(story => {
      story.photos.forEach((photo, idx) => {
        allPhotos.push({
          photo,
          storySlug: story.slug,
          photoIndex: idx,
          storyTitle: story.title
        });
      });
    });

    if (allPhotos.length === 0) return;

    // Distribute frames along a deep continuous spiral spanning the entire site scroll
    const totalFrames = this.isMobile ? 32 : 64;
    const tunnelLength = 8500;
    const baseRadius = this.isMobile ? 240 : 340;
    const frameGeometry = new THREE.PlaneGeometry(175, 115);

    for (let i = 0; i < totalFrames; i++) {
      const item = allPhotos[i % allPhotos.length];
      const progress = i / totalFrames;
      
      // Helical spiral formula with dynamic radial breathing
      const angle = progress * Math.PI * 8.5;
      const zPos = 300 - progress * tunnelLength;

      // Variable radius ensures frames float directly across viewport at every scroll depth
      const radius = baseRadius * (0.65 + 0.5 * Math.sin(progress * 13 + 1));
      const xPos = Math.cos(angle) * radius;
      const yPos = Math.sin(angle) * (radius * 0.72) + Math.cos(progress * 10) * 40;

      // Load thumbnail for silky smooth GPU rendering
      const texture = textureLoader.load(item.photo.thumb);
      texture.generateMipmaps = true;
      texture.minFilter = THREE.LinearMipmapLinearFilter;

      const material = new THREE.MeshStandardMaterial({
        map: texture,
        side: THREE.DoubleSide,
        roughness: 0.25,
        metalness: 0.2,
        emissive: 0x221a08,
        emissiveMap: texture,
        emissiveIntensity: 0.35
      });

      const mesh = new THREE.Mesh(frameGeometry, material);
      mesh.position.set(xPos, yPos, zPos);

      // Orient mesh toward tunnel center with dynamic tilt
      mesh.rotation.z = angle + Math.PI / 2;
      mesh.rotation.y = -Math.cos(angle) * 0.35;
      mesh.rotation.x = Math.sin(angle) * 0.25;

      // Elegant gold rim border
      const borderGeo = new THREE.EdgesGeometry(frameGeometry);
      const borderMat = new THREE.LineBasicMaterial({ 
        color: 0xd4af37, 
        transparent: true, 
        opacity: 0.85 
      });
      const border = new THREE.LineSegments(borderGeo, borderMat);
      mesh.add(border);

      mesh.userData = {
        storySlug: item.storySlug,
        photoIndex: item.photoIndex,
        storyTitle: item.storyTitle,
        baseX: xPos,
        baseY: yPos,
        baseZ: zPos,
        baseRotX: mesh.rotation.x,
        baseRotY: mesh.rotation.y,
        baseRotZ: mesh.rotation.z,
        phase: Math.random() * Math.PI * 2
      };

      this.scene.add(mesh);
      this.frames.push(mesh);
    }
  }

  createAtmosphericParticles() {
    const particleCount = this.isMobile ? 500 : 1400;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    const goldColor = new THREE.Color(0xd4af37);
    const lightGold = new THREE.Color(0xf5e5b8);
    const warmWhite = new THREE.Color(0xffeedd);

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 1800;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 1400;
      positions[i * 3 + 2] = 500 - Math.random() * 8800;

      const rand = Math.random();
      const chosenColor = rand > 0.6 ? goldColor : (rand > 0.3 ? lightGold : warmWhite);
      colors[i * 3] = chosenColor.r;
      colors[i * 3 + 1] = chosenColor.g;
      colors[i * 3 + 2] = chosenColor.b;
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const material = new THREE.PointsMaterial({
      size: this.isMobile ? 3 : 4.5,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending
    });

    this.particles = new THREE.Points(geometry, material);
    this.scene.add(this.particles);
  }

  updateScroll(progress) {
    // Maps 0..1 to travel the complete length of the 3D tunnel (down to -8000)
    this.targetScrollZ = progress * -8000;
  }

  onMouseMove(e) {
    this.mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
    this.mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
  }

  onClick() {
    if (this.hoveredFrame && this.onPhotoSelect) {
      const { storySlug, photoIndex } = this.hoveredFrame.userData;
      this.onPhotoSelect(storySlug, photoIndex);
    }
  }

  onResize() {
    if (!this.renderer || !this.camera) return;
    const width = window.innerWidth;
    const height = window.innerHeight;

    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height);
  }

  animate() {
    this.animationFrameId = requestAnimationFrame(this.animate.bind(this));

    const elapsedTime = this.clock.getElapsedTime();

    // Smooth camera Z scroll interpolation
    this.currentScrollZ += (this.targetScrollZ - this.currentScrollZ) * 0.08;
    this.camera.position.z = 500 + this.currentScrollZ;

    // Dynamic warm light sweep tracking slightly ahead of the camera
    if (this.sweepLight) {
      this.sweepLight.position.set(
        Math.sin(elapsedTime * 1.5) * 160,
        Math.cos(elapsedTime * 1.2) * 120,
        this.camera.position.z - 300
      );
      this.sweepLight.intensity = 3.2 + Math.sin(elapsedTime * 2.5) * 1.2;
    }

    // Fluid mouse parallax
    this.camera.position.x += (this.mouse.x * 70 - this.camera.position.x) * 0.05;
    this.camera.position.y += (this.mouse.y * 50 - this.camera.position.y) * 0.05;

    // Subtle breathing animation for all floating frames
    for (let i = 0; i < this.frames.length; i++) {
      const f = this.frames[i];
      if (f !== this.hoveredFrame) {
        const p = f.userData.phase;
        f.position.x = f.userData.baseX + Math.sin(elapsedTime * 0.8 + p) * 8;
        f.position.y = f.userData.baseY + Math.cos(elapsedTime * 0.6 + p) * 8;
      }
    }

    // Drifting gold particles
    if (this.particles) {
      this.particles.rotation.z = elapsedTime * 0.015;
      this.particles.rotation.y = elapsedTime * 0.008;
    }

    // Raycast hover check
    this.raycaster.setFromCamera(this.mouse, this.camera);
    const intersects = this.raycaster.intersectObjects(this.frames);

    if (intersects.length > 0) {
      const topHit = intersects[0].object;

      if (this.hoveredFrame !== topHit) {
        if (this.hoveredFrame) {
          this.hoveredFrame.scale.set(1, 1, 1);
        }
        this.hoveredFrame = topHit;
        document.body.style.cursor = 'pointer';
      }

      // Fly frame towards camera on hover
      topHit.scale.lerp(new THREE.Vector3(1.22, 1.22, 1.22), 0.12);
    } else {
      if (this.hoveredFrame) {
        this.hoveredFrame.scale.lerp(new THREE.Vector3(1, 1, 1), 0.12);
        if (this.hoveredFrame.scale.x < 1.01) {
          this.hoveredFrame.scale.set(1, 1, 1);
          this.hoveredFrame = null;
          document.body.style.cursor = 'default';
        }
      }
    }

    this.renderer.render(this.scene, this.camera);
  }

  destroy() {
    if (this.animationFrameId) {
      cancelAnimationFrame(this.animationFrameId);
    }
    window.removeEventListener('resize', this.onResize);
    window.removeEventListener('mousemove', this.onMouseMove);
    window.removeEventListener('click', this.onClick);
    window.removeEventListener('scroll', this.onScroll);
    if (this.renderer && this.renderer.domElement) {
      this.renderer.dispose();
      this.container.removeChild(this.renderer.domElement);
    }
  }
}
