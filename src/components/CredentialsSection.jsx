import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { EXPERIENCE, HACKATHONS, CERTIFICATIONS } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export default function CredentialsSection() {
  const ref = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.cred-reveal', {
        y: 36,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: ref.current,
          start: 'top 74%'
        }
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={ref} className="credentials-section">
      <div className="cred-reveal">
        <span className="mono-label">04 // TRACK RECORD</span>
        <h2 className="section-heading">Experience &amp; Proof</h2>
      </div>

      <div className="cred-grid">
        <div>
          {EXPERIENCE.map((item) => (
            <article key={item.role + item.org} className="exp-row cred-reveal">
              <div className="exp-period">{item.period}</div>
              <h3 className="exp-role">{item.role}</h3>
              <div className="exp-org">{item.org}</div>
              <p className="exp-detail">{item.detail}</p>
            </article>
          ))}
        </div>

        <div className="hack-grid">
          {HACKATHONS.map((h) => (
            <article key={h.title} className="hack-card cred-reveal">
              <div>
                <span className="hack-rank">{h.rank}</span>
                <span className="hack-scale">{h.scale}</span>
              </div>
              <h3 className="hack-title">{h.title}</h3>
              <p className="hack-detail">{h.detail}</p>
            </article>
          ))}
        </div>
      </div>

      <div className="certs-strip cred-reveal">
        <span className="mono-label">CERTIFICATIONS &amp; TRAINING</span>
        <div className="certs-list">
          {CERTIFICATIONS.map((c) => (
            <div key={c}>{c}</div>
          ))}
        </div>
      </div>
    </section>
  );
}
