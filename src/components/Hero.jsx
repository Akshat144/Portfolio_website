import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { PROFILE } from '../data/portfolioData';

export default function Hero() {
  const sectionRef = useRef(null);
  const videoRef = useRef(null);
  const revealRef = useRef(null);
  const ringRef = useRef(null);
  const wordmarkRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(wordmarkRef.current, {
        y: 60,
        opacity: 0,
        duration: 1.0,
        ease: 'power4.out'
      });
      gsap.from(videoRef.current, {
        y: 40,
        opacity: 0,
        duration: 1.1,
        delay: 0.1,
        ease: 'power3.out'
      });
    }, sectionRef);

    const video = videoRef.current;
    let ready = false;
    let targetTime = 0.6;
    let curTime = 0.6;
    let mouseXNorm = 0;
    let rafId;

    const onLoaded = () => {
      ready = true;
      if (video) {
        video.pause();
        video.currentTime = 0.6;
      }
    };

    if (video) {
      if (video.readyState >= 1) onLoaded();
      else video.addEventListener('loadedmetadata', onLoaded);
    }

    const onMove = (e) => {
      const rect = sectionRef.current?.getBoundingClientRect();
      if (!rect) return;

      const nx = Math.max(-1, Math.min(1, ((e.clientX - rect.width / 2) / (rect.width * 0.45))));
      const ny = Math.max(-1, Math.min(1, ((e.clientY - rect.height / 2) / (rect.height * 0.45))));
      mouseXNorm = nx;

      // Exact verified timestamp map from hero-head.mp4:
      // center: ~0.6s | right: ~2.6s | down: ~5.4s | left: ~8.8s | up: ~13.5s
      if (Math.abs(ny) > 0.55 && Math.abs(nx) < 0.45) {
        targetTime = ny > 0 ? 5.4 : 13.5;
      } else if (nx >= 0.08) {
        targetTime = 0.8 + nx * 2.1; // 0.8s -> 2.9s (turns right)
      } else if (nx <= -0.08) {
        targetTime = 7.2 + Math.abs(nx) * 2.4; // 7.2s -> 9.6s (turns left)
      } else {
        targetTime = 0.6; // dead center
      }

      if (revealRef.current && ringRef.current) {
        const px = e.clientX - rect.left;
        const py = e.clientY - rect.top;
        const cx = rect.width * 0.5;
        const cy = rect.height * 0.54;
        const dist = Math.hypot(px - cx, py - cy);
        const nearFace = dist < Math.min(rect.width * 0.28, 280);

        revealRef.current.style.clipPath = nearFace
          ? `circle(88px at ${px}px ${py}px)`
          : `circle(0px at ${px}px ${py}px)`;
        revealRef.current.style.opacity = nearFace ? '1' : '0';

        ringRef.current.style.left = `${px}px`;
        ringRef.current.style.top = `${py}px`;
        ringRef.current.style.opacity = nearFace ? '1' : '0';
      }
    };

    const onLeave = () => {
      if (revealRef.current) {
        revealRef.current.style.opacity = '0';
        revealRef.current.style.clipPath = 'circle(0px at 50% 50%)';
      }
      if (ringRef.current) ringRef.current.style.opacity = '0';
    };

    const tick = () => {
      const scrollNorm = Math.min(1, window.scrollY / Math.max(1, window.innerHeight * 0.55));
      const desired = targetTime * (1 - scrollNorm) + 0.6 * scrollNorm;
      curTime += (desired - curTime) * 0.12;

      if (ready && video && video.duration > 0) {
        const clamped = Math.max(0, Math.min(video.duration - 0.1, curTime));
        if (Math.abs(video.currentTime - clamped) > 0.04 && !video.seeking) {
          video.currentTime = clamped;
        }
      }

      if (wordmarkRef.current) {
        wordmarkRef.current.style.transform = `scaleY(1.12) translate3d(${(-mouseXNorm * 12).toFixed(1)}px, 0, 0)`;
      }

      rafId = requestAnimationFrame(tick);
    };

    const sectionEl = sectionRef.current;
    window.addEventListener('mousemove', onMove, { passive: true });
    sectionEl?.addEventListener('mouseleave', onLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      ctx.revert();
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMove);
      sectionEl?.removeEventListener('mouseleave', onLeave);
      video?.removeEventListener('loadedmetadata', onLoaded);
    };
  }, []);

  return (
    <section id="hero" ref={sectionRef} className="hero-section-v3">
      {/* Tall squished AKSHAT wordmark */}
      <div className="hero-wordmark-wrap-v3">
        <h1 ref={wordmarkRef} className="squish-word hero-wordmark-v3">
          {PROFILE.firstName}
        </h1>
      </div>

      {/* Direct sibling video with pure #000 bg + mix-blend-mode: lighten (NO dark box, NO watermark!) */}
      <video
        ref={videoRef}
        src="./assets/hero-head.mp4"
        muted
        playsInline
        preload="auto"
        className="hero-head-video-v3"
      />

      {/* Real Akshat face revealed ONLY inside circular hover lens over the mask */}
      <img
        ref={revealRef}
        src="./assets/hero-unmasked.jpg"
        alt="Akshat Agrawal revealed under mask"
        className="hero-unmask-layer-v3"
      />
      <div ref={ringRef} className="hero-lens-ring-v3" />

      <div className="hero-meta-left">
        <span className="mono-label">01 // AI ENGINEER &amp; BUILDER</span>
        <p>Move cursor to turn the helmet. Hover directly over the mask to reveal the face beneath.</p>
      </div>

      <div className="hero-meta-right">
        <span>{PROFILE.location}</span>
        <span className="green-coord">{PROFILE.coords}</span>
      </div>
    </section>
  );
}
