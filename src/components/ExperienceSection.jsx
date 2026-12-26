import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Award, ShieldCheck } from 'lucide-react';
import { CERTIFICATIONS, EXPERIENCE } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

function parseCert(raw, idx) {
  const parts = raw.split('—').map((s) => s.trim());
  const issuer = parts.length > 1 ? parts[0] : 'Credential';
  const title = parts.length > 1 ? parts.slice(1).join(' — ') : raw;
  const initials = issuer
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();

  let category = 'Core CS';
  if (/ai|genai|data/i.test(title)) category = 'AI & Data';
  else if (/python|java|c programming|software/i.test(title)) category = 'Engineering';
  else if (/robotics|design|hackshield/i.test(title)) category = 'Applied';

  return {
    num: String(idx + 1).padStart(2, '0'),
    issuer,
    title,
    initials,
    category
  };
}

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

      gsap.from('.cred-card', {
        y: 24,
        opacity: 0,
        duration: 0.65,
        ease: 'power3.out',
        stagger: 0.06,
        scrollTrigger: {
          trigger: '.creds-grid',
          start: 'top 84%'
        }
      });
    }, ref);

    return () => ctx.revert();
  }, []);

  const credentials = CERTIFICATIONS.map(parseCert);

  return (
    <section id="experience" ref={ref} className="timeline-section">
      <div className="timeline-inner">
        <div className="timeline-head">
          <div className="section-eyebrow">Experience</div>
          <h2 className="section-title">
            Roles &amp; <span className="dim">leadership</span>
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
          <div className="certs-header-row">
            <div>
              <div className="section-eyebrow" style={{ marginBottom: 8 }}>
                Verified credentials
              </div>
              <h3 className="certs-heading">
                Certifications &amp; <span className="dim">training</span>
              </h3>
            </div>
            <div className="certs-count">
              <ShieldCheck size={16} strokeWidth={1.5} aria-hidden="true" />
              <span>{credentials.length} verified</span>
            </div>
          </div>

          <div className="creds-grid">
            {credentials.map((cred) => (
              <article key={cred.title} className="cred-card">
                <div className="cred-top">
                  <div className="cred-monogram" aria-hidden="true">
                    {cred.initials}
                  </div>
                  <div className="cred-meta">
                    <span>{cred.num}</span>
                    <span>·</span>
                    <span>{cred.category}</span>
                  </div>
                </div>
                <div className="cred-body">
                  <div className="cred-issuer">{cred.issuer}</div>
                  <h4 className="cred-title">{cred.title}</h4>
                </div>
                <div className="cred-foot">
                  <Award size={16} strokeWidth={1.5} aria-hidden="true" />
                  <span>Verified credential</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
