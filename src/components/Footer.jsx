import { useEffect, useState } from 'react';
import { ArrowUpRight, Download } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function Footer() {
  const [time, setTime] = useState('');
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const updateClock = () => {
      const formatted = new Intl.DateTimeFormat('en-IN', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
        timeZone: 'Asia/Kolkata'
      }).format(new Date());
      setTime(`${formatted} IST`);
    };
    updateClock();
    const id = setInterval(updateClock, 30000);
    return () => clearInterval(id);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${form.name || 'Visitor'}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <>
      <section id="contact" className="contact-banner">
        <div className="contact-banner-inner">
          <div className="contact-form-card">
            <div className="contact-form-head">Akshat®</div>
            <form className="contact-form-body" onSubmit={handleSubmit}>
              <h3>Reach Out to Me</h3>
              <div className="form-field">
                <label htmlFor="contact-name">Name</label>
                <input
                  id="contact-name"
                  type="text"
                  placeholder="Your name"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </div>
              <div className="form-field">
                <label htmlFor="contact-email">Email</label>
                <input
                  id="contact-email"
                  type="email"
                  placeholder="you@company.com"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </div>
              <div className="form-field">
                <label htmlFor="contact-message">Message</label>
                <textarea
                  id="contact-message"
                  rows="3"
                  placeholder="Tell me about the role or project..."
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                />
              </div>
              <button type="submit" className="form-submit">
                {sent ? 'Opening Mail App…' : 'Your Message'}
              </button>
            </form>
          </div>

          <div className="contact-copy">
            <div className="eyebrow-pill dark">Direct Contact</div>
            <h2>
              Let’s Build
              <br />
              Together
            </h2>
            <span className="contact-spark" aria-hidden="true">✦</span>
            <h4>Results-Driven Engineering</h4>
            <p>
              Shipping production RAG systems, multi-agent tools, and clean full-stack web
              applications from Indore, India.
            </p>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="footer-inner">
          <div className="footer-top">
            <div>
              <p className="footer-mission">
                Focused on engineering intelligent AI pipelines and clean, responsive web products
                that hold up for real users.
              </p>
              <a href={`mailto:${PROFILE.email}`} className="footer-email">
                {PROFILE.email}
              </a>
            </div>

            <div className="footer-resume-box">
              <label>Latest Curriculum Vitae</label>
              <a
                href={PROFILE.resume}
                target="_blank"
                rel="noreferrer"
                className="footer-resume-btn"
              >
                <Download size={14} />
                Download Resume PDF
              </a>
            </div>
          </div>

          <div className="footer-bottom">
            <div className="footer-cols">
              <div className="footer-col">
                <h5>Navigation</h5>
                <ul>
                  <li><a href="#home">Home</a></li>
                  <li><a href="#about">About</a></li>
                  <li><a href="#projects">Projects</a></li>
                  <li><a href="#achievements">Achievements</a></li>
                  <li><a href="#experience">Experience</a></li>
                </ul>
              </div>
              <div className="footer-col">
                <h5>Connect</h5>
                <ul>
                  <li>
                    <a href={PROFILE.github} target="_blank" rel="noreferrer">
                      GitHub <ArrowUpRight size={12} />
                    </a>
                  </li>
                  <li>
                    <a href={PROFILE.linkedin} target="_blank" rel="noreferrer">
                      LinkedIn <ArrowUpRight size={12} />
                    </a>
                  </li>
                  <li>
                    <a href={PROFILE.linktree} target="_blank" rel="noreferrer">
                      Linktree <ArrowUpRight size={12} />
                    </a>
                  </li>
                  <li>
                    <a href={`mailto:${PROFILE.email}`}>
                      Email <ArrowUpRight size={12} />
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            <div className="footer-wordmark" aria-hidden="true">
              Akshat<sup>®</sup>
            </div>
          </div>
        </div>
      </footer>

      <div className="copyright-bar">
        <span>© 2026 {PROFILE.name} · {PROFILE.location}</span>
        <span>Local Time · {time || 'IST'}</span>
      </div>
    </>
  );
}
