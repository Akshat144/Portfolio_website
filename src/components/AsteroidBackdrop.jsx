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

        // Clean zoomed-out cinema framing (keeps 1080p planet crisp, never overly zoomed)
        const scale = 1.0 + progress * 0.05;
        const opacity = progress < 0.85 ? 0.82 : Math.max(0.32, 0.82 - ((progress - 0.85) / 0.15) * 0.5);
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
        className="asteroid-video-hd"
      />
    </div>
  );
}
