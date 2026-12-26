import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDownRight, Globe } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const heroRef = useRef(null);
  const trackRef = useRef(null);
  const photoRef = useRef(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let xPercent = 0;
    let direction = -1;
    let rafId;

    const trigger = ScrollTrigger.create({
      trigger: heroRef.current,
      start: 'top top',
      end: 'bottom top',
      scrub: 0.4,
      onUpdate: (self) => {
        direction = self.direction === 1 ? -1 : 1;
        if (photoRef.current) {
          photoRef.current.style.transform = `translateY(${(self.progress * 44).toFixed(1)}px) scale(${(1 + self.progress * 0.04).toFixed(4)})`;
        }
      }
    });

    const animate = () => {
      if (xPercent <= -50) xPercent = 0;
      if (xPercent > 0) xPercent = -50;
      track.style.transform = `translate3d(${xPercent.toFixed(3)}%, 0, 0)`;
      xPercent += 0.042 * direction;
      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      trigger.kill();
    };
  }, []);

  const names = [
    'Akshat Agrawal —',
    'Akshat Agrawal —',
    'Akshat Agrawal —',
    'Akshat Agrawal —'
  ];

  return (
    <section id="top" ref={heroRef} className="ds-hero">
      <header className="ds-nav">
        <a href="#top" className="ds-brand">
          <span className="ds-brand-copy">©</span>
          <span>Code by Akshat</span>
        </a>
        <nav className="ds-nav-links" aria-label="Primary">
          <a href="#work" className="ds-nav-link">Work</a>
          <a href="#about" className="ds-nav-link">About</a>
          <a href="#experience" className="ds-nav-link">Experience</a>
          <a href="#contact" className="ds-nav-link">Contact</a>
        </nav>
      </header>

      {/* Floating Location Badge */}
      <div className="ds-location-pill">
        <div className="ds-location-text">
          <span>Located</span>
          <span>in Indore,</span>
          <span>India</span>
        </div>
        <div className="ds-globe" aria-hidden="true">
          <Globe size={26} color="#fff" strokeWidth={1.3} />
        </div>
      </div>

      {/* Centered Real Studio Portrait */}
      <div className="ds-hero-photo-wrap">
        <img
          ref={photoRef}
          src="./assets/portrait.jpg"
          alt={PROFILE.name}
          className="ds-hero-photo"
        />
      </div>

      {/* Right Floating Role Descriptor */}
      <div className="ds-role-block">
        <ArrowDownRight size={28} strokeWidth={1.4} className="ds-role-arrow" aria-hidden="true" />
        <div className="ds-role-title">
          AI Engineer &amp;
          <br />
          Full-Stack Builder
        </div>
      </div>

      <div className="ds-hero-vignette" aria-hidden="true" />

      {/* Giant Seamless Scroll-Reactive Name Marquee */}
      <div className="ds-marquee-wrap" aria-hidden="true">
        <div ref={trackRef} className="ds-marquee-track">
          {names.map((n, i) => (
            <span key={i} className="ds-marquee-item">
              {n}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
