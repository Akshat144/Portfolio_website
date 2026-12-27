import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const OUTER_COUNT = 3200;
const INNER_COUNT = 1100;

function smoothstep(edge0, edge1, x) {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

function buildOuterFormations(count) {
  const sphere = new Float32Array(count * 3);
  const torusKnot = new Float32Array(count * 3);
  const tunnel = new Float32Array(count * 3);
  const helix = new Float32Array(count * 3);
  const ribbon = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);

  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  const white = new THREE.Color('#e5e7eb');
  const crimson = new THREE.Color('#dc2626');
  const brightRed = new THREE.Color('#ef4444');
  const roseRed = new THREE.Color('#e11d48');
  const deepRed = new THREE.Color('#991b1b');
  const dimSlate = new THREE.Color('#52525b');
  const tmpColor = new THREE.Color();

  for (let i = 0; i < count; i++) {
    const i3 = i * 3;
    const t = i / count;

    // 1. Hero Formation: Outer Saturn Fibonacci Sphere + Multi-Band Tilted Ring
    if (i < count * 0.66) {
      const y = 1 - (i / (count * 0.66 - 1)) * 2;
      const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;
      const r = 2.75 + Math.sin(i * 0.13) * 0.08;
      sphere[i3] = Math.cos(theta) * radiusAtY * r;
      sphere[i3 + 1] = y * r;
      sphere[i3 + 2] = Math.sin(theta) * radiusAtY * r;
    } else {
      const ringAngle = (i / (count * 0.34)) * Math.PI * 2 * 5;
      const band = i % 3 === 0 ? 4.55 : i % 2 === 0 ? 4.05 : 3.6;
      const ringR = band + Math.sin(i * 1.7) * 0.28;
      sphere[i3] = Math.cos(ringAngle) * ringR;
      sphere[i3 + 1] = Math.sin(i * 0.9) * 0.16;
      sphere[i3 + 2] = Math.sin(ringAngle) * ringR;
    }

    // 2. About Formation: Sculptural 3D Torus Knot
    const u = t * Math.PI * 2 * 3;
    const p = 2;
    const q = 3;
    const kr = Math.cos(q * u) + 2.45;
    const spread = Math.sin(i * 12.9898) * 0.2;
    torusKnot[i3] = kr * Math.cos(p * u) * 1.28 + spread;
    torusKnot[i3 + 1] = kr * Math.sin(p * u) * 1.28 + Math.cos(i * 7.1) * 0.2;
    torusKnot[i3 + 2] = -Math.sin(q * u) * 1.55 + Math.sin(i * 3.3) * 0.22;

    // 3. Projects Formation: Hyperspace Cylinder Tunnel
    const tunAngle = i * 0.37;
    const tunRadius = 3.25 + (i % 6) * 0.36;
    const tunZ = (t - 0.5) * 17;
    tunnel[i3] = Math.cos(tunAngle) * tunRadius;
    tunnel[i3 + 1] = Math.sin(tunAngle) * tunRadius;
    tunnel[i3 + 2] = tunZ;

    // 4. Experience / Footer Formation: Upright Double Helix Spine
    const strand = i % 2 === 0 ? 0 : Math.PI;
    const hAngle = t * Math.PI * 6 + strand;
    const hRadius = i % 9 === 0 ? (t - 0.5) * 1.8 : 2.35;
    helix[i3] = Math.cos(hAngle) * hRadius;
    helix[i3 + 1] = (t - 0.5) * 9.8;
    helix[i3 + 2] = Math.sin(hAngle) * hRadius;

    // 5. Projects Formation: Dual Top & Bottom Horizontal Border Ribbon Streams
    const isTop = i % 2 === 0 ? 1 : -1;
    const rxFrac = ((i * 0.61803398875) % 1) * 2 - 1; // evenly distributed -1..1
    const rWave = Math.sin(rxFrac * Math.PI * 2.2 + isTop * 1.1) * 0.22;
    const rSpread = Math.sin(i * 12.9898) * 0.34;
    ribbon[i3] = rxFrac * 10.5;
    ribbon[i3 + 1] = isTop * 3.15 + rWave + rSpread;
    ribbon[i3 + 2] = Math.cos(i * 7.13) * 1.1;

    // Layered shades of red + crisp neutral white/slate
    if (i % 9 === 0) {
      tmpColor.copy(deepRed);
    } else if (i % 5 === 0) {
      tmpColor.copy(crimson);
    } else if (i % 7 === 0) {
      tmpColor.copy(roseRed);
    } else if (i % 11 === 0) {
      tmpColor.copy(brightRed);
    } else if (i % 3 === 0) {
      tmpColor.copy(dimSlate);
    } else {
      tmpColor.copy(white);
    }

    colors[i3] = tmpColor.r;
    colors[i3 + 1] = tmpColor.g;
    colors[i3 + 2] = tmpColor.b;
  }

  return { sphere, torusKnot, tunnel, helix, ribbon, colors };
}

