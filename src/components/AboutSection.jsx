import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PRINCIPLES } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export default function AboutSection() {
  const ref = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.about-reveal', {
        y: 34,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        stagger: 0.1,
        scrollTrigger: {
          trigger: ref.current,
          start: 'top 76%'
        }
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={ref} className="about-section">
      <div className="about-inner">
        <div>
          <div className="section-eyebrow about-reveal">01 / Approach</div>
          <h2 className="about-statement about-reveal">
            Most AI demos break in production. I build{' '}
            <span className="accent">retrieval, guardrails, and interfaces</span> that hold up under
            real traffic.
          </h2>
          <p className="about-text about-reveal">
            From Qwen3-32B RAG diagnostics to Hindi/English voice ordering and automated order
            validation CLIs, my work combines systems rigor with fast, tactile product design.
          </p>
        </div>

        <div className="principles-stack">
          {PRINCIPLES.map((item) => (
            <article key={item.num} className="principle-card about-reveal">
              <div className="principle-num">{item.num}</div>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
