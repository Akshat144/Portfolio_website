import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CERTIFICATIONS, EXPERIENCE } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export default function ExperienceSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.exp-card', {
        y: 26,
        opacity: 0,
        duration: 0.7,
        ease: 'power3.out',
        stagger: 0.08,
        scrollTrigger: {
          trigger: '.exp-grid',
          start: 'top 80%'
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="experience" ref={sectionRef} className="experience-section">
      <div className="experience-inner">
        <div className="experience-header">
          <div className="eyebrow-pill">Career Journey</div>
          <h2 className="two-tone-heading experience-title">
            Purpose-driven <span className="muted">experience</span>
            <br />
            for <span className="muted">real teams</span>
          </h2>
        </div>

        <div className="exp-grid">
          {EXPERIENCE.map((item) => (
            <article key={`${item.role}-${item.org}`} className="exp-card">
              <div>
                <div className="exp-date">[ {item.period} ]</div>
                <h3 className="exp-role" style={{ marginTop: 10 }}>
                  {item.role}
                </h3>
                <div className="exp-org" style={{ marginTop: 4 }}>
                  {item.org}
                </div>
              </div>
              <p className="exp-detail">{item.detail}</p>
            </article>
          ))}
        </div>

        <div className="certs-header">
          <h3>Certifications &amp; Training</h3>
          <span>{CERTIFICATIONS.length} Verified</span>
        </div>

        <div className="certs-grid">
          {CERTIFICATIONS.map((cert) => (
            <div key={cert} className="cert-item">
              <span className="dot" aria-hidden="true" />
              <span>{cert}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
