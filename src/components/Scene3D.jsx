import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const PARTICLE_COUNT = 2200;

function smoothstep(edge0, edge1, x) {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

function buildFormations(count) {
  const sphere = new Float32Array(count * 3);
  const torusKnot = new Float32Array(count * 3);
  const tunnel = new Float32Array(count * 3);
  const helix = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);

  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  const white = new THREE.Color('#e5e7eb');
  const crimson = new THREE.Color('#dc2626');
  const brightRed = new THREE.Color('#f43f5e');
  const dimSlate = new THREE.Color('#52525b');
  const tmpColor = new THREE.Color();

  for (let i = 0; i < count; i++) {
    const i3 = i * 3;
    const t = i / count;

    // 1. Hero Formation: Fibonacci Geodesic Sphere + Outer Orbital Ring
    if (i < count * 0.72) {
      const y = 1 - (i / (count * 0.72 - 1)) * 2;
      const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;
      const r = 2.65 + Math.sin(i * 0.13) * 0.08;
      sphere[i3] = Math.cos(theta) * radiusAtY * r;
      sphere[i3 + 1] = y * r;
      sphere[i3 + 2] = Math.sin(theta) * radiusAtY * r;
    } else {
      const ringAngle = (i / (count * 0.28)) * Math.PI * 2 * 3;
      const ringR = 4.1 + (Math.sin(i * 1.7) * 0.45);
      sphere[i3] = Math.cos(ringAngle) * ringR;
      sphere[i3 + 1] = Math.sin(i * 0.9) * 0.22;
      sphere[i3 + 2] = Math.sin(ringAngle) * ringR;
    }

    // 2. About Formation: Sculptural 3D Torus Knot
    const u = t * Math.PI * 2 * 3;
    const p = 2;
    const q = 3;
    const kr = Math.cos(q * u) + 2.35;
    const spread = (Math.sin(i * 12.9898) * 0.18);
    torusKnot[i3] = kr * Math.cos(p * u) * 1.28 + spread;
    torusKnot[i3 + 1] = kr * Math.sin(p * u) * 1.28 + Math.cos(i * 7.1) * 0.18;
    torusKnot[i3 + 2] = -Math.sin(q * u) * 1.5 + Math.sin(i * 3.3) * 0.2;

    // 3. Projects Formation: Hyperspace Cylinder Tunnel
    const tunAngle = i * 0.37;
    const tunRadius = 3.2 + (i % 5) * 0.38;
    const tunZ = (t - 0.5) * 16;
    tunnel[i3] = Math.cos(tunAngle) * tunRadius;
    tunnel[i3 + 1] = Math.sin(tunAngle) * tunRadius;
    tunnel[i3 + 2] = tunZ;

    // 4. Experience / Footer Formation: Rotating Double Helix Spine
    const strand = i % 2 === 0 ? 0 : Math.PI;
    const hAngle = t * Math.PI * 6 + strand;
    const hRadius = i % 9 === 0 ? (t - 0.5) * 2.2 : 2.35;
    helix[i3] = Math.cos(hAngle) * hRadius;
    helix[i3 + 1] = (t - 0.5) * 9.5;
    helix[i3 + 2] = Math.sin(hAngle) * hRadius;

    // Palette: mostly crisp white/slate with ~24% crimson signal nodes
    if (i % 5 === 0) {
      tmpColor.copy(crimson);
    } else if (i % 13 === 0) {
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
    scene.fog = new THREE.FogExp2(0x070708, 0.055);

    const camera = new THREE.PerspectiveCamera(
      48,
      window.innerWidth / window.innerHeight,
      0.1,
      60
    );
    camera.position.set(0, 0, 9.2);

    const worldGroup = new THREE.Group();
    scene.add(worldGroup);

    // Morphing Particle Cloud
    const formations = buildFormations(PARTICLE_COUNT);
    const currentPos = new Float32Array(formations.sphere);
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(currentPos, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(formations.colors, 3));

    const particleMat = new THREE.PointsMaterial({
      size: 0.068,
      vertexColors: true,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });

    const points = new THREE.Points(geo, particleMat);
    worldGroup.add(points);

    // Subtle Distant Ambient Starfield
    const starCount = 450;
    const starPos = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      starPos[i * 3] = (Math.random() - 0.5) * 32;
      starPos[i * 3 + 1] = (Math.random() - 0.5) * 24;
      starPos[i * 3 + 2] = -6 - Math.random() * 18;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
    const starMat = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 0.04,
      transparent: true,
      opacity: 0.35,
      depthWrite: false
    });
    const stars = new THREE.Points(starGeo, starMat);
    scene.add(stars);

    // State tracking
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

      // Smooth damped interpolation
      mouse.x += (targetMouse.x - mouse.x) * 0.055;
      mouse.y += (targetMouse.y - mouse.y) * 0.055;
      scroll += (targetScroll - scroll) * 0.06;

      // Compute blend weights across 4 formations
      const w1 = smoothstep(0.14, 0.36, scroll); // sphere -> torusKnot
      const w2 = smoothstep(0.42, 0.62, scroll); // torusKnot -> tunnel
      const w3 = smoothstep(0.68, 0.88, scroll); // tunnel -> helix

      const posAttr = geo.attributes.position;
      const arr = posAttr.array;

      for (let i = 0; i < PARTICLE_COUNT * 3; i++) {
        let val = formations.sphere[i];
        val = val + (formations.torusKnot[i] - val) * w1;
        val = val + (formations.tunnel[i] - val) * w2;
        val = val + (formations.helix[i] - val) * w3;
        arr[i] = val;
      }
      posAttr.needsUpdate = true;

      // Dynamic camera choreography synced to scroll
      const baseZ = 9.2 - w1 * 1.1 - w2 * 2.4 + w3 * 2.6;
      camera.position.z = baseZ;
      camera.position.x = mouse.x * 0.85 + Math.sin(scroll * Math.PI * 2) * 1.35;
      camera.position.y = mouse.y * 0.55 + (w2 * 0.25) - (w3 * 0.4);
      camera.lookAt(0, 0, 0);

      // Rotate entire world smoothly with time + scroll + pointer
      worldGroup.rotation.y = elapsed * 0.1 + scroll * Math.PI * 2.2 + mouse.x * 0.22;
      worldGroup.rotation.x = Math.sin(elapsed * 0.2) * 0.08 + mouse.y * 0.16 + w1 * 0.45 - w2 * 0.35;

      // Shift geometry horizontally on Hero slightly right so left headline stays razor-sharp
      const heroShiftX = (1 - smoothstep(0, 0.22, scroll)) * 2.25;
      worldGroup.position.x = heroShiftX;

      particleMat.size = 0.068 + w2 * 0.025;

      // Gentle ambient star drift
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
      geo.dispose();
      particleMat.dispose();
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
