/* ==========================================================================
   ABDALLAH PORTFOLIO — THREE.JS 3D LIVE CINEMATIC BACKGROUND
   Luminous Gold & Silver Rising Bokeh + 3D Camera Aperture + Orbiting Rings
   ========================================================================== */

(function initThreeScene() {
  let canvas = document.getElementById('webgl-canvas');
  if (!canvas) {
    canvas = document.createElement('canvas');
    canvas.id = 'webgl-canvas';
    document.body.prepend(canvas);
  }

  // Fallback 2D Canvas animation if Three.js CDN is unavailable
  if (typeof THREE === 'undefined') {
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);
    window.addEventListener('resize', () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    });
    const dots = Array.from({ length: 80 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 1.2 + Math.random() * 2.8,
      vy: 0.25 + Math.random() * 0.65,
      vx: (Math.random() - 0.5) * 0.3,
      gold: Math.random() > 0.35
    }));
    function draw2D() {
      ctx.clearRect(0, 0, w, h);
      dots.forEach((d) => {
        d.y -= d.vy;
        d.x += d.vx;
        if (d.y < -10) { d.y = h + 10; d.x = Math.random() * w; }
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fillStyle = d.gold ? 'rgba(247, 220, 121, 0.55)' : 'rgba(220, 228, 240, 0.35)';
        ctx.fill();
      });
      requestAnimationFrame(draw2D);
    }
    draw2D();
    return;
  }

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance'
    });
  } catch (e) {
    return;
  }

  const isMobile = window.innerWidth < 768;
  const pageId = document.body.dataset.page || 'home';

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x050507, 0.022);

  const camera = new THREE.PerspectiveCamera(
    55,
    window.innerWidth / window.innerHeight,
    0.1,
    120
  );
  camera.position.set(0, 0, 14);

  // Lighting — Rich Gold & Silver Rim Lights
  const ambientLight = new THREE.AmbientLight(0xd8dce3, 0.8);
  scene.add(ambientLight);

  const goldLight = new THREE.PointLight(0xf7dc79, 4.2, 55);
  goldLight.position.set(8, 6, 10);
  scene.add(goldLight);

  const silverLight = new THREE.PointLight(0xd5dae3, 2.8, 55);
  silverLight.position.set(-10, -6, 8);
  scene.add(silverLight);

  // Create soft radial bokeh glow texture on offscreen canvas
  function createBokehTexture() {
    const c = document.createElement('canvas');
    c.width = 64;
    c.height = 64;
    const ctx = c.getContext('2d');
    const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
    grad.addColorStop(0.28, 'rgba(255, 244, 200, 0.85)');
    grad.addColorStop(0.6, 'rgba(212, 175, 55, 0.25)');
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 64, 64);
    return new THREE.CanvasTexture(c);
  }

  const bokehTex = createBokehTexture();

  // ------------------------------------------------------------------------
  // 1. Rising Luminous Gold & Silver Bokeh Stardust Field
  // ------------------------------------------------------------------------
  const particleCount = isMobile ? 280 : 650;
  const positions = new Float32Array(particleCount * 3);
  const colors = new Float32Array(particleCount * 3);
  const speeds = new Float32Array(particleCount);

  const goldColor = new THREE.Color(0xd4af37);
  const brightGold = new THREE.Color(0xffe48c);
  const silverColor = new THREE.Color(0xe2e8f0);

  for (let i = 0; i < particleCount; i++) {
    const i3 = i * 3;
    positions[i3] = (Math.random() - 0.5) * 44;
    positions[i3 + 1] = (Math.random() - 0.5) * 32;
    positions[i3 + 2] = (Math.random() - 0.5) * 24 - 3;
    speeds[i] = 0.008 + Math.random() * 0.022;

    const r = Math.random();
    const c = r < 0.48 ? goldColor : r < 0.78 ? brightGold : silverColor;
    colors[i3] = c.r;
    colors[i3 + 1] = c.g;
    colors[i3 + 2] = c.b;
  }

  const particleGeo = new THREE.BufferGeometry();
  particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  particleGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

  const particleMat = new THREE.PointsMaterial({
    size: isMobile ? 0.18 : 0.22,
    map: bokehTex,
    vertexColors: true,
    transparent: true,
    opacity: 0.68,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });

  const particles = new THREE.Points(particleGeo, particleMat);
  scene.add(particles);

  // ------------------------------------------------------------------------
  // 2. Sculpted 3D Camera Aperture / Cinematic Lens Sculpture
  // ------------------------------------------------------------------------
  const apertureGroup = new THREE.Group();
  const isHome = pageId === 'home';

  const goldWireMat = new THREE.MeshStandardMaterial({
    color: 0xf0c954,
    metalness: 0.9,
    roughness: 0.2,
    transparent: true,
    opacity: isHome ? 0.42 : 0.24
  });

  const silverWireMat = new THREE.MeshStandardMaterial({
    color: 0xe2e8f0,
    metalness: 0.92,
    roughness: 0.18,
    wireframe: true,
    transparent: true,
    opacity: isHome ? 0.2 : 0.12
  });

  const outerRing = new THREE.Mesh(
    new THREE.TorusGeometry(4.8, 0.05, 24, 120),
    goldWireMat
  );
  apertureGroup.add(outerRing);

  const midRing = new THREE.Mesh(
    new THREE.TorusGeometry(3.65, 0.032, 18, 96),
    silverWireMat
  );
  midRing.rotation.x = Math.PI * 0.18;
  apertureGroup.add(midRing);

  const innerRing = new THREE.Mesh(
    new THREE.TorusGeometry(2.4, 0.038, 20, 80),
    goldWireMat
  );
  innerRing.rotation.y = Math.PI * 0.25;
  apertureGroup.add(innerRing);

  // 6 Aperture Blades
  const bladeGeo = new THREE.BoxGeometry(1.75, 0.035, 0.15);
  const bladeMat = new THREE.MeshStandardMaterial({
    color: 0xf7dc79,
    metalness: 0.9,
    roughness: 0.2,
    transparent: true,
    opacity: isHome ? 0.5 : 0.28
  });

  for (let b = 0; b < 6; b++) {
    const angle = (b / 6) * Math.PI * 2;
    const blade = new THREE.Mesh(bladeGeo, bladeMat);
    blade.position.set(Math.cos(angle) * 2.95, Math.sin(angle) * 2.95, 0);
    blade.rotation.z = angle + 0.72;
    apertureGroup.add(blade);
  }

  const prismCore = new THREE.Mesh(
    new THREE.IcosahedronGeometry(1.2, 0),
    silverWireMat
  );
  apertureGroup.add(prismCore);

  apertureGroup.position.set(isHome ? 3.9 : 4.6, 0.2, -3.5);
  scene.add(apertureGroup);

  // ------------------------------------------------------------------------
  // 3. Secondary Floating 3D Rings & Orbiting Gems Across Viewport
  // ------------------------------------------------------------------------
  const accentRing = new THREE.Mesh(
    new THREE.TorusKnotGeometry(1.55, 0.03, 100, 12),
    silverWireMat
  );
  accentRing.position.set(-6.4, -2.4, -5.5);
  scene.add(accentRing);

  const leftGoldRing = new THREE.Mesh(
    new THREE.TorusGeometry(2.2, 0.03, 18, 84),
    goldWireMat
  );
  leftGoldRing.position.set(-6.8, 3.2, -6.5);
  scene.add(leftGoldRing);

  const orbitGem = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.75, 0),
    goldWireMat
  );
  orbitGem.position.set(-2.6, 3.5, -4);
  scene.add(orbitGem);

  // ------------------------------------------------------------------------
  // 4. Mouse & Scroll Reactivity + Continuous Live Motion Loop
  // ------------------------------------------------------------------------
  const targetMouse = { x: 0, y: 0 };
  const currentMouse = { x: 0, y: 0 };
  let scrollY = window.scrollY || 0;

  window.addEventListener('mousemove', (e) => {
    targetMouse.x = (e.clientX / window.innerWidth) * 2 - 1;
    targetMouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
  }, { passive: true });

  window.addEventListener('scroll', () => {
    scrollY = window.scrollY || 0;
  }, { passive: true });

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  const clock = new THREE.Clock();

  function animate() {
    requestAnimationFrame(animate);
    const t = clock.getElapsedTime();

    currentMouse.x += (targetMouse.x - currentMouse.x) * 0.05;
    currentMouse.y += (targetMouse.y - currentMouse.y) * 0.05;

    // Continuously rise & gently sway every bokeh particle
    const posAttr = particleGeo.attributes.position;
    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      posAttr.array[i3 + 1] += speeds[i];
      posAttr.array[i3] += Math.sin(t * 0.6 + i) * 0.003;
      if (posAttr.array[i3 + 1] > 16) {
        posAttr.array[i3 + 1] = -16;
      }
    }
    posAttr.needsUpdate = true;

    particles.rotation.y = t * 0.045 + currentMouse.x * 0.16;
    particles.rotation.x = Math.sin(t * 0.15) * 0.06 - currentMouse.y * 0.1;

    // Aperture sculpture live motion
    apertureGroup.rotation.z = t * 0.2;
    apertureGroup.rotation.x = currentMouse.y * 0.35 + Math.sin(t * 0.5) * 0.18;
    apertureGroup.rotation.y = currentMouse.x * 0.45 + Math.cos(t * 0.42) * 0.18;
    apertureGroup.position.y = 0.2 + Math.sin(t * 0.85) * 0.42 - scrollY * 0.0014;

    outerRing.rotation.x = Math.sin(t * 0.45) * 0.32;
    midRing.rotation.y = t * 0.34;
    innerRing.rotation.x = -t * 0.42;
    prismCore.rotation.y = t * 0.65;
    prismCore.rotation.x = t * 0.45;

    accentRing.rotation.x = t * 0.32;
    accentRing.rotation.y = -t * 0.26;
    accentRing.position.y = -2.4 + Math.sin(t * 0.9) * 0.55;

    leftGoldRing.rotation.x = t * 0.25;
    leftGoldRing.rotation.y = t * 0.38;
    leftGoldRing.position.y = 3.2 + Math.cos(t * 0.75) * 0.5;

    orbitGem.rotation.x = t * 0.7;
    orbitGem.rotation.y = t * 0.55;
    orbitGem.position.x = -2.6 + Math.cos(t * 0.65) * 1.1;
    orbitGem.position.y = 3.5 + Math.sin(t * 0.95) * 0.6;

    goldLight.intensity = 3.8 + Math.sin(t * 1.6) * 0.9;

    camera.position.x = currentMouse.x * 0.65;
    camera.position.y = currentMouse.y * 0.45;
    camera.lookAt(0, 0, -2);

    renderer.render(scene, camera);
  }

  animate();
})();
