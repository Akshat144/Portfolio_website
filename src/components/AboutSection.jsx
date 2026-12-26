import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PRINCIPLES } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export default function AboutSection() {
  const ref = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.about-text-reveal', {
        y: 28,
        opacity: 0,
        duration: 0.75,
        ease: 'power3.out',
        stagger: 0.08,
        scrollTrigger: {
          trigger: ref.current,
          start: 'top 78%'
        }
      });

      gsap.utils.toArray('.principle-card').forEach((card, i) => {
        gsap.fromTo(
          card,
          { y: 80 + i * 24, opacity: 0.15, scale: 0.97 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: ref.current,
              start: `top ${88 - i * 8}%`,
              end: `top ${34 - i * 6}%`,
              scrub: 0.55
            }
          }
        );
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={ref} className="about-section">
      <div className="about-inner">
        <div>
          <div className="section-eyebrow about-text-reveal">01 / Approach</div>
          <h2 className="about-statement about-text-reveal">
            Most AI demos break in production. I build{' '}
            <span className="accent">retrieval, guardrails, and interfaces</span> that hold up under
            real traffic.
          </h2>
          <p className="about-text about-text-reveal">
            From Qwen3-32B RAG diagnostics to Hindi/English voice ordering and automated order
            validation CLIs, my work combines systems rigor with fast, tactile product design.
          </p>
        </div>

        <div className="principles-stack">
          {PRINCIPLES.map((item) => (
            <article key={item.num} className="principle-card">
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