function buildInnerFormations(count) {
  const coreSphere = new Float32Array(count * 3);
  const lissajous = new Float32Array(count * 3);
  const innerTunnel = new Float32Array(count * 3);
  const neuralRings = new Float32Array(count * 3);
  const innerRibbon = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);

  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  const brightRed = new THREE.Color('#ef4444');
  const roseRed = new THREE.Color('#f43f5e');
  const crimson = new THREE.Color('#dc2626');
  const deepRed = new THREE.Color('#991b1b');
  const white = new THREE.Color('#f4f4f5');
  const tmpColor = new THREE.Color();

  const ringTiers = 5;

  for (let i = 0; i < count; i++) {
    const i3 = i * 3;
    const t = i / count;

    // 1. Inner Core Sphere nested inside Saturn
    const y = 1 - (i / (count - 1)) * 2;
    const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = goldenAngle * i * 1.15;
    const r = i % 4 === 0 ? 1.55 : 1.15 + Math.sin(i * 0.27) * 0.1;
    coreSphere[i3] = Math.cos(theta) * radiusAtY * r;
    coreSphere[i3 + 1] = y * r;
    coreSphere[i3 + 2] = Math.sin(theta) * radiusAtY * r;

    // 2. Inner Tilted Lissajous Knot inside About Torus Knot
    const a = t * Math.PI * 2 * 4;
    lissajous[i3] = Math.sin(3 * a + Math.PI / 2) * 1.55;
    lissajous[i3 + 1] = Math.sin(2 * a) * 1.55;
    lissajous[i3 + 2] = Math.sin(5 * a) * 1.15;

    // 3. Narrower Inner Dot Vortex inside Projects Tunnel
    const va = i * 0.52;
    const vr = 1.45 + (i % 4) * 0.22;
    innerTunnel[i3] = Math.cos(va) * vr;
    innerTunnel[i3 + 1] = Math.sin(va) * vr;
    innerTunnel[i3 + 2] = (t - 0.5) * 14;

    // 4. Clean Upright Stacked Orbital Rings inside Experience Double Helix (no horizontal squiggle)
    const tier = i % ringTiers;
    const tierFrac = tier / (ringTiers - 1);
    const tierY = (tierFrac - 0.5) * 7.6;
    const tierR = 1.05 + Math.sin(tierFrac * Math.PI) * 0.72;
    const ra = (i / count) * Math.PI * 2 * ringTiers;
    neuralRings[i3] = Math.cos(ra) * tierR;
    neuralRings[i3 + 1] = tierY;
    neuralRings[i3 + 2] = Math.sin(ra) * tierR;

    // 5. Projects Formation: Fine Crimson Inner Streams along Top & Bottom Edges
    const iTop = i % 2 === 0 ? 1 : -1;
    const ixFrac = ((i * 0.38196601125) % 1) * 2 - 1;
    const iWave = Math.cos(ixFrac * Math.PI * 2.6 - iTop * 0.8) * 0.18;
    innerRibbon[i3] = ixFrac * 9.8;
    innerRibbon[i3 + 1] = iTop * 3.0 + iWave + Math.cos(i * 9.7) * 0.22;
    innerRibbon[i3 + 2] = Math.sin(i * 5.3) * 0.8;

    // Multi-shade crimson/ruby/rose glowing inner core palette (no yellow/gold)
    if (i % 3 === 0) {
      tmpColor.copy(brightRed);
    } else if (i % 5 === 0) {
      tmpColor.copy(deepRed);
    } else if (i % 4 === 0) {
      tmpColor.copy(roseRed);
    } else if (i % 2 === 0) {
      tmpColor.copy(crimson);
    } else {
      tmpColor.copy(white);
    }

    colors[i3] = tmpColor.r;
    colors[i3 + 1] = tmpColor.g;
    colors[i3 + 2] = tmpColor.b;
  }

  return { coreSphere, lissajous, innerTunnel, neuralRings, innerRibbon, colors };
}

