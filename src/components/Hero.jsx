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

      const nx = Math.max(-1, Math.min(1, (e.clientX - (rect.left + rect.width / 2)) / (rect.width * 0.45)));
      const ny = Math.max(-1, Math.min(1, (e.clientY - (rect.top + rect.height * 0.52)) / (rect.height * 0.45)));

      // Freeze head rotation when pointer is on face or shoulders — only move when cursor leaves!
      const onFaceOrShoulders = Math.abs(nx) < 0.26 && ny > -0.35;
      if (!onFaceOrShoulders) {
        targetRatio = Math.max(0.02, Math.min(0.98, (e.clientX - rect.left) / rect.width));
      }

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
      if (revealWrapRef.current) {
        revealWrapRef.current.style.opacity = '0';
        revealWrapRef.current.style.clipPath = 'circle(0px at 50% 50%)';
      }
      if (ringRef.current) ringRef.current.style.opacity = '0';
    };

    const tick = () => {
      const vh = Math.max(1, window.innerHeight);
      const scrollNorm = Math.min(1, window.scrollY / (vh * 0.85));

      // Return head smoothly toward center as user begins scrolling down to Story handoff
      const desired = targetRatio * (1 - scrollNorm) + 0.5 * scrollNorm;
      curRatio += (desired - curRatio) * 0.08;

      if (ready && video && video.duration > 0) {
        const targetTime = curRatio * Math.max(0, video.duration - 0.06);
        if (Math.abs(video.currentTime - targetTime) > 0.025 && !video.seeking) {
          video.currentTime = targetTime;
        }
      }

      // Clean single-character handoff: Hero bot fades cleanly OUT before Story bot takes over
      if (video) {
        const scale = 1 + scrollNorm * 0.18;
        const ty = scrollNorm * 64;
        const opacity = Math.max(0, 1 - Math.max(0, (scrollNorm - 0.45) / 0.42));
        video.style.transform = `translate3d(0, ${ty.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
        video.style.opacity = opacity.toFixed(3);
      }

      if (wordmarkRef.current) {
        const tx = (0.5 - curRatio) * 16;
        const wy = -scrollNorm * 60;
        const wOp = Math.max(0, 1 - scrollNorm * 1.25);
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
      <div className="hero-wordmark-wrap-v6">
        <h1 ref={wordmarkRef} className="squish-word hero-wordmark-v6">
          {PROFILE.firstName}
        </h1>
      </div>

      <video
        ref={videoRef}
        src="./assets/hero-head.webm"
        muted
        playsInline
        preload="auto"
        className="hero-head-video-v7"
      />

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
        <p>Move cursor away from the face to turn. Hover directly on the mask to reveal.</p>
      </div>

      <div className="hero-meta-right">
        <span>{PROFILE.location}</span>
        <span className="green-coord">{PROFILE.coords}</span>
      </div>
    </section>
  );
}
