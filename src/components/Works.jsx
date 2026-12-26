import { ArrowUpRight, Github } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';

export default function Works() {
  return (
    <section id="work" className="works-section">
      <div className="works-sticky-head">
        <div>
          <span className="eyebrow">02 — Selected Works</span>
          <h2 className="display-title">
            Shipped <span className="serif-italic">projects.</span>
          </h2>
        </div>
        <span className="works-count">01 — 0{PROJECTS.length}</span>
      </div>

      <div className="works-deck">
        {PROJECTS.map((proj, idx) => (
          <article
            key={proj.id}
            className={`work-card tone-${proj.tone}`}
            style={{
              top: `${204 + idx * 34}px`,
              zIndex: idx + 1
            }}
          >
            <div className="work-tab">
              <span>
                {proj.id} / {proj.code}
              </span>
              <span>{proj.title}</span>
              <span>{proj.year}</span>
            </div>

            <div className="work-body">
              <div>
                <h3 className="work-title">{proj.title}</h3>
                <p className="work-summary">{proj.summary}</p>
                <div className="work-tags">
                  {proj.stack.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
              </div>

              <div className="work-right">
                <div className="work-metric">{proj.metric}</div>
                <div className="work-metric-label">{proj.metricLabel}</div>
                <div className="work-actions">
                  {proj.liveUrl && (
                    <a
                      href={proj.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="work-btn solid"
                    >
                      Live App <ArrowUpRight size={13} />
                    </a>
                  )}
                  <a
                    href={proj.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="work-btn ghost"
                  >
                    <Github size={13} /> Code
                  </a>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
