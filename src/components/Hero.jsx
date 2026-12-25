import { useEffect, useRef } from 'react';
import { PROFILE } from '../data/portfolioData';

export default function Hero() {
  const sectionRef = useRef(null);
  const videoRef = useRef(null);
  const revealRef = useRef(null);
  const ringRef = useRef(null);
  const wordmarkRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    let ready = false;
    // Monotonic 5.2s clip: 0.0s = LEFT, 2.6s = CENTER, 5.2s = RIGHT
    let targetRatio = 0.5;
    let curRatio = 0.5;
    let rafId;

    const onLoaded = () => {
      ready = true;
      if (video) {
        video.pause();
        video.currentTime = Math.max(0, video.duration * 0.5);
      }
    };

    if (video) {
      if (video.readyState >= 1) onLoaded();
      else video.addEventListener('loadedmetadata', onLoaded);
    }

    const onMove = (e) => {
      const rect = sectionRef.current?.getBoundingClientRect();
      if (!rect) return;

      // Pure linear left (0) -> center (0.5) -> right (1) with zero jumps or spinning!
      targetRatio = Math.max(0.02, Math.min(0.98, (e.clientX - rect.left) / rect.width));

      if (revealRef.current && ringRef.current) {
        const px = e.clientX - rect.left;
        const py = e.clientY - rect.top;
        const cx = rect.width * 0.5;
        const cy = rect.height * 0.56;
        const dist = Math.hypot(px - cx, py - cy);
        const nearFace = dist < Math.min(rect.width * 0.24, 230);

        revealRef.current.style.clipPath = nearFace
          ? `circle(86px at ${px}px ${py}px)`
          : `circle(0px at ${px}px ${py}px)`;
        revealRef.current.style.opacity = nearFace ? '1' : '0';

        ringRef.current.style.left = `${px}px`;
        ringRef.current.style.top = `${py}px`;
        ringRef.current.style.opacity = nearFace ? '1' : '0';
      }
    };

    const onLeave = () => {
      targetRatio = 0.5;
      if (revealRef.current) {
        revealRef.current.style.opacity = '0';
        revealRef.current.style.clipPath = 'circle(0px at 50% 50%)';
      }
      if (ringRef.current) ringRef.current.style.opacity = '0';
    };

    const tick = () => {
      const scrollNorm = Math.min(1, window.scrollY / Math.max(1, window.innerHeight * 0.85));

      // Smoothly return helmet to CENTER as user scrolls down into Story handoff
      const desired = targetRatio * (1 - scrollNorm) + 0.5 * scrollNorm;
      curRatio += (desired - curRatio) * 0.08;

      if (ready && video && video.duration > 0) {
        const targetTime = curRatio * Math.max(0, video.duration - 0.06);
        if (Math.abs(video.currentTime - targetTime) > 0.025 && !video.seeking) {
          video.currentTime = targetTime;
        }
      }

      // Seamless handoff transform: helmet stays IN FRONT of AKSHAT, then grows & glides down into Story
      if (video) {
        const scale = 1 + scrollNorm * 0.36;
        const ty = scrollNorm * 140;
        const opacity = Math.max(0, 1 - Math.max(0, (scrollNorm - 0.55) / 0.45));
        video.style.transform = `translate3d(0, ${ty.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
        video.style.opacity = opacity.toFixed(3);
      }

      // AKSHAT wordmark stays BEHIND helmet and fades upward slightly on scroll
      if (wordmarkRef.current) {
        const tx = (0.5 - curRatio) * 20;
        const wy = -scrollNorm * 70;
        const wOp = Math.max(0, 1 - scrollNorm * 1.2);
        wordmarkRef.current.style.transform = `scaleY(1.12) translate3d(${tx.toFixed(1)}px, ${wy.toFixed(1)}px, 0)`;
        wordmarkRef.current.style.opacity = wOp.toFixed(3);
      }

      rafId = requestAnimationFrame(tick);
    };

    const sectionEl = sectionRef.current;
    window.addEventListener('mousemove', onMove, { passive: true });
    sectionEl?.addEventListener('mouseleave', onLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMove);
      sectionEl?.removeEventListener('mouseleave', onLeave);
      video?.removeEventListener('loadedmetadata', onLoaded);
    };
  }, []);

  return (
    <section id="hero" ref={sectionRef} className="hero-section-v4">
      {/* Layer 1: AKSHAT wordmark BEHIND the transparent hero helmet (z-index: 2) */}
      <div className="hero-wordmark-wrap-v4">
        <h1 ref={wordmarkRef} className="squish-word hero-wordmark-v4">
          {PROFILE.firstName}
        </h1>
      </div>

      {/* Layer 2: TRUE transparent-alpha VP9 WebM helmet IN FRONT of AKSHAT (z-index: 5) */}
      <video
        ref={videoRef}
        src="./assets/hero-head.webm"
        muted
        playsInline
        preload="auto"
        className="hero-head-video-v4"
      />

      {/* Layer 3: Real Akshat face revealed ONLY inside circular hover lens over mask (z-index: 6) */}
      <img
        ref={revealRef}
        src="./assets/hero-unmasked.jpg"
        alt="Akshat Agrawal revealed under mask"
        className="hero-unmask-layer-v4"
      />
      <div ref={ringRef} className="hero-lens-ring-v4" />

      <div className="hero-meta-left">
        <span className="mono-label">01 // AI ENGINEER &amp; BUILDER</span>
        <p>Move cursor left or right to turn smoothly. Hover over the mask to reveal the face.</p>
      </div>

      <div className="hero-meta-right">
        <span>{PROFILE.location}</span>
        <span className="green-coord">{PROFILE.coords}</span>
      </div>
    </section>
  );
}