export default function Scene3D() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance'
      });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x070708, 0.052);

    const camera = new THREE.PerspectiveCamera(
      48,
      window.innerWidth / window.innerHeight,
      0.1,
      60
    );
    camera.position.set(0, 0, 9.2);

    const tiltGroup = new THREE.Group();
    tiltGroup.rotation.order = 'ZYX';
    tiltGroup.rotation.x = THREE.MathUtils.degToRad(10);
    tiltGroup.rotation.z = THREE.MathUtils.degToRad(15);
    scene.add(tiltGroup);

    const worldGroup = new THREE.Group();
    tiltGroup.add(worldGroup);

    // Outer Morphing Particle Cloud (3,200 dots)
    const outerForm = buildOuterFormations(OUTER_COUNT);
    const outerPos = new Float32Array(outerForm.sphere);
    const outerGeo = new THREE.BufferGeometry();
    outerGeo.setAttribute('position', new THREE.BufferAttribute(outerPos, 3));
    outerGeo.setAttribute('color', new THREE.BufferAttribute(outerForm.colors, 3));

    const outerMat = new THREE.PointsMaterial({
      size: 0.062,
      vertexColors: true,
      transparent: true,
      opacity: 0.88,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const outerPoints = new THREE.Points(outerGeo, outerMat);
    worldGroup.add(outerPoints);

    // Inner Counter-Rotating Dotted Core (1,100 dots — layered crimson/ruby/rose)
    const innerForm = buildInnerFormations(INNER_COUNT);
    const innerPos = new Float32Array(innerForm.coreSphere);
    const innerGeo = new THREE.BufferGeometry();
    innerGeo.setAttribute('position', new THREE.BufferAttribute(innerPos, 3));
    innerGeo.setAttribute('color', new THREE.BufferAttribute(innerForm.colors, 3));

    const innerMat = new THREE.PointsMaterial({
      size: 0.056,
      vertexColors: true,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const innerPoints = new THREE.Points(innerGeo, innerMat);
    worldGroup.add(innerPoints);

    // Distant Ambient Starfield
    const starCount = 520;
    const starPos = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      starPos[i * 3] = (Math.random() - 0.5) * 34;
      starPos[i * 3 + 1] = (Math.random() - 0.5) * 26;
      starPos[i * 3 + 2] = -6 - Math.random() * 18;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
    const starMat = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 0.038,
      transparent: true,
      opacity: 0.36,
      depthWrite: false
    });
    const stars = new THREE.Points(starGeo, starMat);
    scene.add(stars);

    const targetMouse = { x: 0, y: 0 };
    const mouse = { x: 0, y: 0 };
    let targetScroll = 0;
    let scroll = 0;

    const updateScroll = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      targetScroll = Math.max(0, Math.min(1, window.scrollY / maxScroll));
    };

    const onPointerMove = (e) => {
      targetMouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      targetMouse.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      updateScroll();
    };

    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('resize', onResize);
    updateScroll();

    const startTime = performance.now();
    let prevTime = startTime;
    let rafId = 0;
    let ribbonW = 0;
    let prevScroll = scroll;
    let spinAngleY = 0;
    let innerSpinY = 0;
    let lockAngleY = null;
    let lockInnerAngleY = null;

    const tiltXRad = THREE.MathUtils.degToRad(10);
    const tiltZRad = THREE.MathUtils.degToRad(15);
    const minHeroPitchRad = THREE.MathUtils.degToRad(8);
    const maxHeroPitchRad = THREE.MathUtils.degToRad(30);

    let smoothRotY = 0;
    let smoothRotX = 0;
    let smoothInnerRotY = 0;
    let smoothInnerRotZ = 0;
    let smoothTiltX = tiltXRad;
    let smoothTiltZ = tiltZRad;
    let smoothCamX = 0;
    let smoothCamY = 0;
    let smoothCamZ = camera.position.z;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const now = performance.now();
      const dt = Math.min(0.05, Math.max(0.001, (now - prevTime) * 0.001));
      prevTime = now;
      const elapsed = (now - startTime) * 0.001;

      const mouseEase = 1 - Math.exp(-3.8 * dt);
      const scrollEase = 1 - Math.exp(-3.4 * dt);
      const ribbonEase = 1 - Math.exp(-2.8 * dt);
      const rotEase = 1 - Math.exp(-3.2 * dt);
      const camEase = 1 - Math.exp(-3.0 * dt);

      mouse.x += (targetMouse.x - mouse.x) * mouseEase;
      mouse.y += (targetMouse.y - mouse.y) * mouseEase;
      scroll += (targetScroll - scroll) * scrollEase;

      const dScroll = scroll - prevScroll;
      prevScroll = scroll;

      // Measure Hero + Shipped Projects scroll zones (including GSAP pin-spacer).
      // Strictly clamp morph to 0 at the top of the page / while viewing the Hero
      // so the initial state is ALWAYS the intact single tilted planet (10° X / 15° Z).
      let targetRibbon = 0;
      const scrollY = window.scrollY || 0;
      const projectsEl = document.getElementById('projects');
      const heroEl = document.getElementById('home');
      if (scrollY > 24 && projectsEl) {
        const pinHost = projectsEl.closest('.pin-spacer') || projectsEl;
        const rect = pinHost.getBoundingClientRect();
        const vh = window.innerHeight || 1;
        const heroPast = heroEl
          ? 1 - smoothstep(vh * 0.16, vh * 0.72, heroEl.getBoundingClientRect().bottom)
          : 1;
        const enterR = (1 - smoothstep(vh * 0.02, vh * 0.72, rect.top)) * heroPast;
        const exitR = smoothstep(-vh * 0.05, vh * 0.85, rect.bottom);
        targetRibbon = Math.max(0, Math.min(1, Math.min(enterR, exitR)));
      }
      ribbonW += (targetRibbon - ribbonW) * ribbonEase;
      if (scrollY <= 12 && ribbonW < 0.004) ribbonW = 0;

      const w1 = smoothstep(0.14, 0.36, scroll);
      const w2 = smoothstep(0.42, 0.62, scroll);
      const w3 = smoothstep(0.68, 0.88, scroll);
      const isWide = window.innerWidth > 900;
      const isPhone = window.innerWidth <= 640;
      const heroBoost = isWide ? (1 - smoothstep(0, 0.25, scroll)) * 0.22 : 0;
      const baseScale = isPhone ? 0.62 : isWide ? 1 + heroBoost : 0.74;
      const sizeScale = isPhone ? 0.78 : isWide ? 1 : 0.88;

      // Smoothly level scale to 1.0 when morphing into edge ribbons so top/bottom framing fits cleanly
      const activeScale = baseScale + (1 - baseScale) * ribbonW;
      worldGroup.scale.setScalar(activeScale);

      // Gentle clamped mouse parallax (keeps camera from dropping flat to the ring plane)
      const clampedMouseX = THREE.MathUtils.clamp(mouse.x, -0.85, 0.85);
      const clampedMouseY = THREE.MathUtils.clamp(mouse.y, -0.85, 0.85);

      const baseZ = 9.2 - w1 * 1.1 - w2 * 2.4 + w3 * 2.8;
      const normalZ = isPhone ? baseZ + 2.2 : isWide ? baseZ : baseZ + 1.6;
      const ribbonZ = isPhone ? 10.6 : 9.2;
      const targetCamZ = normalZ + (ribbonZ - normalZ) * ribbonW;
      const targetCamX =
        (clampedMouseX * 0.32 * (1 - w3 * 0.6) + Math.sin(scroll * Math.PI * 2) * 0.85 * (1 - w3)) *
        (1 - ribbonW);
      const targetCamY =
        (THREE.MathUtils.clamp(clampedMouseY * 0.42, -0.1, 0.42) * (1 - w3 * 0.6) +
          w2 * 0.16 -
          w3 * 0.2) *
        (1 - ribbonW);

      smoothCamZ += (targetCamZ - smoothCamZ) * camEase;
      smoothCamX += (targetCamX - smoothCamX) * camEase;
      smoothCamY += (targetCamY - smoothCamY) * camEase;
      camera.position.set(smoothCamX, smoothCamY, smoothCamZ);
      camera.lookAt(0, 0, 0);

      // Match ribbon vertical span cleanly to the viewport top/bottom edges
      const halfVisH = camera.position.z * Math.tan(THREE.MathUtils.degToRad(24));
      const ribbonYScale = (halfVisH * 0.82) / 3.15;
      const ribbonXScale = Math.max(0.55, Math.min(1.15, (halfVisH * camera.aspect * 1.08) / 10.0));

      // Morph outer cloud (with live flowing wave along the top/bottom borders when ribbonW > 0)
      const outerAttr = outerGeo.attributes.position;
      const oArr = outerAttr.array;
      for (let i = 0; i < OUTER_COUNT; i++) {
        const i3 = i * 3;
        let vx = outerForm.sphere[i3];
        let vy = outerForm.sphere[i3 + 1];
        let vz = outerForm.sphere[i3 + 2];

        vx = vx + (outerForm.torusKnot[i3] - vx) * w1;
        vy = vy + (outerForm.torusKnot[i3 + 1] - vy) * w1;
        vz = vz + (outerForm.torusKnot[i3 + 2] - vz) * w1;

        vx = vx + (outerForm.tunnel[i3] - vx) * w2;
        vy = vy + (outerForm.tunnel[i3 + 1] - vy) * w2;
        vz = vz + (outerForm.tunnel[i3 + 2] - vz) * w2;

        vx = vx + (outerForm.helix[i3] - vx) * w3;
        vy = vy + (outerForm.helix[i3 + 1] - vy) * w3;
        vz = vz + (outerForm.helix[i3 + 2] - vz) * w3;

        if (ribbonW > 0.001) {
          const rx = outerForm.ribbon[i3] * ribbonXScale;
          const wave = Math.sin(rx * 0.55 + elapsed * 0.95 + (i % 2 === 0 ? 0 : Math.PI)) * 0.16;
          const ry = outerForm.ribbon[i3 + 1] * ribbonYScale + wave;
          const rz = outerForm.ribbon[i3 + 2];
          vx += (rx - vx) * ribbonW;
          vy += (ry - vy) * ribbonW;
          vz += (rz - vz) * ribbonW;
        }

        oArr[i3] = vx;
        oArr[i3 + 1] = vy;
        oArr[i3 + 2] = vz;
      }
      outerAttr.needsUpdate = true;

      // Morph inner core cloud
      const innerAttr = innerGeo.attributes.position;
      const iArr = innerAttr.array;
      for (let i = 0; i < INNER_COUNT; i++) {
        const i3 = i * 3;
        let vx = innerForm.coreSphere[i3];
        let vy = innerForm.coreSphere[i3 + 1];
        let vz = innerForm.coreSphere[i3 + 2];

        vx = vx + (innerForm.lissajous[i3] - vx) * w1;
        vy = vy + (innerForm.lissajous[i3 + 1] - vy) * w1;
        vz = vz + (innerForm.lissajous[i3 + 2] - vz) * w1;

        vx = vx + (innerForm.innerTunnel[i3] - vx) * w2;
        vy = vy + (innerForm.innerTunnel[i3 + 1] - vy) * w2;
        vz = vz + (innerForm.innerTunnel[i3 + 2] - vz) * w2;

        vx = vx + (innerForm.neuralRings[i3] - vx) * w3;
        vy = vy + (innerForm.neuralRings[i3 + 1] - vy) * w3;
        vz = vz + (innerForm.neuralRings[i3 + 2] - vz) * w3;

        if (ribbonW > 0.001) {
          const rx = innerForm.innerRibbon[i3] * ribbonXScale;
          const wave = Math.cos(rx * 0.65 - elapsed * 1.15) * 0.14;
          const ry = innerForm.innerRibbon[i3 + 1] * ribbonYScale + wave;
          const rz = innerForm.innerRibbon[i3 + 2];
          vx += (rx - vx) * ribbonW;
          vy += (ry - vy) * ribbonW;
          vz += (rz - vz) * ribbonW;
        }

        iArr[i3] = vx;
        iArr[i3 + 1] = vy;
        iArr[i3 + 2] = vz;
      }
      innerAttr.needsUpdate = true;

      // Smoothly maintain 10° X / 15° Z tilt (clamped Z drift) outside Shipped Projects,
      // and level gently while framing Shipped Projects with top/bottom ribbons.
      const mouseRollZ = THREE.MathUtils.clamp(clampedMouseX * 0.04, -0.045, 0.045);
      const targetTiltX = tiltXRad * (1 - ribbonW);
      const targetTiltZ = THREE.MathUtils.clamp(
        tiltZRad + mouseRollZ * (1 - w3 * 0.6),
        THREE.MathUtils.degToRad(12),
        THREE.MathUtils.degToRad(18)
      ) * (1 - ribbonW);

      smoothTiltX += (targetTiltX - smoothTiltX) * ribbonEase;
      smoothTiltZ += (targetTiltZ - smoothTiltZ) * ribbonEase;
      tiltGroup.rotation.x = smoothTiltX;
      tiltGroup.rotation.z = smoothTiltZ;

      // Decoupled continuous spin with shortest-arc ribbon lock so entering/exiting
      // Shipped Projects NEVER whips or unwinds accumulated elapsed/scroll rotation.
      const freeWeight = 1 - smoothstep(0.0, 0.75, ribbonW);
      if (targetRibbon > 0.08) {
        if (lockAngleY === null) {
          lockAngleY = Math.round(spinAngleY / Math.PI) * Math.PI;
        }
        if (lockInnerAngleY === null) {
          lockInnerAngleY = Math.round(innerSpinY / Math.PI) * Math.PI;
        }
      } else if (targetRibbon < 0.04 && ribbonW < 0.04) {
        lockAngleY = null;
        lockInnerAngleY = null;
      }

      const lockEase = 1 - Math.exp(-2.2 * dt);
      if (lockAngleY === null) {
        spinAngleY += (dt * 0.09 + dScroll * Math.PI * 0.55) * freeWeight;
      } else {
        spinAngleY += (lockAngleY - spinAngleY) * lockEase;
      }
      if (lockInnerAngleY === null) {
        innerSpinY -= (dt * 0.07 + dScroll * Math.PI * 0.2) * freeWeight;
      } else {
        innerSpinY += (lockInnerAngleY - innerSpinY) * lockEase;
      }

      const targetRotY =
        spinAngleY + clampedMouseX * 0.12 * (1 - w3 * 0.6) * freeWeight;

      // Restrict X pitch so the Saturn ring stays clearly tilted and never flattens edge-on
      const idleBobX = Math.sin(elapsed * 0.2) * 0.026;
      const mousePitchX = THREE.MathUtils.clamp(
        clampedMouseY >= 0 ? clampedMouseY * 0.24 : clampedMouseY * 0.05,
        -0.032,
        0.24
      );
      const scrollPitchX = w1 * 0.26 - w2 * 0.14;
      const camPitchRad = Math.atan2(smoothCamY, Math.max(1, smoothCamZ));
      const heroSafeMinExtraX = minHeroPitchRad - tiltXRad - camPitchRad;
      const heroSafeMaxExtraX = maxHeroPitchRad - tiltXRad - camPitchRad;
      const rawExtraX = idleBobX + mousePitchX;
      const clampedHeroExtraX = THREE.MathUtils.clamp(
        rawExtraX,
        heroSafeMinExtraX,
        heroSafeMaxExtraX
      );
      const targetRotX =
        (clampedHeroExtraX * (1 - w1) + (rawExtraX + scrollPitchX) * w1) *
        (1 - w3 * 0.85) *
        (1 - ribbonW);

      smoothRotY += (targetRotY - smoothRotY) * rotEase;
      smoothRotX += (targetRotX - smoothRotX) * rotEase;
      worldGroup.rotation.y = smoothRotY;
      worldGroup.rotation.x = smoothRotX;

      // Inner core rotates calmly outside Shipped Projects and settles smoothly along ribbons
      const targetInnerZ =
        (Math.sin(elapsed * 0.12) * 0.05 + w1 * 0.14) * (1 - w3) * (1 - ribbonW);
      smoothInnerRotY += (innerSpinY - smoothInnerRotY) * rotEase;
      smoothInnerRotZ += (targetInnerZ - smoothInnerRotZ) * rotEase;
      innerPoints.rotation.y = smoothInnerRotY;
      innerPoints.rotation.z = smoothInnerRotZ;

      // Center the 3D planet cleanly behind the centered editorial Hero portrait cutout
      // and lift it upward in the Hero section before settling back to center on scroll
      worldGroup.position.x = 0;
      const heroLift =
        (1 - smoothstep(0, 0.22, scroll)) * (isPhone ? 0.85 : isWide ? 0.14 : 0.72);
      tiltGroup.position.y = heroLift * (1 - ribbonW);

      // Keep particles continuously visible (zero fade-out)
      outerMat.size = (0.062 + w2 * 0.02 - w3 * 0.01) * sizeScale;
      outerMat.opacity = 0.88 - w3 * 0.28;
      innerMat.size = (0.056 + Math.sin(elapsed * 1.8) * 0.006 - w3 * 0.008) * sizeScale;
      innerMat.opacity = 0.9 - w3 * 0.42;
      starMat.opacity = 0.36;

      stars.rotation.y = elapsed * 0.015;
      stars.rotation.x = clampedMouseY * 0.03;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      outerGeo.dispose();
      outerMat.dispose();
      innerGeo.dispose();
      innerMat.dispose();
      starGeo.dispose();
      starMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={containerRef} className="scene3d-canvas" aria-hidden="true" />;
}
