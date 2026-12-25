import { useEffect, useRef } from 'react';
import { PROFILE } from '../data/portfolioData';

export default function Hero() {
  const sectionRef = useRef(null);
  const videoRef = useRef(null);
  const revealWrapRef = useRef(null);
  const ringRef = useRef(null);
  const wordmarkRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    let ready = false;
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

      targetRatio = Math.max(0.02, Math.min(0.98, (e.clientX - rect.left) / rect.width));

      if (revealWrapRef.current && ringRef.current) {
        const px = e.clientX - rect.left;
        const py = e.clientY - rect.top;
        const cx = rect.width * 0.5;
        const cy = rect.height * 0.56;
        const dist = Math.hypot(px - cx, py - cy);
        const nearFace = dist < Math.min(rect.width * 0.25, 240);

        revealWrapRef.current.style.clipPath = nearFace
          ? `circle(40px at ${px}px ${py}px)`
          : `circle(0px at ${px}px ${py}px)`;
        revealWrapRef.current.style.opacity = nearFace ? '1' : '0';

        ringRef.current.style.left = `${px}px`;
        ringRef.current.style.top = `${py}px`;
        ringRef.current.style.opacity = nearFace ? '1' : '0';
      }
    };

    const onLeave = () => {
      targetRatio = 0.5;
      if (revealWrapRef.current) {
        revealWrapRef.current.style.opacity = '0';
        revealWrapRef.current.style.clipPath = 'circle(0px at 50% 50%)';
      }
      if (ringRef.current) ringRef.current.style.opacity = '0';
    };

    const tick = () => {
      const scrollNorm = Math.min(1, window.scrollY / Math.max(1, window.innerHeight * 0.85));
      const desired = targetRatio * (1 - scrollNorm) + 0.5 * scrollNorm;
      curRatio += (desired - curRatio) * 0.09;

      if (ready && video && video.duration > 0) {
        const targetTime = curRatio * Math.max(0, video.duration - 0.06);
        if (Math.abs(video.currentTime - targetTime) > 0.025 && !video.seeking) {
          video.currentTime = targetTime;
        }
      }

      if (video) {
        const scale = 1 + scrollNorm * 0.22;
        const ty = scrollNorm * 80;
        const opacity = Math.max(0, 1 - Math.max(0, (scrollNorm - 0.62) / 0.38));
        video.style.transform = `translate3d(0, ${ty.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
        video.style.opacity = opacity.toFixed(3);
      }

      if (wordmarkRef.current) {
        const tx = (0.5 - curRatio) * 18;
        const wy = -scrollNorm * 60;
        const wOp = Math.max(0, 1 - scrollNorm * 1.15);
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
    <section id="hero" ref={sectionRef} className="hero-section-v6">
      {/* AKSHAT sits BEHIND the solid transparent-alpha robot */}
      <div className="hero-wordmark-wrap-v6">
        <h1 ref={wordmarkRef} className="squish-word hero-wordmark-v6">
          {PROFILE.firstName}
        </h1>
      </div>

      {/* SOLID armor + TRUE alpha-channel WebM: sits cleanly IN FRONT of AKSHAT with zero black box! */}
      <video
        ref={videoRef}
        src="./assets/hero-head.webm"
        muted
        playsInline
        preload="auto"
        className="hero-head-video-v7"
      />

      {/* Full-section hover unmask lens */}
      <div ref={revealWrapRef} className="hero-unmask-wrap-v5">
        <img
          src="./assets/hero-unmasked.jpg"
          alt="Akshat Agrawal revealed under mask"
          className="hero-unmask-img-v5"
        />
      </div>
      <div ref={ringRef} className="hero-lens-ring-v4" />

      <div className="hero-meta-left">
        <span className="mono-label">01 // AI ENGINEER &amp; BUILDER</span>
        <p>Move left or right to turn the helmet. Hover over the mask to reveal the face beneath.</p>
      </div>

      <div className="hero-meta-right">
        <span>{PROFILE.location}</span>
        <span className="green-coord">{PROFILE.coords}</span>
      </div>
    </section>
  );
}
