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
  const [active, setActive] = useState(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const track = trackRef.current;
      const section = sectionRef.current;
      if (!track || !section) return;

      const cards = gsap.utils.toArray('.proj-card');
      const updateFocusedCard = (progress = 0) => {
        const total = cards.length;
        if (!total) return;
        const clamped = Math.max(0, Math.min(1, progress));
        const activeIdx = Math.min(total - 1, Math.max(0, Math.round(clamped * (total - 1))));
        cards.forEach((card, idx) => {
          card.classList.toggle('is-focused', idx === activeIdx);
        });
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
          onUpdate: (self) => updateFocusedCard(self.progress),
          onRefresh: (self) => updateFocusedCard(self.progress)
        }
      });

      gsap.fromTo(
        track,
        { opacity: 0, y: 26 },
        {
          opacity: 1,
          y: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: '.projects-head',
            start: 'top 64%',
            end: 'top 46%',
            scrub: true,
            invalidateOnRefresh: true
          }
        }
      );

      updateFocusedCard(0);
    }, sectionRef);

    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setActive(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const handleCardMove = (e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rx = ((y / rect.height) - 0.5) * -7;
    const ry = ((x / rect.width) - 0.5) * 7;
    card.style.setProperty('--mx', `${x}px`);
    card.style.setProperty('--my', `${y}px`);
    card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg)`;
  };

  const handleCardLeave = (e) => {
    e.currentTarget.style.transform = '';
  };

  return (
    <section id="projects" ref={sectionRef} className="projects-pin-section">
      <div className="projects-head">
        <RevealHeading eyebrow="01 / Selected Work" className="section-title">
          Shipped <span className="dim">Projects</span>
        </RevealHeading>
      </div>

      <div ref={trackRef} className="projects-track">
        {PROJECTS.map((project, idx) => (
          <article
            key={project.id}
            className="proj-card"
            onClick={() => setActive(project)}
            onMouseMove={handleCardMove}
            onMouseLeave={handleCardLeave}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setActive(project);
              }
            }}
          >
            <div>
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

              <p className="proj-summary">{project.summary}</p>
            </div>

            <div>
              <div className="proj-tags">
                {project.stack.slice(0, 4).map((tech) => (
                  <span key={tech} className="proj-tag">
                    {tech}
                  </span>
                ))}
              </div>
              <div className="proj-foot">
                <span>Inspect Case Study</span>
                <span className="arrow" aria-hidden="true">
                  <ArrowUpRight size={14} />
                </span>
              </div>
            </div>
          </article>
        ))}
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

            <div className="proj-tags">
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
