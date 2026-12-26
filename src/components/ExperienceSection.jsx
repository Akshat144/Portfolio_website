import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CERTIFICATIONS, EXPERIENCE } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export default function ExperienceSection() {
  const ref = useRef(null);
  const progressRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        progressRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '.timeline-wrap',
            start: 'top 72%',
            end: 'bottom 68%',
            scrub: true
          }
        }
      );

      gsap.from('.timeline-item', {
        x: -24,
        opacity: 0,
        duration: 0.75,
        ease: 'power3.out',
        stagger: 0.12,
        scrollTrigger: {
          trigger: '.timeline-wrap',
          start: 'top 76%'
        }
      });
    }, ref);

    return () => ctx.revert();
  }, []);

  return (
    <section id="experience" ref={ref} className="timeline-section">
      <div className="timeline-inner">
        <div className="timeline-head">
          <div className="section-eyebrow">04 / Experience</div>
          <h2 className="section-title">
            Roles &amp; <span className="dim">Leadership</span>
          </h2>
        </div>

        <div className="timeline-wrap">
          <div className="timeline-rail" aria-hidden="true" />
          <div ref={progressRef} className="timeline-progress" aria-hidden="true" />

          {EXPERIENCE.map((item) => (
            <article key={`${item.role}-${item.org}`} className="timeline-item">
              <span className="timeline-dot" aria-hidden="true" />
              <div className="timeline-period">{item.period}</div>
              <h3 className="timeline-role">{item.role}</h3>
              <div className="timeline-org">{item.org}</div>
              <p className="timeline-detail">{item.detail}</p>
            </article>
          ))}
        </div>

        <div className="certs-block">
          <div className="certs-title">
            <strong>Certifications &amp; Training</strong>
            <span>{CERTIFICATIONS.length} Verified</span>
          </div>
          <div className="certs-grid">
            {CERTIFICATIONS.map((cert) => (
              <div key={cert} className="cert-pill">
                <span className="dot" aria-hidden="true" />
                <span>{cert}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
