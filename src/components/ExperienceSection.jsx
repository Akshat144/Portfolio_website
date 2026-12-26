import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Award, BadgeCheck, Code2, Cpu, RotateCw, Sparkles } from 'lucide-react';
import { CERTIFICATIONS, EXPERIENCE } from '../data/portfolioData';
import RevealHeading from './RevealHeading';
import { bindStickyOverlap } from '../utils/stickyHeading';

gsap.registerPlugin(ScrollTrigger);

const CERT_CATEGORIES = ['All', 'AI & Data', 'Core CS', 'Engineering', 'Applied'];

const CERT_NOTES = {
  'AI for Data Analysis (Coursera)': 'Applied AI workflows for exploratory analysis, insights generation, and structured reporting.',
  'Data Structures & Algorithms': 'Problem-solving foundation across trees, graphs, dynamic programming, and complexity tuning.',
  'Python Developer': 'Production Python fundamentals, automation scripts, data parsing, and clean modular design.',
  'Software Engineer & Java': 'Core software engineering assessments covering OOP, Java collections, and algorithmic rigor.',
  'Java Foundations': 'Oracle-verified mastery of Java syntax, types, control flow, and object-oriented patterns.',
  'GenAI Data Analytics': 'Industry simulation exploring generative AI analytics pipelines and business storytelling.',
  'C Programming Training': 'Low-level systems fluency covering pointers, memory management, and compiled execution.',
  'Robotics Workshop': 'Hands-on hardware/software integration workshop hosted by MANIT Bhopal.',
  'HackShield & Design Unlocked': 'Competitive security & product design workshops organized by MU ACM.'
};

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
    category,
    note: CERT_NOTES[title] || `Verified ${category.toLowerCase()} credential awarded by ${issuer}.`
  };
}

