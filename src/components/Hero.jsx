import { useEffect, useRef, useState } from 'react';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import gsap from 'gsap';
import { PROFILE } from '../data/portfolioData';

function formatIST() {
  return new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true
  }).format(new Date());
}

export default function Hero() {
  const sectionRef = useRef(null);
  const imgRef = useRef(null);
  const [time, setTime] = useState(formatIST);

  useEffect(() => {
    const id = setInterval(() => setTime(formatIST()), 30000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.line-inner', {
        yPercent: 112,
        duration: 0.95,
        stagger: 0.1,
        delay: 0.55,
        ease: 'power4.out'
      });
      gsap.from('.hero-fade', {
        y: 24,
        opacity: 0,
        duration: 0.85,
        stagger: 0.08,
        delay: 0.72,
        ease: 'power3.out'
      });
      gsap.from('.hero-portrait-card', {
        y: 44,
        opacity: 0,
        scale: 0.96,
        duration: 1.05,
        delay: 0.62,
        ease: 'power3.out'
      });
    }, sectionRef);

    const onScroll = () => {
      if (!imgRef.current) return;
      const y = Math.min(window.scrollY, window.innerHeight);
      imgRef.current.style.transform = `scale(${(1 + y * 0.00012).toFixed(4)}) translateY(${(y * 0.08).toFixed(1)}px)`;
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      ctx.revert();
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <section id="top" ref={sectionRef} className="hero">
      <div className="hero-grain" aria-hidden="true" />

      <div className="hero-grid">
        <div>
          <div className="hero-kicker hero-fade">AI Engineer · Full-Stack Builder</div>
          <h1 className="hero-headline">
            <span className="line-clip">
              <span className="line-inner">Engineering</span>
            </span>
            <span className="line-clip">
              <span className="line-inner serif-italic">intelligent</span>
            </span>
            <span className="line-clip">
              <span className="line-inner">systems.</span>
            </span>
          </h1>
          <p className="hero-sub hero-fade">
            I&apos;m Akshat—a Computer Science (AI) builder shipping production RAG pipelines,
            multi-agent platforms, and voice-first products that survive real users.
          </p>
          <div className="hero-actions hero-fade">
            <a href="#work" className="btn-primary">
              Explore Selected Work <ArrowDownRight size={15} />
            </a>
            <a href={`mailto:${PROFILE.email}`} className="btn-outline">
              Get in Touch <ArrowUpRight size={15} />
            </a>
          </div>
        </div>

        <div className="hero-portrait-card">
          <img
            ref={imgRef}
            src="./assets/portrait.jpg"
            alt="Akshat Agrawal"
            className="hero-portrait-img"
          />
          <div className="hero-portrait-caption">
            <span>
              <span className="live-green-dot" />
              Open to internships
            </span>
            <span>Indore · {time} IST</span>
          </div>
        </div>
      </div>

      <div className="hero-foot hero-fade">
        <span>{PROFILE.degree}</span>
        <span>Scroll to explore ↓</span>
      </div>
    </section>
  );
}
