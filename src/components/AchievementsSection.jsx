import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { HACKATHONS } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export default function AchievementsSection() {
  const ref = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.bento-card', {
        y: 36,
        opacity: 0,
        duration: 0.75,
        ease: 'power3.out',
        stagger: 0.08,
        scrollTrigger: {
          trigger: '.bento-grid',
          start: 'top 80%'
        }
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <section id="achievements" ref={ref} className="bento-section">
      <div className="bento-inner">
        <div className="bento-head">
          <div className="section-eyebrow">03 / Proof &amp; Rankings</div>
          <h2 className="section-title">
            Competitive <span className="dim">Wins</span>
          </h2>
        </div>

        <div className="bento-grid">
          {HACKATHONS.map((item) => (
            <article
              key={item.title}
              className="bento-card"
              onMouseMove={handleMove}
            >
              <div>
                <div className="bento-rank">{item.rank}</div>
                <div className="bento-scale">{item.scale}</div>
              </div>
              <div>
                <h3 className="bento-title">{item.title}</h3>
                <p className="bento-detail">{item.detail}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
