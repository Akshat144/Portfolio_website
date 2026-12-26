import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CERTIFICATIONS, EXPERIENCE } from '../data/portfolioData';
import RevealHeading from './RevealHeading';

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

const CATEGORIES = ['All', 'AI & Data', 'Engineering', 'Core CS', 'Applied'];

export default function ExperienceSection() {
  const ref = useRef(null);
  const spiralPathRef = useRef(null);
  const [filter, setFilter] = useState('All');

  const spiralPath = useMemo(() => buildCoiledSpiralPath(11, 56, 1000), []);
  const credentials = useMemo(() => CERTIFICATIONS.map(parseCert), []);
  const visibleCreds = useMemo(
    () => (filter === 'All' ? credentials : credentials.filter((c) => c.category === filter)),
    [credentials, filter]
  );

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
        y: 36,
        opacity: 0,
        duration: 0.72,
        ease: 'power3.out',
        stagger: 0.1,
        scrollTrigger: {
          trigger: '.timeline-wrap',
          start: 'top 76%'
        }
      });
    }, ref);

    const root = ref.current;
    const updateOverlaps = () => {
      if (!root) return;
      const pairs = [
        ['.timeline-head', '.timeline-wrap'],
        ['.certs-header-row', '.cert-index']
      ];
      pairs.forEach(([headSel, contentSel]) => {
        const head = root.querySelector(headSel);
        const content = root.querySelector(contentSel);
        if (!head || !content) return;
        const hRect = head.getBoundingClientRect();
        const cRect = content.getBoundingClientRect();
        const overlapping = cRect.top < hRect.bottom - 4 && cRect.bottom > hRect.top;
        head.classList.toggle('is-overlapping', overlapping);
      });
    };

    window.addEventListener('scroll', updateOverlaps, { passive: true });
    window.addEventListener('resize', updateOverlaps);
    updateOverlaps();

    return () => {
      window.removeEventListener('scroll', updateOverlaps);
      window.removeEventListener('resize', updateOverlaps);
      ctx.revert();
    };
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const rows = gsap.utils.toArray('.cert-row');
      rows.forEach((row, idx) => {
        const rule = row.querySelector('.cert-row-rule');
        const fromX = idx % 2 === 0 ? -24 : 24;

        gsap.fromTo(
          row,
          { x: fromX, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: row,
              start: 'top 78%',
              end: 'top 54%',
              scrub: true,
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
              ease: 'none',
              scrollTrigger: {
                trigger: row,
                start: 'top 76%',
                end: 'top 48%',
                scrub: true,
                invalidateOnRefresh: true
              }
            }
          );
        }
      });
    }, ref);

    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, [filter]);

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
            <RevealHeading eyebrow="04.1 / Verified Credentials" as="h3" className="certs-heading">
              Certifications &amp; <span className="dim">Training</span>
            </RevealHeading>

            <div className="cert-filters" role="tablist" aria-label="Filter certifications">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={filter === cat}
                  className={`cert-filter-btn ${filter === cat ? 'active' : ''}`}
                  onClick={() => setFilter(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="cert-index">
            {visibleCreds.map((cred) => (
              <div key={`${filter}-${cred.title}`} className="cert-row">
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
