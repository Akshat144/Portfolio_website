import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { PROFILE } from '../data/portfolioData';

export default function Hero() {
  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const videoRef = useRef(null);
  const revealRef = useRef(null);
  const ringRef = useRef(null);
  const wordmarkRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(wordmarkRef.current, {
        y: 80,
        opacity: 0,
        duration: 1.05,
        ease: 'power4.out'
      });
      gsap.from(stageRef.current, {
        y: 50,
        opacity: 0,
        duration: 1.15,
        delay: 0.1,
        ease: 'power3.out'
      });
    }, sectionRef);

    const video = videoRef.current;
    let ready = false;
    let targetRatio = 0.08;
    let curRatio = 0.08;
    let rafId;

    const onLoaded = () => {
      ready = true;
      if (video) {
        video.pause();
        video.currentTime = 0;
      }
    };

    if (video) {
      if (video.readyState >= 1) onLoaded();
      else video.addEventListener('loadedmetadata', onLoaded);
    }

    const onMove = (e) => {
      const rect = sectionRef.current?.getBoundingClientRect();
      if (!rect) return;

      // Map horizontal pointer across hero -> scrub head-turn video seamlessly
      targetRatio = Math.max(0.02, Math.min(0.98, (e.clientX - rect.left) / rect.width));

      if (stageRef.current && revealRef.current && ringRef.current) {
        const sRect = stageRef.current.getBoundingClientRect();
        const px = e.clientX - sRect.left;
        const py = e.clientY - sRect.top;
        const inside =
          e.clientX >= sRect.left &&
          e.clientX <= sRect.right &&
          e.clientY >= sRect.top &&
          e.clientY <= sRect.bottom;

        revealRef.current.style.clipPath = inside
          ? `circle(105px at ${px}px ${py}px)`
          : `circle(0px at ${px}px ${py}px)`;
        revealRef.current.style.opacity = inside ? '1' : '0';

        ringRef.current.style.left = `${px}px`;
        ringRef.current.style.top = `${py}px`;
        ringRef.current.style.opacity = inside ? '1' : '0';
      }
    };

    const onLeave = () => {
      if (revealRef.current) {
        revealRef.current.style.opacity = '0';
        revealRef.current.style.clipPath = 'circle(0px at 50% 42%)';
      }
      if (ringRef.current) {
        ringRef.current.style.opacity = '0';
      }
    };

    const tick = () => {
      // Smoothly return head toward front/center as user begins scrolling out of hero
      const scrollNorm = Math.min(1, window.scrollY / Math.max(1, window.innerHeight * 0.5));
      const desired = targetRatio * (1 - scrollNorm) + 0.06 * scrollNorm;
      curRatio += (desired - curRatio) * 0.1;

      if (ready && video && video.duration > 0) {
        const targetTime = curRatio * Math.max(0, video.duration - 0.1);
        if (Math.abs(video.currentTime - targetTime) > 0.03 && !video.seeking) {
          video.currentTime = targetTime;
        }
      }

      if (wordmarkRef.current) {
        wordmarkRef.current.style.transform = `scaleY(1.16) translate3d(${((0.5 - curRatio) * 24).toFixed(1)}px, 0, 0)`;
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
    <section id="hero" ref={sectionRef} className="hero-section">
      {/* Tall squished AKSHAT wordmark behind masked helmet */}
      <div className="hero-wordmark-wrap">
        <h1 ref={wordmarkRef} className="squish-word hero-wordmark">
          {PROFILE.firstName}
        </h1>
      </div>

      {/* Full-helmet masked head-turn video + hover lens revealing real face ONLY inside the circle */}
      <div className="hero-video-stage" ref={stageRef}>
        <video
          ref={videoRef}
          src="./assets/hero-head.mp4"
          muted
          playsInline
          preload="auto"
          className="hero-head-video"
        />

        {/* Real face revealed ONLY inside circular hover lens over the mask */}
        <img
          ref={revealRef}
          src="./assets/hero-unmasked.jpg"
          alt="Akshat Agrawal revealed under mask"
          className="hero-unmask-layer"
        />

        <div ref={ringRef} className="hero-lens-ring-video" />
      </div>

      <div className="hero-meta-left">
        <span className="mono-label">01 // AI ENGINEER &amp; BUILDER</span>
        <p>
          Move across the screen to turn the helmet. Hover directly on the mask to reveal the face beneath.
        </p>
      </div>

      <div className="hero-meta-right">
        <span>{PROFILE.location}</span>
        <span className="green-coord">{PROFILE.coords}</span>
      </div>
    </section>
  );
}
