import { EXPERIENCE, CERTIFICATIONS } from '../data/portfolioData';

export default function ExperienceLedger() {
  return (
    <section id="experience" className="ds-ledger">
      <div className="ds-section-label">
        <span>Experience &amp; Leadership</span>
        <span>2024 — 2026</span>
      </div>

      <div className="ds-ledger-rows">
        {EXPERIENCE.map((item) => (
          <div key={item.role + item.org} className="ds-ledger-row">
            <div className="ds-ledger-period">{item.period}</div>
            <div>
              <div className="ds-ledger-role">{item.role}</div>
              <div className="ds-ledger-org">{item.org}</div>
            </div>
            <p className="ds-ledger-detail">{item.detail}</p>
          </div>
        ))}
      </div>

      <div className="ds-section-label" style={{ marginTop: 64 }}>
        <span>Certifications &amp; Training</span>
        <span>{CERTIFICATIONS.length} Verified</span>
      </div>
      <div className="ds-certs-grid">
        {CERTIFICATIONS.map((c) => (
          <div key={c}>{c}</div>
        ))}
      </div>
    </section>
  );
}
