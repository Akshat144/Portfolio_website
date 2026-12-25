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

        // Keep full crisp 1080p frame un-zoomed so every crater & spark stays razor sharp
        const opacity = progress < 0.88 ? 0.9 : Math.max(0.38, 0.9 - ((progress - 0.88) / 0.12) * 0.52);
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
        className="asteroid-video-v6"
      />
    </div>
  );
}
