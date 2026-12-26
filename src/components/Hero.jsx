import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

const ROLES = [
  'AI Systems Engineer',
  'Production RAG Architect',
  'Full-Stack Product Builder',
  'Multi-Agent Workflow Dev'
];

export default function Hero({ ready }) {
  const heroRef = useRef(null);
  const gridRef = useRef(null);
  const portraitRef = useRef(null);
  const [roleIdx, setRoleIdx] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setRoleIdx((prev) => (prev + 1) % ROLES.length);
    }, 2600);
    return () => clearInterval(id);
  }, []);

  // Pre-hide elements on mount so there is ZERO static flash before reveal
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set('.hero-line-in', { yPercent: 115, opacity: 0 });
      gsap.set('.hero-fade-in', { y: 24, opacity: 0 });
      gsap.set(portraitRef.current, { clipPath: 'inset(18% 0% 18% 0% round 16px)', opacity: 0, scale: 1.06 });

      // Cinematic Hero -> Approach exit transition on scroll
      gsap.to(gridRef.current, {
        y: -56,
        scale: 0.94,
        opacity: 0.28,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.4
        }
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  // Animate IN once right as the split-curtain opens
  useEffect(() => {
    if (!ready) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.14 });
      tl.to('.hero-line-in', {
        yPercent: 0,
        opacity: 1,
        duration: 0.9,
        ease: 'power4.out',
        stagger: 0.1
      })
        .to(
          portraitRef.current,
          {
            clipPath: 'inset(0% 0% 0% 0% round 16px)',
            opacity: 1,
            scale: 1,
            duration: 1,
            ease: 'power4.out'
          },
          '-=0.72'
        )
        .to(
          '.hero-fade-in',
          {
            y: 0,
            opacity: 1,
            duration: 0.72,
            ease: 'power3.out',
            stagger: 0.07
          },
          '-=0.68'
        );
    }, heroRef);

    return () => ctx.revert();
  }, [ready]);

  const handlePortraitMove = (e) => {
    const el = portraitRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    gsap.to(el, {
      rotateY: x * 10,
      rotateX: -y * 8,
      duration: 0.4,
      ease: 'power2.out',
      transformPerspective: 900
    });
  };

  const handlePortraitLeave = () => {
    const el = portraitRef.current;
    if (!el) return;
    gsap.to(el, {
      rotateY: 0,
      rotateX: 0,
      duration: 0.6,
      ease: 'power3.out'
    });
  };

  return (
    <section id="home" ref={heroRef} className="hero">
      <div ref={gridRef} className="hero-grid">
        <div>
          <h1 className="hero-title">
            <span className="hero-mask">
              <span className="hero-line-in" style={{ display: 'block' }}>
                Akshat
              </span>
            </span>
            <span className="hero-mask">
              <span className="hero-line-in" style={{ display: 'block' }}>
                Agrawal<span className="accent">.</span>
              </span>
            </span>
          </h1>

          <div className="hero-role-row hero-fade-in">
            <span className="hero-role-slash">//</span>
            <span key={roleIdx} className="hero-role-text">
              {ROLES[roleIdx]}
            </span>
          </div>

          <p className="hero-desc hero-fade-in">
            Computer Science (AI) undergraduate shipping grounded RAG pipelines, multi-agent
            platforms, and voice-first products engineered to survive real users.
          </p>

          <div className="hero-actions hero-fade-in">
            <a href="#projects" className="btn-primary btn-fill-white">
              <span>Explore Selected Work</span>
              <ArrowDownRight size={16} />
            </a>
            <a href="#contact" className="btn-ghost btn-fill-red">
              <span>Let’s Talk</span>
              <ArrowUpRight size={16} />
            </a>
          </div>
        </div>

        <div
          ref={portraitRef}
          className="portrait-placeholder has-image"
          onMouseMove={handlePortraitMove}
          onMouseLeave={handlePortraitLeave}
        >
          <img
            src="./assets/editorial-portrait.jpg"
            alt="Akshat Agrawal"
            className="portrait-img"
          />
          <span className="portrait-corner tl" aria-hidden="true" />
          <span className="portrait-corner tr" aria-hidden="true" />
          <span className="portrait-corner bl" aria-hidden="true" />
          <span className="portrait-corner br" aria-hidden="true" />
        </div>
      </div>

      <div className="hero-bottom-bar hero-fade-in">
        <span>{PROFILE.degree}</span>
      </div>
    </section>
  );
}
