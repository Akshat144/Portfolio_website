import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, ExternalLink, Github, X } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import RevealHeading from './RevealHeading';

gsap.registerPlugin(ScrollTrigger);

export default function ProjectsSection() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const activeIdxRef = useRef(0);
  const [active, setActive] = useState(null);
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const track = trackRef.current;
      const section = sectionRef.current;
      if (!track || !section) return;

      const total = PROJECTS.length;
      const updateActiveIndex = (progress = 0) => {
        if (!total) return;
        const clamped = Math.max(0, Math.min(1, progress));
        const nextIdx = Math.min(total - 1, Math.max(0, Math.round(clamped * (total - 1))));
        if (nextIdx !== activeIdxRef.current) {
          activeIdxRef.current = nextIdx;
          setActiveIdx(nextIdx);
        }
      };

      const getDistance = () => Math.max(0, track.scrollWidth - window.innerWidth + 32);

      gsap.to(track, {
        x: () => -getDistance(),
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          pin: true,
          scrub: 0.6,
          start: 'top top',
          end: () => `+=${Math.max(700, getDistance())}`,
          invalidateOnRefresh: true,
          onUpdate: (self) => updateActiveIndex(self.progress),
          onRefresh: (self) => updateActiveIndex(self.progress)
        }
      });

      const cards = gsap.utils.toArray('.proj-card', section);
      const sectionRect = section.getBoundingClientRect();
      if (sectionRect.top > window.innerHeight * 0.9) {
        gsap.set(cards, { opacity: 0, y: 20 });
        ScrollTrigger.create({
          trigger: section,
          start: 'top 88%',
          once: true,
          toggleActions: 'play none none none',
          onEnter: () => {
            gsap.to(cards, {
              opacity: 1,
              y: 0,
              duration: 0.55,
              ease: 'power3.out',
              stagger: 0.06,
              clearProps: 'opacity,transform'
            });
          }
        });
      } else {
        gsap.set(cards, { opacity: 1, y: 0, clearProps: 'opacity,transform' });
      }

      updateActiveIndex(0);
    }, sectionRef);

    const handleRefresh = () => ScrollTrigger.refresh();
    const imgs = Array.from(sectionRef.current?.querySelectorAll('img') || []);
    const pendingImgs = imgs.filter((img) => !img.complete);
    pendingImgs.forEach((img) => {
      img.addEventListener('load', handleRefresh, { once: true });
      img.addEventListener('error', handleRefresh, { once: true });
    });

    let activeFonts = true;
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (activeFonts) ScrollTrigger.refresh();
      });
    }

    ScrollTrigger.refresh();
    return () => {
      activeFonts = false;
      pendingImgs.forEach((img) => {
        img.removeEventListener('load', handleRefresh);
        img.removeEventListener('error', handleRefresh);
      });
      ctx.revert();
    };
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setActive(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const totalCount = PROJECTS.length;
  const formattedCurrent = String(activeIdx + 1).padStart(2, '0');
  const formattedTotal = String(totalCount).padStart(2, '0');

  return (
    <section id="projects" ref={sectionRef} className="projects-pin-section">
      <div className="projects-head">
        <RevealHeading eyebrow="01 / Selected Work" className="section-title">
          Shipped <span className="dim">Projects</span>
        </RevealHeading>

        <div className="projects-controls" aria-label="Project count">
          <div className="projects-counter" aria-live="polite">
            <span className="current">{formattedCurrent}</span>
            <span className="sep">/</span>
            <span className="total">{formattedTotal}</span>
          </div>
        </div>
      </div>

      <div ref={trackRef} className="projects-track">
        {PROJECTS.map((project, idx) => {
          const visibleStack = project.stack.slice(0, 3);
          const overflowCount = Math.max(0, project.stack.length - visibleStack.length);

          return (
            <article
              key={project.id}
              className={`proj-card${project.image ? ' has-bg-image' : ''}`}
              onClick={() => setActive(project)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setActive(project);
                }
              }}
            >
              <div className="proj-card-bg" aria-hidden="true">
                {project.image && (
                  <img
                    src={project.image}
                    alt=""
                    className="proj-card-bg-img"
                    decoding="async"
                    referrerPolicy="no-referrer"
                  />
                )}
                <div className="proj-card-bg-scrim" />
              </div>

              <div className="proj-card-body">
                <div className="proj-top">
                  <span>
                    {String(idx + 1).padStart(2, '0')} · {project.code}
                  </span>
                  <span className="proj-status">
                    <span className={`dot ${project.liveUrl ? '' : 'repo'}`} />
                    {project.liveUrl ? 'Live' : 'Repo'}
                  </span>
                </div>

                <h3 className="proj-title">{project.title}</h3>

                <div className="proj-metric-row">
                  <span className="proj-metric">{project.metric}</span>
                  <span className="proj-metric-label">{project.metricLabel}</span>
                </div>

                <p className="proj-summary">{project.shortSummary || project.summary}</p>
              </div>

              <div className="proj-card-footer">
                <div className="proj-tags">
                  {visibleStack.map((tech) => (
                    <span key={tech} className="proj-tag">
                      {tech}
                    </span>
                  ))}
                  {overflowCount > 0 && (
                    <span className="proj-tag-more" title={project.stack.slice(3).join(', ')}>
                      +{overflowCount}
                    </span>
                  )}
                </div>
                <div className="proj-foot">
                  <span className="arrow" aria-hidden="true">
                    <ArrowUpRight size={14} />
                  </span>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {active && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
          onClick={() => setActive(null)}
        >
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-top">
              <div>
                <div className="modal-kicker">
                  {active.code} · {active.year}
                </div>
                <h3 id="modal-title">{active.title}</h3>
              </div>
              <button
                type="button"
                className="modal-close"
                aria-label="Close modal"
                onClick={() => setActive(null)}
              >
                <X size={16} />
              </button>
            </div>

            <div className="modal-metric">
              <strong>{active.metric}</strong>
              <span>{active.metricLabel}</span>
            </div>

            <p className="modal-desc">{active.summary}</p>

            <div className="proj-tags modal-tags">
              {active.stack.map((tech) => (
                <span key={tech} className="proj-tag">
                  {tech}
                </span>
              ))}
            </div>

            <div className="modal-links">
              {active.liveUrl && (
                <a
                  href={active.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-primary"
                >
                  <ExternalLink size={15} /> Open Live App
                </a>
              )}
              <a
                href={active.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-ghost"
              >
                <Github size={15} /> View Source Code
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
