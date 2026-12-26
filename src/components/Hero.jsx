import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const ROLES = [
  'AI Systems Engineer',
  'Production RAG Architect',
  'Full-Stack Product Builder',
  'Multi-Agent Workflow Dev'
];

export default function Hero({ ready }) {
  const heroRef = useRef(null);
  const [roleIdx, setRoleIdx] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setRoleIdx((prev) => (prev + 1) % ROLES.length);
    }, 2600);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (!ready) return;
    const ctx = gsap.context(() => {
      gsap.from('.hero-line-in', {
        yPercent: 110,
        opacity: 0,
        duration: 0.9,
        ease: 'power4.out',
        stagger: 0.1
      });
      gsap.from('.hero-fade-in', {
        y: 22,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        stagger: 0.08,
        delay: 0.2
      });
    }, heroRef);

    return () => ctx.revert();
  }, [ready]);

  return (
    <section id="home" ref={heroRef} className="hero">
      <div className="hero-grid">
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
            <a href="#projects" className="btn-primary">
              Explore Selected Work <ArrowDownRight size={16} />
            </a>
            <a href="#contact" className="btn-ghost">
              Let’s Talk <ArrowUpRight size={16} />
            </a>
          </div>
        </div>

        <div className="portrait-placeholder has-image hero-fade-in">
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
        <div className="scroll-cue">
          <span className="mouse" aria-hidden="true" />
          <span>Scroll to morph 3D scene</span>
        </div>
      </div>
    </section>
  );
}
