import { useEffect, useMemo, useRef } from 'react';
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
    // Uniform vertical progression minus cos*ry creates genuine overlapping coiled loops
    const y = ry + t * pitch - Math.cos(angle) * ry * 0.62;
    parts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(2)} ${y.toFixed(2)}`);
  }

  return parts.join(' ');
}

export default function ExperienceSection() {
  const ref = useRef(null);
  const spiralPathRef = useRef(null);
  const spiralPath = useMemo(() => buildCoiledSpiralPath(11, 56, 1000), []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const path = spiralPathRef.current;
      if (path) {
        const length = path.getTotalLength();
        gsap.set(path, {
          strokeDasharray: length,
          strokeDashoffset: length
        });

        // scrub: true with uniform pitch locks the leading red coil tip right at the vertical middle (50%) of the screen
        gsap.to(path, {
          strokeDashoffset: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: '.timeline-wrap',
            start: 'top 50%',
            end: 'bottom 50%',
            scrub: true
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
          <div className="section-eyebrow">04 / Experience</div>
          <h2 className="section-title">
            Roles &amp; <span className="dim">Leadership</span>
          </h2>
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

        <div className="certs-block">
          <div className="certs-header-row">
            <div>
              <div className="section-eyebrow" style={{ marginBottom: 8 }}>
                04.1 / Verified Credentials
              </div>
              <h3 className="certs-heading">
                Certifications &amp; <span className="dim">Training</span>
              </h3>
            </div>
            <div className="certs-badge">
              <ShieldCheck size={14} aria-hidden="true" />
              <span>{credentials.length} Verified</span>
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
                    <span className="cred-num">{cred.num}</span>
                    <span className="cred-cat">{cred.category}</span>
                  </div>
                </div>
                <div className="cred-body">
                  <div className="cred-issuer">{cred.issuer}</div>
                  <h4 className="cred-title">{cred.title}</h4>
                </div>
                <div className="cred-foot">
                  <Award size={13} aria-hidden="true" />
                  <span>Verified Credential</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
