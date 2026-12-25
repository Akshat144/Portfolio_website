import { useEffect, useRef } from 'react';

export default function AsteroidBackdrop() {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let rafId;
    let smoothTime = 0;
    let ready = false;

    const onLoaded = () => {
      ready = true;
      video.pause();
      video.currentTime = 0;
    };

    if (video.readyState >= 1) onLoaded();
    else video.addEventListener('loadedmetadata', onLoaded);

    const tick = () => {
      if (ready && video.duration > 0) {
        const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
        const target = progress * Math.max(0, video.duration - 0.08);

        smoothTime += (target - smoothTime) * 0.14;
        if (Math.abs(video.currentTime - smoothTime) > 0.02 && !video.seeking) {
          video.currentTime = smoothTime;
        }

        // Subtle scale + atmospheric fade across page depth
        const scale = 1.04 + progress * 0.18;
        const opacity = progress < 0.85 ? 0.72 : Math.max(0.28, 0.72 - ((progress - 0.85) / 0.15) * 0.44);
        video.style.transform = `translate(-50%, -50%) scale(${scale.toFixed(3)})`;
        video.style.opacity = opacity.toFixed(3);
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      video.removeEventListener('loadedmetadata', onLoaded);
    };
  }, []);

  return (
    <div className="asteroid-stage" aria-hidden="true">
      <video
        ref={videoRef}
        src="./assets/bg-planet.mp4"
        muted
        playsInline
        preload="auto"
        className="asteroid-video"
      />
    </div>
  );
}
