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
  const stageRef = useRef(null);
  const cutoutRef = useRef(null);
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
      gsap.set('.hero-line-in', { yPercent: 112, opacity: 0 });
      gsap.set('.hero-occ-word', { yPercent: 40, opacity: 0 });
      gsap.set('.hero-fade-in', { y: 24, opacity: 0 });
      gsap.set(cutoutRef.current, { y: 48, opacity: 0, scale: 0.97, rotation: 0 });

      // Cinematic Hero -> Approach exit transition on scroll
      gsap.to(stageRef.current, {
        y: -52,
        scale: 0.95,
        opacity: 0.25,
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
      const tl = gsap.timeline({ delay: 0.12 });
      tl.to('.hero-line-in', {
        yPercent: 0,
        opacity: 1,
        duration: 0.9,
        ease: 'power4.out'
      })
        .to(
          '.hero-occ-word',
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.78,
            ease: 'power3.out',
            stagger: 0.1
          },
          '-=0.58'
        )
        .to(
          cutoutRef.current,
          {
            y: 0,
            opacity: 1,
            scale: 1,
            rotation: 0,
            duration: 0.95,
            ease: 'power4.out'
          },
          '-=0.72'
        )
        .to(
          '.hero-fade-in',
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            ease: 'power3.out',
            stagger: 0.08
          },
          '-=0.62'
        );
    }, heroRef);

    return () => ctx.revert();
  }, [ready]);

  return (
    <section id="home" ref={heroRef} className="hero hero-editorial">
      <div ref={stageRef} className="hero-editorial-stage">
        {/* Editorial header stack matching reference: full-width name + flanking role line */}
        <div className="hero-top-stack">
          <h1 className="hero-giant-name">
            <span className="hero-mask">
              <span className="hero-line-in">AKSHAT AGRAWAL</span>
            </span>
          </h1>

          <div className="hero-occupation" aria-hidden="true">
            <span className="hero-occ-word hero-occ-left">AI SYSTEMS</span>
            <span className="hero-occ-gap" />
            <span className="hero-occ-word hero-occ-right">ENGINEER</span>
          </div>
        </div>

        {/* Center Background-Removed Portrait Cutout overlapping the name */}
        <div className="hero-cutout-pos">
          <div ref={cutoutRef} className="hero-cutout-wrap">
            <img
              src="./assets/editorial-portrait-cutout.png"
              alt="Akshat Agrawal"
              className="hero-cutout-img"
            />
          </div>
        </div>

        {/* Bottom row: bio + side-by-side CTAs on left, quiet proof + scroll cue on right */}
        <div className="hero-bottom-row">
          <div className="hero-left-panel">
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

          <div className="hero-right-panel hero-fade-in">
            <div className="hero-proof-line">
              <a href={PROFILE.linkedin} target="_blank" rel="noreferrer">
                LinkedIn <ArrowUpRight size={12} />
              </a>
              <a href={PROFILE.github} target="_blank" rel="noreferrer">
                GitHub <ArrowUpRight size={12} />
              </a>
              <a href={PROFILE.linktree} target="_blank" rel="noreferrer">
                Linktree <ArrowUpRight size={12} />
              </a>
            </div>
            <a href="#projects" className="hero-scroll-hint">
              <span>Scroll to explore</span>
              <ArrowDownRight size={13} strokeWidth={1.75} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
