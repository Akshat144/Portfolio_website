import { useEffect, useMemo, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CERTIFICATIONS, EXPERIENCE } from '../data/portfolioData';
import RevealHeading from './RevealHeading';
import { bindStickyOverlap } from '../utils/stickyHeading';

gsap.registerPlugin(ScrollTrigger);

function parseCert(raw, idx) {
  const parts = raw.split('—').map((s) => s.trim());
  const issuer = parts.length > 1 ? parts[0] : 'Credential';
  const title = parts.length > 1 ? parts.slice(1).join(' — ') : raw;

  let category = 'Core CS';
  if (/\b(ai|genai|analytics)\b/i.test(title)) category = 'AI & Data';
  else if (/data structures|algorithms/i.test(title)) category = 'Core CS';
  else if (/python|java|c programming|software/i.test(title)) category = 'Engineering';
  else if (/robotics|design|hackshield/i.test(title)) category = 'Applied';

  return {
    num: String(idx + 1).padStart(2, '0'),
    issuer,
    title,
    category
  };
}

// Generate a true coiled spring / helix spiral SVG path with uniform vertical pitch
function buildCoiledSpiralPath(loops = 11, width = 56, height = 1000) {
  const cx = width / 2;
  const rx = 20;
  const ry = 22;
  const pitch = (height - 2 * ry) / loops;
  const stepsPerLoop = 28;
  const totalSteps = loops * stepsPerLoop;
  const parts = [];

  for (let i = 0; i <= totalSteps; i++) {
    const t = i / stepsPerLoop;
    const angle = t * Math.PI * 2;
    const x = cx + Math.sin(angle) * rx;
    const y = ry + t * pitch - Math.cos(angle) * ry * 0.62;
    parts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(2)} ${y.toFixed(2)}`);
  }

  return parts.join(' ');
}

export default function ExperienceSection() {
  const ref = useRef(null);
  const spiralPathRef = useRef(null);

  const spiralPath = useMemo(() => buildCoiledSpiralPath(11, 56, 1000), []);
  const credentials = useMemo(() => CERTIFICATIONS.map(parseCert), []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const path = spiralPathRef.current;
      const cards = gsap.utils.toArray('.timeline-card');

      if (path) {
        const length = path.getTotalLength();
        gsap.set(path, {
          strokeDasharray: length,
          strokeDashoffset: length
        });

        gsap.to(path, {
          strokeDashoffset: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: '.timeline-wrap',
            start: 'top 50%',
            end: 'bottom 50%',
            scrub: true,
            onUpdate: (self) => {
              const total = cards.length;
              const activeIdx = Math.min(total - 1, Math.max(0, Math.floor(self.progress * total)));
              const inRange = self.progress > 0.02 && self.progress < 0.99;
              cards.forEach((card, idx) => {
                // Only light up the single card currently in focus with the spiral tip
                card.classList.toggle('is-lit', inRange && idx === activeIdx);
              });
            }
          }
        });
      }

      gsap.from('.timeline-card', {
        y: 28,
        opacity: 0,
        duration: 0.5,
        ease: 'power2.out',
        stagger: 0.08,
        scrollTrigger: {
          trigger: '.timeline-wrap',
          start: 'top 95%'
        }
      });

      const rows = gsap.utils.toArray('.cert-row');
      rows.forEach((row, idx) => {
        const rule = row.querySelector('.cert-row-rule');
        const fromX = idx % 2 === 0 ? -18 : 18;

        gsap.fromTo(
          row,
          { x: fromX, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.42,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: row,
              start: 'top 99%',
              toggleActions: 'play none none reverse',
              invalidateOnRefresh: true
            }
          }
        );

        if (rule) {
          gsap.fromTo(
            rule,
            { scaleX: 0 },
            {
              scaleX: 1,
              duration: 0.5,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: row,
                start: 'top 99%',
                toggleActions: 'play none none reverse',
                invalidateOnRefresh: true
              }
            }
          );
        }
      });
    }, ref);

    const root = ref.current;
    const unbindOverlap = bindStickyOverlap(() => {
      if (!root) return [];
      return [
        {
          head: root.querySelector('.timeline-head'),
          content: root.querySelector('.timeline-wrap'),
          offset: -4
        },
        {
          head: root.querySelector('.certs-header-row'),
          content: root.querySelector('.cert-index'),
          offset: -4
        }
      ];
    });

    const updateFocusedCert = () => {
      if (!root) return;
      const certRows = Array.from(root.querySelectorAll('.cert-row'));
      if (!certRows.length) return;
      const focusLine = window.innerHeight * 0.56;
      let activeIdx = -1;
      let closestDist = Infinity;

      certRows.forEach((row, idx) => {
        const rect = row.getBoundingClientRect();
        if (rect.top <= window.innerHeight * 0.78 && rect.bottom >= 90) {
          const center = rect.top + rect.height / 2;
          const dist = Math.abs(center - focusLine);
          if (dist < closestDist) {
            closestDist = dist;
            activeIdx = idx;
          }
        }
      });

      certRows.forEach((row, idx) => {
        row.classList.toggle('is-lit', idx === activeIdx);
      });
    };

    const handleRefresh = () => {
      ScrollTrigger.refresh();
      updateFocusedCert();
    };
    window.addEventListener('scroll', updateFocusedCert, { passive: true });
    window.addEventListener('resize', updateFocusedCert);
    window.addEventListener('load', handleRefresh);
    if (document.fonts?.ready) {
      document.fonts.ready.then(handleRefresh);
    }
    ScrollTrigger.refresh();
    updateFocusedCert();

    return () => {
      window.removeEventListener('scroll', updateFocusedCert);
      window.removeEventListener('resize', updateFocusedCert);
      window.removeEventListener('load', handleRefresh);
      unbindOverlap();
      ctx.revert();
    };
  }, []);

  return (
    <section id="experience" ref={ref} className="timeline-section">
      <div className="timeline-inner">
        <div className="roles-sticky-group">
          <div className="timeline-head">
            <RevealHeading eyebrow="04 / Experience" className="section-title">
              Roles &amp; <span className="dim">Leadership</span>
            </RevealHeading>
          </div>

          <div className="timeline-wrap timeline-spiral-wrap">
          <svg
            className="timeline-spiral-svg"
            viewBox="0 0 56 1000"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d={spiralPath}
              fill="none"
              stroke="rgba(255, 255, 255, 0.14)"
              strokeWidth="2"
              vectorEffect="non-scaling-stroke"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              ref={spiralPathRef}
              d={spiralPath}
              fill="none"
              stroke="url(#spiralGrad)"
              strokeWidth="2.5"
              vectorEffect="non-scaling-stroke"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="timeline-spiral-active"
            />
            <defs>
              <linearGradient id="spiralGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#dc2626" />
                <stop offset="50%" stopColor="#ef4444" />
                <stop offset="100%" stopColor="#f43f5e" />
              </linearGradient>
            </defs>
          </svg>

          {EXPERIENCE.map((item, idx) => (
            <article key={`${item.role}-${item.org}`} className="timeline-card">
              <span className="timeline-dot" aria-hidden="true" />
              <div className="timeline-card-left">
                <div className="timeline-card-meta">
                  <span className="timeline-card-index">{String(idx + 1).padStart(2, '0')}</span>
                  <span className="timeline-period">{item.period}</span>
                </div>
                <h3 className="timeline-role">{item.role}</h3>
                <div className="timeline-org">{item.org}</div>
              </div>
              <div className="timeline-card-right">
                <p className="timeline-detail">{item.detail}</p>
              </div>
            </article>
          ))}
        </div>
        </div>

        <div className="certs-block">
          <div className="certs-header-row">
            <RevealHeading eyebrow="04.1 / Verified Credentials" className="section-title">
              Certifications &amp; <span className="dim">Training</span>
            </RevealHeading>
          </div>

          <div className="cert-index">
            {credentials.map((cred) => (
              <div key={cred.title} className="cert-row">
                <span className="cert-row-num">{cred.num}</span>
                <span className="cert-row-title">{cred.title}</span>
                <span className="cert-row-issuer">{cred.issuer}</span>
                <span className="cert-row-cat">{cred.category}</span>
                <span className="cert-row-rule" aria-hidden="true" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
