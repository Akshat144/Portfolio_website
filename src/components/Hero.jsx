import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const heroRef = useRef(null);
  const portraitRef = useRef(null);
  const ghostRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-anim', {
        y: 26,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        stagger: 0.08,
        delay: 0.08
      });

      gsap.to(portraitRef.current, {
        yPercent: 8,
        scale: 1.03,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true
        }
      });

      gsap.to(ghostRef.current, {
        xPercent: -6,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true
        }
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="home" ref={heroRef} className="hero">
      <div className="hero-grid" aria-hidden="true" />
      <span className="hero-cross" style={{ top: '33.333%', left: '20%', transform: 'translate(-5px, -5px)' }} aria-hidden="true" />
      <span className="hero-cross" style={{ top: '33.333%', left: '80%', transform: 'translate(-5px, -5px)' }} aria-hidden="true" />
      <span className="hero-cross" style={{ top: '66.666%', left: '20%', transform: 'translate(-5px, -5px)' }} aria-hidden="true" />
      <span className="hero-cross" style={{ top: '66.666%', left: '80%', transform: 'translate(-5px, -5px)' }} aria-hidden="true" />

      <div ref={ghostRef} className="hero-ghost-name" aria-hidden="true">
        AKSHAT
      </div>

      <div className="hero-portrait-wrap">
        <img
          ref={portraitRef}
          src="./assets/portrait.jpg"
          alt="Akshat Agrawal"
          className="hero-portrait"
        />
      </div>

      <div className="hero-bottom-fade" aria-hidden="true" />

      <p className="hero-statement hero-anim">
        I engineer production RAG pipelines, multi-agent AI platforms, and full-stack apps that ship.
      </p>

      <a href="#projects" className="hero-featured-card hero-anim" aria-label="View featured project">
        <div className="hero-featured-visual">
          <div className="metric">+35%</div>
          <div className="sub">Retrieval Accuracy</div>
        </div>
        <div className="hero-featured-meta">
          <span className="brand">
            <Sparkles size={11} />
            RAG AGENT
          </span>
          <span className="tag">/AI</span>
        </div>
      </a>

      <div className="hero-name-block hero-anim">
        <span className="hero-year">©2026</span>
        <h1 className="hero-name">{PROFILE.shortName}</h1>
      </div>

      <a href="#contact" className="hero-talk-card hero-anim">
        <img
          src="./assets/portrait.jpg"
          alt=""
          className="hero-talk-avatar"
        />
        <div className="hero-talk-info">
          <small>Let’s Talk</small>
          <strong>{PROFILE.name}</strong>
          <span>AI Engineer &amp; Builder</span>
        </div>
        <span className="hero-talk-arrow" aria-hidden="true">
          <ArrowUpRight size={16} />
        </span>
      </a>
    </section>
  );
}
