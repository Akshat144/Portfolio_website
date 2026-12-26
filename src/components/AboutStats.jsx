import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROFILE } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

const STATS = [
  {
    value: '6+',
    title: 'Shipped Products',
    desc: 'Live RAG assistants, multi-agent interview prep, voice-first commerce, and automation tools.'
  },
  {
    value: '#253',
    title: 'CodeChef Global',
    desc: 'Starters 252 global rank out of 25,000+ coders (Division 4, Score 700).'
  },
  {
    value: '9+',
    title: 'Verified Certs',
    desc: 'Google AI, Oracle Java, HackerRank SE, IIT Bombay C, and freeCodeCamp Python.'
  }
];

export default function AboutStats() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.about-reveal', {
        y: 28,
        opacity: 0,
        duration: 0.75,
        ease: 'power3.out',
        stagger: 0.1,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%'
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="about-section">
      <div className="about-inner">
        <div className="eyebrow-pill about-reveal">About Me</div>

        <div>
          <h2 className="two-tone-heading about-heading about-reveal">
            Akshat <span className="muted">builds AI systems that</span> solve real-world{' '}
            <span className="muted">problems.</span>
          </h2>

          <p className="about-bio about-reveal">
            I’m a Computer Science (AI) undergraduate at Medicaps University (2024–2028) focused on
            grounded retrieval pipelines, multi-agent workflows, and fast full-stack interfaces.
            Everything I build is engineered to survive real users—not just look good in a demo.
          </p>

          <div className="about-trust about-reveal">
            <img src="./assets/portrait.jpg" alt="" className="about-trust-avatar" />
            <div>
              <div className="about-trust-stars" aria-hidden="true">★★★★★</div>
              <div className="about-trust-meta">{PROFILE.degree}</div>
            </div>
          </div>

          <div className="stats-grid about-reveal">
            {STATS.map((stat) => (
              <div key={stat.title} className="stat-cell">
                <div className="stat-value">{stat.value}</div>
                <div className="stat-title">{stat.title}</div>
                <div className="stat-desc">{stat.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