function getCategoryIcon(category) {
  switch (category) {
    case 'AI & Data':
      return Sparkles;
    case 'Engineering':
      return Code2;
    case 'Applied':
      return Cpu;
    default:
      return Award;
  }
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
  const certGridRef = useRef(null);
  const hasScrolledCertsRef = useRef(false);
  const [activeCategory, setActiveCategory] = useState('All');
  const [flippedMap, setFlippedMap] = useState({});

  const spiralPath = useMemo(() => buildCoiledSpiralPath(11, 56, 1000), []);
  const credentials = useMemo(() => CERTIFICATIONS.map(parseCert), []);

  const categoryCounts = useMemo(() => {
    const counts = { All: credentials.length };
    credentials.forEach((c) => {
      counts[c.category] = (counts[c.category] || 0) + 1;
    });
    return counts;
  }, [credentials]);

  const visibleCreds = useMemo(
    () =>
      activeCategory === 'All'
        ? credentials
        : credentials.filter((c) => c.category === activeCategory),
    [activeCategory, credentials]
  );

  const toggleFlip = (title) => {
    setFlippedMap((prev) => ({ ...prev, [title]: !prev[title] }));
  };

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

      // Unique 3D perspective unfold wave for the credential cards on first scroll
      const certCards = gsap.utils.toArray('.cert-vault-card');
      if (certCards.length) {
        gsap.fromTo(
          certCards,
          {
            rotateX: -56,
            y: 44,
            scale: 0.92,
            opacity: 0,
            transformPerspective: 1000,
            transformOrigin: 'center top'
          },
          {
            rotateX: 0,
            y: 0,
            scale: 1,
            opacity: 1,
            duration: 0.7,
            ease: 'power3.out',
            stagger: { amount: 0.42, from: 'start' },
            clearProps: 'transform',
            scrollTrigger: {
              trigger: '.cert-vault-grid',
              start: 'top 88%',
              once: true,
              onEnter: () => {
                hasScrolledCertsRef.current = true;
              }
            }
          }
        );
      }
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
          content: root.querySelector('.cert-vault-shell'),
          offset: -4
        }
      ];
    });

    const handleRefresh = () => {
      ScrollTrigger.refresh();
    };
    window.addEventListener('load', handleRefresh);
    if (document.fonts?.ready) {
      document.fonts.ready.then(handleRefresh);
    }
    ScrollTrigger.refresh();

    return () => {
      window.removeEventListener('load', handleRefresh);
      unbindOverlap();
      ctx.revert();
    };
  }, []);

  // Re-trigger snappy 3D unfold wave when user switches category filter
  useEffect(() => {
    if (!hasScrolledCertsRef.current || !certGridRef.current) return;
    const cards = certGridRef.current.querySelectorAll('.cert-vault-card');
    if (!cards.length) return;
    gsap.fromTo(
      cards,
      {
        rotateX: -48,
        y: 26,
        scale: 0.94,
        opacity: 0,
        transformPerspective: 950,
        transformOrigin: 'center top'
      },
      {
        rotateX: 0,
        y: 0,
        scale: 1,
        opacity: 1,
        duration: 0.48,
        ease: 'power3.out',
        stagger: 0.045,
        clearProps: 'transform'
      }
    );
  }, [activeCategory]);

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

          <div className="cert-vault-shell">
            <div className="cert-filter-bar" role="tablist" aria-label="Filter certifications by track">
              {CERT_CATEGORIES.map((cat) => {
                const isActive = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`cert-filter-pill ${isActive ? 'is-active' : ''}`}
                    onClick={() => setActiveCategory(cat)}
                  >
                    <span>{cat}</span>
                    <span className="cert-filter-count">{categoryCounts[cat] || 0}</span>
                  </button>
                );
              })}
            </div>

            <div ref={certGridRef} className="cert-vault-grid">
              {visibleCreds.map((cred) => {
                const Icon = getCategoryIcon(cred.category);
                const isFlipped = Boolean(flippedMap[cred.title]);
                return (
                  <div
                    key={cred.title}
                    className={`cert-vault-card ${isFlipped ? 'is-flipped' : ''}`}
                    role="button"
                    tabIndex={0}
                    aria-pressed={isFlipped}
                    aria-label={`${cred.title} by ${cred.issuer}. Press to flip for details.`}
                    onClick={() => toggleFlip(cred.title)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        toggleFlip(cred.title);
                      }
                    }}
                  >
                    <div className="cert-vault-beam" aria-hidden="true" />
                    <div className="cert-flipper">
                      {/* FRONT FACE */}
                      <div className="cert-face cert-front">
                        <span className="cert-sheen" aria-hidden="true" />
                        <div className="cert-card-top">
                          <span className="cert-emblem" aria-hidden="true">
                            <Icon size={16} />
                          </span>
                          <span className="cert-card-num">{cred.num}</span>
                        </div>

                        <div className="cert-card-body">
                          <div className="cert-issuer-line">{cred.issuer}</div>
                          <h3 className="cert-card-title">{cred.title}</h3>
                        </div>

                        <div className="cert-card-foot">
                          <span className="cert-track-badge">{cred.category}</span>
                          <span className="cert-flip-hint">
                            <RotateCw size={12} /> Flip
                          </span>
                        </div>
                      </div>

                      {/* BACK FACE */}
                      <div className="cert-face cert-back">
                        <div className="cert-card-top">
                          <span className="cert-verified-pill">
                            <BadgeCheck size={13} /> Verified
                          </span>
                          <span className="cert-card-num">{cred.num}</span>
                        </div>

                        <div className="cert-back-body">
                          <div className="cert-back-issuer">{cred.issuer}</div>
                          <p className="cert-back-note">{cred.note}</p>
                        </div>

                        <div className="cert-card-foot">
                          <span className="cert-track-badge is-bright">{cred.category}</span>
                          <span className="cert-flip-hint">
                            <RotateCw size={12} /> Front
                          </span>
                        </div>
                        <span className="cert-back-bar" aria-hidden="true" />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
