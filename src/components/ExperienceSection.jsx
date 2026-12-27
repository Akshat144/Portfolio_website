import { useEffect, useMemo, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { EXPERIENCE } from '../data/portfolioData';
import RevealHeading from './RevealHeading';
import CertTimelineMap from './CertTimelineMap';
import { bindStickyOverlap } from '../utils/stickyHeading';

gsap.registerPlugin(ScrollTrigger);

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
                card.classList.toggle('is-lit', inRange && idx === activeIdx);
              });
            }
          }
        });
      }

      const revealOnce = (targetSelector, triggerSelector) => {
        const targets = gsap.utils.toArray(targetSelector, ref.current);
        const triggerEl = ref.current?.querySelector(triggerSelector);
        if (!targets.length || !triggerEl) return;

        const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
        const rect = triggerEl.getBoundingClientRect();
        if (prefersReduced || rect.top <= window.innerHeight * 0.92) {
          gsap.set(targets, { opacity: 1, y: 0, clearProps: 'opacity,transform' });
          return;
        }

        gsap.set(targets, { opacity: 0, y: 26 });
        ScrollTrigger.create({
          trigger: triggerEl,
          start: 'top 90%',
          once: true,
          onEnter: () => {
            gsap.to(targets, {
              opacity: 1,
              y: 0,
              duration: 0.55,
              ease: 'power3.out',
              clearProps: 'opacity,transform'
            });
          }
        });
      };

      revealOnce('.timeline-wrap', '.timeline-head');
      revealOnce('.cert-map', '.certs-header-row');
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
          content: root.querySelector('.cert-map'),
          offset: -4
        }
      ];
    });

    const handleRefresh = () => ScrollTrigger.refresh();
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

  return (
    <section id="experience" ref={ref} className="timeline-section">
      <div className="timeline-inner">
        <div className="roles-sticky-group">
          <div className="timeline-head">
            <RevealHeading eyebrow="03 / Experience" className="section-title">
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
                stroke="rgba(255, 255, 255, 0.12)"
                strokeWidth="1.5"
                vectorEffect="non-scaling-stroke"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                ref={spiralPathRef}
                d={spiralPath}
                fill="none"
                stroke="#dc2626"
                strokeWidth="1.8"
                vectorEffect="non-scaling-stroke"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="timeline-spiral-active"
              />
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
            <RevealHeading eyebrow="03.1 / Verified Credentials" className="section-title">
              Certifications &amp; <span className="dim">Training</span>
            </RevealHeading>
          </div>

          <CertTimelineMap />
        </div>
      </div>
    </section>
  );
}
