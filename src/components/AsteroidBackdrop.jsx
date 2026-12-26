import { useEffect, useRef } from 'react';

export default function AsteroidBackdrop() {
  const heroLoopRef = useRef(null);
  const planetRef = useRef(null);

  useEffect(() => {
    const planet = planetRef.current;
    if (!planet) return;

    let rafId;
    let smoothTime = 0;
    let ready = false;

    const onLoaded = () => {
      ready = true;
      planet.pause();
      planet.currentTime = 0;
    };

    if (planet.readyState >= 1) onLoaded();
    else planet.addEventListener('loadedmetadata', onLoaded);

    const tick = () => {
      const vh = Math.max(1, window.innerHeight);
      const scrollY = window.scrollY;

      // Crossfade smoothly from looping hero planet (1.mp4) -> scroll-scrubbed exploding planet
      const blend = Math.min(1, Math.max(0, (scrollY - vh * 0.35) / (vh * 0.65)));

      if (heroLoopRef.current) {
        heroLoopRef.current.style.opacity = ((1 - blend) * 0.92).toFixed(3);
      }

      if (ready && planet.duration > 0) {
        const storyStart = vh * 0.55;
        const maxScroll = Math.max(1, document.documentElement.scrollHeight - vh - storyStart);
        const progress = Math.min(1, Math.max(0, (scrollY - storyStart) / maxScroll));
        const target = progress * Math.max(0, planet.duration - 0.08);

        smoothTime += (target - smoothTime) * 0.14;
        if (Math.abs(planet.currentTime - smoothTime) > 0.02 && !planet.seeking) {
          planet.currentTime = smoothTime;
        }

        const pOp = progress < 0.88 ? blend * 0.9 : Math.max(0.35, blend * (0.9 - ((progress - 0.88) / 0.12) * 0.5));
        planet.style.opacity = pOp.toFixed(3);
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      planet.removeEventListener('loadedmetadata', onLoaded);
    };
  }, []);

  return (
    <div className="asteroid-stage" aria-hidden="true">
      {/* Continuously looping calm orbiting planet (ref/1.mp4) when Hero is active */}
      <video
        ref={heroLoopRef}
        src="./assets/hero-bg-loop.mp4"
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        className="asteroid-video-v6"
      />
      {/* Scroll-scrubbed exploding planet takes over smoothly as you scroll past Hero */}
      <video
        ref={planetRef}
        src="./assets/bg-planet.mp4"
        muted
        playsInline
        preload="auto"
        className="asteroid-video-v6"
        style={{ opacity: 0 }}
      />
    </div>
  );
}
