/* ==========================================================================
   ABDALLAH PORTFOLIO — THREE.JS 3D CINEMATIC WEBGL SCENE
   Metallic Gold & Silver Bokeh Field + Sculpted 3D Camera Aperture Rings
   ========================================================================== */

(function initThreeScene() {
  if (typeof THREE === 'undefined') return;

  const canvas = document.getElementById('webgl-canvas');
  if (!canvas) return;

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
  scene.fog = new THREE.FogExp2(0x050507, 0.032);

  const camera = new THREE.PerspectiveCamera(
    55,
    window.innerWidth / window.innerHeight,
    0.1,
    120
  );
  camera.position.set(0, 0, 14);

  // Lighting — Luxury Gold & Silver Rim Lights
  const ambientLight = new THREE.AmbientLight(0xd8dce3, 0.65);
  scene.add(ambientLight);

  const goldLight = new THREE.PointLight(0xf5d061, 3.2, 45);
  goldLight.position.set(8, 6, 10);
  scene.add(goldLight);

  const silverLight = new THREE.PointLight(0xd5dae3, 2.2, 45);
  silverLight.position.set(-10, -6, 8);
  scene.add(silverLight);

  // ------------------------------------------------------------------------
  // 1. Floating Gold & Silver Bokeh Stardust Particles
  // ------------------------------------------------------------------------
  const particleCount = isMobile ? 420 : 1050;
  const positions = new Float32Array(particleCount * 3);
  const colors = new Float32Array(particleCount * 3);

  const goldColor = new THREE.Color(0xd4af37);
  const brightGold = new THREE.Color(0xf7dc79);
  const silverColor = new THREE.Color(0xcbd2de);

  for (let i = 0; i < particleCount; i++) {
    const i3 = i * 3;
    positions[i3] = (Math.random() - 0.5) * 44;
    positions[i3 + 1] = (Math.random() - 0.5) * 32;
    positions[i3 + 2] = (Math.random() - 0.5) * 28 - 4;

    const r = Math.random();
    const c = r < 0.45 ? goldColor : r < 0.72 ? brightGold : silverColor;
    colors[i3] = c.r;
    colors[i3 + 1] = c.g;
    colors[i3 + 2] = c.b;
  }

  const particleGeo = new THREE.BufferGeometry();
  particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  particleGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

  const particleMat = new THREE.PointsMaterial({
    size: isMobile ? 0.08 : 0.095,
    vertexColors: true,
    transparent: true,
    opacity: 0.8,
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
    color: 0xd4af37,
    metalness: 0.92,
    roughness: 0.22,
    wireframe: false,
    transparent: true,
    opacity: isHome ? 0.55 : 0.28
  });

  const silverWireMat = new THREE.MeshStandardMaterial({
    color: 0xd8dce3,
    metalness: 0.95,
    roughness: 0.18,
    wireframe: true,
    transparent: true,
    opacity: isHome ? 0.24 : 0.14
  });

  // Outer Lens Ring
  const outerRing = new THREE.Mesh(
    new THREE.TorusGeometry(4.6, 0.045, 24, 120),
    goldWireMat
  );
  apertureGroup.add(outerRing);

  // Middle Silver Precision Ring
  const midRing = new THREE.Mesh(
    new THREE.TorusGeometry(3.55, 0.03, 18, 96),
    silverWireMat
  );
  midRing.rotation.x = Math.PI * 0.18;
  apertureGroup.add(midRing);

  // Inner Gold Aperture Ring
  const innerRing = new THREE.Mesh(
    new THREE.TorusGeometry(2.35, 0.035, 20, 80),
    goldWireMat
  );
  innerRing.rotation.y = Math.PI * 0.25;
  apertureGroup.add(innerRing);

  // 6 Aperture Blades arranged radially
  const bladeGeo = new THREE.BoxGeometry(1.7, 0.03, 0.14);
  const bladeMat = new THREE.MeshStandardMaterial({
    color: 0xf7dc79,
    metalness: 0.9,
    roughness: 0.2,
    transparent: true,
    opacity: isHome ? 0.42 : 0.2
  });

  for (let b = 0; b < 6; b++) {
    const angle = (b / 6) * Math.PI * 2;
    const blade = new THREE.Mesh(bladeGeo, bladeMat);
    blade.position.set(Math.cos(angle) * 2.9, Math.sin(angle) * 2.9, 0);
    blade.rotation.z = angle + 0.72;
    apertureGroup.add(blade);
  }

  // Subtle Geometric Prism Core
  const prismCore = new THREE.Mesh(
    new THREE.IcosahedronGeometry(1.15, 0),
    silverWireMat
  );
  apertureGroup.add(prismCore);

  apertureGroup.position.set(isHome ? 3.8 : 4.5, isHome ? 0.2 : 1.0, -3.5);
  scene.add(apertureGroup);

  // Secondary floating wireframe accent on opposite side
  const accentRing = new THREE.Mesh(
    new THREE.TorusKnotGeometry(1.4, 0.025, 100, 12),
    silverWireMat
  );
  accentRing.position.set(-6.5, -2.8, -6);
  scene.add(accentRing);

  // ------------------------------------------------------------------------
  // 3. Mouse & Scroll Reactivity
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

  // Animation Loop
  const clock = new THREE.Clock();

  function animate() {
    requestAnimationFrame(animate);
    const t = clock.getElapsedTime();

    // Smooth mouse lerp
    currentMouse.x += (targetMouse.x - currentMouse.x) * 0.045;
    currentMouse.y += (targetMouse.y - currentMouse.y) * 0.045;

    // Particle drift
    particles.rotation.y = t * 0.035 + currentMouse.x * 0.14;
    particles.rotation.x = t * 0.018 - currentMouse.y * 0.1;
    particles.position.y = scrollY * 0.0022;

    // Aperture sculpture choreography
    apertureGroup.rotation.z = t * 0.14;
    apertureGroup.rotation.x = currentMouse.y * 0.35 + Math.sin(t * 0.4) * 0.12;
    apertureGroup.rotation.y = currentMouse.x * 0.45 + Math.cos(t * 0.35) * 0.12;
    apertureGroup.position.y = (isHome ? 0.2 : 1.0) + Math.sin(t * 0.7) * 0.28 - scrollY * 0.0018;

    outerRing.rotation.x = Math.sin(t * 0.3) * 0.25;
    midRing.rotation.y = t * 0.25;
    innerRing.rotation.x = -t * 0.32;
    prismCore.rotation.y = t * 0.5;
    prismCore.rotation.x = t * 0.35;

    accentRing.rotation.x = t * 0.22;
    accentRing.rotation.y = -t * 0.18;

    // Subtle camera parallax
    camera.position.x = currentMouse.x * 0.55;
    camera.position.y = currentMouse.y * 0.4;
    camera.lookAt(0, 0, -2);

    renderer.render(scene, camera);
  }

  animate();
})();
