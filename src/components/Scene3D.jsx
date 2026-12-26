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

  return { sphere, torusKnot, tunnel, helix, colors };
}

function buildInnerFormations(count) {
  const coreSphere = new Float32Array(count * 3);
  const lissajous = new Float32Array(count * 3);
  const innerTunnel = new Float32Array(count * 3);
  const neuralRings = new Float32Array(count * 3);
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

  return { coreSphere, lissajous, innerTunnel, neuralRings, colors };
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

    const worldGroup = new THREE.Group();
    scene.add(worldGroup);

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

    const clock = new THREE.Clock();
    let rafId = 0;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      mouse.x += (targetMouse.x - mouse.x) * 0.055;
      mouse.y += (targetMouse.y - mouse.y) * 0.055;
      scroll += (targetScroll - scroll) * 0.06;

      const w1 = smoothstep(0.14, 0.36, scroll);
      const w2 = smoothstep(0.42, 0.62, scroll);
      const w3 = smoothstep(0.68, 0.88, scroll);
      const isWide = window.innerWidth > 900;
      const isPhone = window.innerWidth <= 640;
      const worldScale = isPhone ? 0.62 : isWide ? 1 : 0.74;
      const sizeScale = isPhone ? 0.78 : isWide ? 1 : 0.88;

      worldGroup.scale.setScalar(worldScale);

      // Morph outer cloud
      const outerAttr = outerGeo.attributes.position;
      const oArr = outerAttr.array;
      for (let i = 0; i < OUTER_COUNT * 3; i++) {
        let val = outerForm.sphere[i];
        val = val + (outerForm.torusKnot[i] - val) * w1;
        val = val + (outerForm.tunnel[i] - val) * w2;
        val = val + (outerForm.helix[i] - val) * w3;
        oArr[i] = val;
      }
      outerAttr.needsUpdate = true;

      // Morph inner core cloud
      const innerAttr = innerGeo.attributes.position;
      const iArr = innerAttr.array;
      for (let i = 0; i < INNER_COUNT * 3; i++) {
        let val = innerForm.coreSphere[i];
        val = val + (innerForm.lissajous[i] - val) * w1;
        val = val + (innerForm.innerTunnel[i] - val) * w2;
        val = val + (innerForm.neuralRings[i] - val) * w3;
        iArr[i] = val;
      }
      innerAttr.needsUpdate = true;

      // Dynamic camera choreography synced to scroll
      const baseZ = 9.2 - w1 * 1.1 - w2 * 2.4 + w3 * 2.8;
      camera.position.z = isPhone ? baseZ + 2.2 : isWide ? baseZ : baseZ + 1.6;
      camera.position.x = mouse.x * 0.65 * (1 - w3 * 0.6) + Math.sin(scroll * Math.PI * 2) * 1.1 * (1 - w3);
      camera.position.y = mouse.y * 0.45 * (1 - w3 * 0.6) + w2 * 0.2 - w3 * 0.25;
      camera.lookAt(0, 0, 0);

      // Outer world rotation — stays calm and upright on Experience/Certifications (w3)
      worldGroup.rotation.y = elapsed * 0.1 + scroll * Math.PI * 2.0 + mouse.x * 0.2 * (1 - w3 * 0.6);
      worldGroup.rotation.x =
        (Math.sin(elapsed * 0.2) * 0.08 + mouse.y * 0.15 + w1 * 0.42 - w2 * 0.34) * (1 - w3 * 0.9);

      // Inner core counter-rotates smoothly on Hero/About/Projects, stays strictly upright (no Z-tilt) on w3
      innerPoints.rotation.y = -elapsed * 0.28 - scroll * Math.PI * 1.2 * (1 - w3 * 0.5);
      innerPoints.rotation.z = (elapsed * 0.14 + w1 * 0.72) * (1 - w3);

      // Desktop: shift slightly right of center on Hero so the circular planet is visible clear of the portrait
      // Mobile/tablet: stay centered behind stacked content
      if (isWide) {
        worldGroup.position.x = (1 - smoothstep(0, 0.22, scroll)) * 0.35;
      } else {
        worldGroup.position.x = 0;
      }

      outerMat.size = (0.062 + w2 * 0.02 - w3 * 0.01) * sizeScale;
      outerMat.opacity = 0.88 - w3 * 0.28;
      innerMat.size = (0.056 + Math.sin(elapsed * 1.8) * 0.006 - w3 * 0.008) * sizeScale;
      innerMat.opacity = 0.9 - w3 * 0.42;

      stars.rotation.y = elapsed * 0.015;
      stars.rotation.x = mouse.y * 0.04;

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
