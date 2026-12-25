import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { PROFILE } from '../data/portfolioData';

export default function Hero() {
  const sectionRef = useRef(null);
  const portraitRef = useRef(null);
  const wordmarkRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(wordmarkRef.current, {
        y: 80,
        opacity: 0,
        duration: 1.1,
        ease: 'power4.out'
      });
      gsap.from(portraitRef.current, {
        y: 60,
        opacity: 0,
        duration: 1.25,
        delay: 0.12,
        ease: 'power3.out'
      });
    }, sectionRef);

    // Smooth pointer-follow head/torso tilt + hover lens
    let targetX = 0;
    let targetY = 0;
    let curX = 0;
    let curY = 0;
    let rafId;

    const onMove = (e) => {
      const rect = sectionRef.current?.getBoundingClientRect();
      if (!rect) return;
      targetX = ((e.clientX - rect.width / 2) / rect.width) * 2;
      targetY = ((e.clientY - rect.height / 2) / rect.height) * 2;

      if (portraitRef.current) {
        const pRect = portraitRef.current.getBoundingClientRect();
        const mx = ((e.clientX - pRect.left) / pRect.width) * 100;
        const my = ((e.clientY - pRect.top) / pRect.height) * 100;
        portraitRef.current.style.setProperty('--mx', `${mx}%`);
        portraitRef.current.style.setProperty('--my', `${my}%`);
        const inside =
          e.clientX >= pRect.left &&
          e.clientX <= pRect.right &&
          e.clientY >= pRect.top &&
          e.clientY <= pRect.bottom;
        portraitRef.current.style.setProperty('--lens-opacity', inside ? '1' : '0');
      }
    };

    const animate = () => {
      curX += (targetX - curX) * 0.08;
      curY += (targetY - curY) * 0.08;
      if (portraitRef.current) {
        portraitRef.current.style.transform = `rotateY(${curX * 11}deg) rotateX(${-curY * 7}deg) translate3d(${curX * 18}px, ${curY * 10}px, 0)`;
      }
      if (wordmarkRef.current) {
        wordmarkRef.current.style.transform = `scaleY(1.16) translate3d(${-curX * 14}px, ${-curY * 6}px, 0)`;
      }
      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    rafId = requestAnimationFrame(animate);

    return () => {
      ctx.revert();
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMove);
    };
  }, []);

  return (
    <section id="hero" ref={sectionRef} className="hero-section">
      {/* Subtle red topographic contour lines */}
      <svg className="topo-svg" viewBox="0 0 1440 900" fill="none" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <path d="M-80 220 C240 120, 440 360, 760 210 C1080 60, 1260 280, 1520 180" stroke="#d9142b" strokeWidth="1" />
        <path d="M-80 310 C220 210, 460 440, 780 290 C1100 140, 1260 360, 1520 260" stroke="#d9142b" strokeWidth="0.7" />
        <path d="M-80 640 C260 510, 490 770, 820 620 C1120 480, 1280 710, 1520 600" stroke="#38ff7a" strokeWidth="0.55" opacity="0.55" />
        <path d="M-80 740 C280 610, 520 840, 860 700 C1140 580, 1280 790, 1520 690" stroke="#d9142b" strokeWidth="0.7" />
      </svg>

      {/* Tall squished AKSHAT wordmark behind portrait */}
      <div className="hero-wordmark-wrap">
        <h1 ref={wordmarkRef} className="squish-word hero-wordmark">
          {PROFILE.firstName}
        </h1>
      </div>

      {/* Masked Akshat Portrait tracking pointer */}
      <div className="hero-portrait-stage">
        <div ref={portraitRef} className="hero-portrait-inner">
          <img
            src="./assets/hero-masked.jpg"
            alt="Akshat Agrawal in masked cyber-ronin suit"
            className="hero-portrait-img"
          />
          <div className="hero-lens-overlay" />
          <div className="hero-lens-ring" />
        </div>
      </div>

      <div className="hero-meta-left">
        <span className="mono-label">01 // AI ENGINEER &amp; BUILDER</span>
        <p>
          Production RAG pipelines, multi-agent systems, and high-craft interfaces.
          No slide-deck fluff.
        </p>
      </div>

      <div className="hero-meta-right">
        <span>{PROFILE.location}</span>
        <span className="green-coord">{PROFILE.coords}</span>
      </div>
    </section>
  );
}
