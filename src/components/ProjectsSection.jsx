import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, ExternalLink, Github, X } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import RevealHeading from './RevealHeading';

gsap.registerPlugin(ScrollTrigger);

const CLONE_COUNT = 3;
const TOTAL_PROJECTS = PROJECTS.length;
const LOOP_ITEMS = [
  // Tail clones placed to the left of project 01 so the left side is never blank
  ...PROJECTS.slice(-CLONE_COUNT).map((project, i) => ({
    project,
    realIdx: TOTAL_PROJECTS - CLONE_COUNT + i,
    loopKey: `pre-${project.id}-${i}`,
    isClone: true
  })),
  // Primary project cards (centered from 01 -> 06 during scroll)
  ...PROJECTS.map((project, i) => ({
    project,
    realIdx: i,
    loopKey: `main-${project.id}`,
    isClone: false
  })),
  // Head clones placed to the right of project 06 for continuous infinity framing
  ...PROJECTS.slice(0, CLONE_COUNT).map((project, i) => ({
    project,
    realIdx: i,
    loopKey: `post-${project.id}-${i}`,
    isClone: true
  }))
];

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

      const cards = gsap.utils.toArray('.proj-card', section);
      if (!cards.length) return;

      const total = PROJECTS.length;
      const firstRealIdx = CLONE_COUNT;
      const lastRealIdx = CLONE_COUNT + total - 1;

      const updateActiveIndex = (nextIdx) => {
        if (nextIdx !== activeIdxRef.current) {
          activeIdxRef.current = nextIdx;
          setActiveIdx(nextIdx);
        }
      };

      let bounds = { startX: 0, endX: 0, travel: 0, vc: 0, centers: [], step: 400 };

      const measure = () => {
        const vw = window.innerWidth;
        const vc = vw / 2;
        const centers = cards.map((card) => card.offsetLeft + card.offsetWidth / 2);
        const firstCenter = centers[firstRealIdx] ?? centers[0] ?? 0;
        const lastCenter = centers[lastRealIdx] ?? centers[centers.length - 1] ?? firstCenter;
        const step =
          total > 1
            ? Math.max(120, (lastCenter - firstCenter) / (total - 1))
            : Math.max(240, cards[0].offsetWidth + 24);
        const startX = vc - firstCenter;
        const endX = vc - lastCenter;
        const travel = Math.max(0, startX - endX);
        bounds = { startX, endX, travel, vc, centers, step };
        return bounds;
      };

      const applyFocus = (trackX) => {
        const { vc, centers, step } = bounds;
        const isMobile = window.innerWidth <= 768;
        let closestIdx = 0;
        let closestDist = Infinity;

        cards.forEach((card, i) => {
          const cardScreenCenter = centers[i] + trackX;
          const dist = Math.abs(cardScreenCenter - vc) / step;

          if (dist < closestDist) {
            closestDist = dist;
            closestIdx = i;
          }

          // Smooth falloff curves matching the reference zoom & background fade
          const t1 = Math.min(1, dist);
          const easeFocus = Math.pow(1 - t1, 1.35); // 1 at center -> 0 at 1 card away
          const farFactor = Math.min(1, Math.max(0, dist - 1));

          const activeScale = isMobile ? 1.03 : 1.08;
          const nearScale = isMobile ? 0.88 : 0.84;
          const farScale = isMobile ? 0.82 : 0.75;
          const scale =
            dist <= 1
              ? nearScale + (activeScale - nearScale) * easeFocus
              : nearScale - (nearScale - farScale) * farFactor;

          const activeY = isMobile ? -6 : -12;
          const nearY = isMobile ? 12 : 22;
          const farY = isMobile ? 18 : 34;
          const yOffset =
            dist <= 1
              ? nearY + (activeY - nearY) * easeFocus
              : nearY + (farY - nearY) * farFactor;

          const opacity =
            dist <= 1
              ? 0.56 + 0.44 * easeFocus
              : Math.max(0.28, 0.56 - 0.28 * farFactor);

          const imgGray = Math.min(1, Math.pow(t1, 0.82));
          const cardGray = Math.min(0.92, Math.pow(t1, 0.9) * 0.92);
          const imgOpacity =
            dist <= 1
              ? 0.2 + 0.34 * easeFocus
              : Math.max(0.1, 0.2 - 0.1 * farFactor);
          const imgScale = 1 + 0.08 * easeFocus;

          card.style.setProperty('--focus', easeFocus.toFixed(3));
          card.style.setProperty('--card-scale', scale.toFixed(4));
          card.style.setProperty('--card-y', `${yOffset.toFixed(1)}px`);
          card.style.setProperty('--card-opacity', opacity.toFixed(3));
          card.style.setProperty('--card-gray', cardGray.toFixed(3));
          card.style.setProperty('--img-gray', imgGray.toFixed(3));
          card.style.setProperty('--img-opacity', imgOpacity.toFixed(3));
          card.style.setProperty('--img-scale', imgScale.toFixed(4));
          card.style.zIndex = String(Math.round(20 - Math.min(15, dist * 6)));
        });

        cards.forEach((card, i) => {
          card.dataset.active = i === closestIdx ? 'true' : 'false';
        });

        const closestRealIdx = Number(cards[closestIdx]?.dataset.realIndex ?? 0);
        updateActiveIndex(Math.min(total - 1, Math.max(0, closestRealIdx)));
      };

      measure();
      gsap.set(track, { x: bounds.startX });
      applyFocus(bounds.startX);

      const tween = gsap.fromTo(
        track,
        { x: () => measure().startX },
        {
          x: () => bounds.endX,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            pin: true,
            scrub: 0.65,
            start: 'top top',
            end: () => `+=${Math.max(900, measure().travel * 1.15)}`,
            invalidateOnRefresh: true,
            onUpdate: () => {
              const currentX = Number(gsap.getProperty(track, 'x')) || 0;
              applyFocus(currentX);
            },
            onRefresh: () => {
              const currentX = Number(gsap.getProperty(track, 'x')) || bounds.startX;
              applyFocus(currentX);
            }
          }
        }
      );

      // Gentle entrance on the stage wrapper so per-card focus transforms stay undisturbed
      const stage = section.querySelector('.projects-stage');
      if (stage) {
        const sectionRect = section.getBoundingClientRect();
        if (sectionRect.top > window.innerHeight * 0.9) {
          gsap.set(stage, { opacity: 0, y: 24 });
          ScrollTrigger.create({
            trigger: section,
            start: 'top 88%',
            once: true,
            onEnter: () => {
              gsap.to(stage, {
                opacity: 1,
                y: 0,
                duration: 0.65,
                ease: 'power3.out',
                clearProps: 'opacity,transform'
              });
            }
          });
        } else {
          gsap.set(stage, { opacity: 1, y: 0, clearProps: 'opacity,transform' });
        }
      }

      // Ensure initial state is applied cleanly
      applyFocus(Number(gsap.getProperty(track, 'x')) || bounds.startX);

      return () => {
        tween.kill();
      };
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

      <div className="projects-stage">
        <div ref={trackRef} className="projects-track">
          {LOOP_ITEMS.map(({ project, realIdx, loopKey, isClone }, loopIdx) => {
            const visibleStack = project.stack.slice(0, 3);
            const overflowCount = Math.max(0, project.stack.length - visibleStack.length);

            return (
              <article
                key={loopKey}
                className={`proj-card${project.image ? ' has-bg-image' : ''}`}
                data-active={loopIdx === CLONE_COUNT ? 'true' : 'false'}
                data-real-index={realIdx}
                data-clone={isClone ? 'true' : 'false'}
                aria-hidden={isClone ? 'true' : undefined}
                onClick={() => setActive(project)}
                role={isClone ? undefined : 'button'}
                tabIndex={isClone ? -1 : 0}
                onKeyDown={(e) => {
                  if (isClone) return;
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
                    {String(realIdx + 1).padStart(2, '0')} · {project.code}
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
