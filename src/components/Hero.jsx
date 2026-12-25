import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { PROFILE } from '../data/portfolioData';

export default function Hero() {
  const sectionRef = useRef(null);
  const portraitRef = useRef(null);
  const wordmarkRef = useRef(null);
  const leftImgRef = useRef(null);
  const centerImgRef = useRef(null);
  const rightImgRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(wordmarkRef.current, {
        y: 80,
        opacity: 0,
        duration: 1.05,
        ease: 'power4.out'
      });
      gsap.from(portraitRef.current, {
        y: 50,
        opacity: 0,
        duration: 1.15,
        delay: 0.1,
        ease: 'power3.out'
      });
    }, sectionRef);

    // Smooth real multi-angle head-turn tracking mouse X position
    let targetX = 0;
    let targetY = 0;
    let curX = 0;
    let curY = 0;
    let rafId;

    const onMove = (e) => {
      const rect = sectionRef.current?.getBoundingClientRect();
      if (!rect) return;
      targetX = Math.max(-1, Math.min(1, ((e.clientX - rect.width / 2) / (rect.width * 0.42))));
      targetY = Math.max(-1, Math.min(1, ((e.clientY - rect.height / 2) / (rect.height * 0.5))));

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
      curX += (targetX - curX) * 0.11;
      curY += (targetY - curY) * 0.08;

      // Crossfade genuinely turned head poses based on pointer X:
      // curX = -1 -> full left-turned head & eyes
      // curX =  0 -> front center head & eyes
      // curX = +1 -> full right-turned head & eyes
      const leftOp = Math.max(0, Math.min(1, -curX * 1.18));
      const rightOp = Math.max(0, Math.min(1, curX * 1.18));
      const centerOp = Math.max(0, 1 - Math.max(leftOp, rightOp) * 0.92);

      if (leftImgRef.current) leftImgRef.current.style.opacity = leftOp.toFixed(3);
      if (centerImgRef.current) centerImgRef.current.style.opacity = centerOp.toFixed(3);
      if (rightImgRef.current) rightImgRef.current.style.opacity = rightOp.toFixed(3);

      // Subtle anchored head micro-tilt (no sliding whole photo around!)
      if (portraitRef.current) {
        portraitRef.current.style.transform = `rotateX(${(-curY * 2.5).toFixed(2)}deg) rotateY(${(curX * 4).toFixed(2)}deg)`;
      }
      if (wordmarkRef.current) {
        wordmarkRef.current.style.transform = `scaleY(1.16) translate3d(${(-curX * 10).toFixed(1)}px, ${(-curY * 4).toFixed(1)}px, 0)`;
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
      {/* Tall squished AKSHAT wordmark behind portrait */}
      <div className="hero-wordmark-wrap">
        <h1 ref={wordmarkRef} className="squish-word hero-wordmark">
          {PROFILE.firstName}
        </h1>
      </div>

      {/* Multi-angle Masked Portrait that genuinely turns to face the pointer */}
      <div className="hero-portrait-stage">
        <div ref={portraitRef} className="hero-portrait-inner">
          <img
            ref={centerImgRef}
            src="./assets/hero-masked.jpg"
            alt="Akshat Agrawal facing center"
            className="hero-portrait-img hero-angle"
          />
          <img
            ref={leftImgRef}
            src="./assets/hero-left.jpg"
            alt=""
            aria-hidden="true"
            className="hero-portrait-img hero-angle"
            style={{ opacity: 0 }}
          />
          <img
            ref={rightImgRef}
            src="./assets/hero-right.jpg"
            alt=""
            aria-hidden="true"
            className="hero-portrait-img hero-angle"
            style={{ opacity: 0 }}
          />
          <div className="hero-lens-overlay" />
          <div className="hero-lens-ring" />
        </div>
      </div>

      <div className="hero-meta-left">
        <span className="mono-label">01 // AI ENGINEER &amp; BUILDER</span>
        <p>
          Production RAG pipelines, multi-agent systems, and high-craft interfaces.
          Move your pointer to track.
        </p>
      </div>

      <div className="hero-meta-right">
        <span>{PROFILE.location}</span>
        <span className="green-coord">{PROFILE.coords}</span>
      </div>
    </section>
  );
}
