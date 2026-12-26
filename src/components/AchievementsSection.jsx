import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Award, Code2, Flame, Globe, Trophy, Zap } from 'lucide-react';
import { HACKATHONS } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

const ICONS = [Trophy, Zap, Flame, Code2, Award, Globe];

export default function AchievementsSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.achievement-card', {
        y: 26,
        opacity: 0,
        duration: 0.7,
        ease: 'power3.out',
        stagger: 0.08,
        scrollTrigger: {
          trigger: '.achievements-grid',
          start: 'top 80%'
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="achievements" ref={sectionRef} className="achievements-section">
      <div className="achievements-inner">
        <div className="achievements-header">
          <div className="eyebrow-pill dark">Honors &amp; Awards</div>
          <h2 className="achievements-title">
            <span>Akshat®</span>
            <span>Achievements</span>
          </h2>
        </div>

        <div className="achievements-grid">
          {HACKATHONS.map((item, idx) => {
            const Icon = ICONS[idx % ICONS.length];
            const year = item.title.includes('2025') ? '2025' : '2026';

            return (
              <article key={item.title} className="achievement-card">
                <div className="achievement-tile" aria-hidden="true">
                  <Icon size={20} strokeWidth={1.8} />
                  <span className="rank">{item.rank}</span>
                </div>

                <div className="achievement-info">
                  <h4>{item.title}</h4>
                  <p>{item.detail}</p>
                  <div className="achievement-meta">
                    <span>
                      Standing: <strong>{item.scale}</strong>
                    </span>
                    <span>{year}</span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
