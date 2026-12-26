import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, ExternalLink, Github, X } from 'lucide-react';
import { PROFILE, PROJECTS } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

const PREVIEW_TONES = ['dark', 'orange', 'light', 'dark', 'orange', 'light'];

export default function ProjectsSection() {
  const sectionRef = useRef(null);
  const [active, setActive] = useState(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.project-row', {
        y: 28,
        opacity: 0,
        duration: 0.7,
        ease: 'power3.out',
        stagger: 0.07,
        scrollTrigger: {
          trigger: '.projects-list',
          start: 'top 80%'
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setActive(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <section id="projects" ref={sectionRef} className="projects-section">
      <div className="projects-inner">
        <div className="projects-header">
          <div className="eyebrow-pill">Selected Work</div>
          <h2 className="two-tone-heading projects-title">
            Powerful <span className="muted">AI &amp; web</span>
            <br />
            projects <span className="muted">built to ship</span>
          </h2>
        </div>

        <div className="projects-list">
          {PROJECTS.map((project, idx) => {
            const tone = PREVIEW_TONES[idx % PREVIEW_TONES.length];
            const indexLabel = String(idx + 1).padStart(3, '0');

            return (
              <article key={project.id} className="project-row">
                <div className="project-num">{indexLabel}</div>

                <div className="project-body">
                  <button
                    type="button"
                    className="project-name"
                    style={{ textAlign: 'left' }}
                    onClick={() => setActive(project)}
                  >
                    {project.title}
                  </button>

                  <p className="project-summary">{project.summary}</p>

                  <div className="project-tags">
                    {project.stack.map((tech) => (
                      <span key={tech} className="project-tag">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="project-actions">
                    <button
                      type="button"
                      className="btn-orange-box"
                      onClick={() => setActive(project)}
                    >
                      <span>View Project</span>
                      <span className="arrow-sq" aria-hidden="true">
                        <ArrowUpRight size={14} />
                      </span>
                    </button>
                  </div>
                </div>

                <div
                  role="button"
                  tabIndex={0}
                  className={`project-preview tone-${tone}`}
                  onClick={() => setActive(project)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActive(project);
                    }
                  }}
                  aria-label={`Open case study for ${project.title}`}
                >
                  <div className="preview-top">
                    <span>{project.code} · {project.year}</span>
                    <span className="preview-live-dot" title={project.liveUrl ? 'Live app' : 'GitHub repo'} />
                  </div>
                  <div>
                    <div className="preview-metric">{project.metric}</div>
                    <div className="preview-label">{project.metricLabel}</div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="projects-footer-cta">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            className="btn-orange-box"
          >
            <span>All Projects on GitHub</span>
            <span className="arrow-sq" aria-hidden="true">
              <ArrowUpRight size={14} />
            </span>
          </a>
        </div>
      </div>

      {active && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
          onClick={() => setActive(null)}
        >
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-head">
              <div>
                <div className="code">{active.code} · {active.year}</div>
                <h3 id="modal-project-title">{active.title}</h3>
              </div>
              <button
                type="button"
                className="modal-close"
                aria-label="Close modal"
                onClick={() => setActive(null)}
              >
                <X size={18} />
              </button>
            </div>
            <div className="modal-body">
              <div className="modal-metric-box">
                <strong>{active.metric}</strong>
                <span>{active.metricLabel}</span>
              </div>
              <p>{active.summary}</p>
              <div className="project-tags">
                {active.stack.map((tech) => (
                  <span key={tech} className="project-tag">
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
                    className="modal-btn-dark"
                  >
                    <ExternalLink size={14} />
                    Open Live App
                  </a>
                )}
                <a
                  href={active.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="modal-btn-outline"
                >
                  <Github size={14} />
                  View Source Code
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
