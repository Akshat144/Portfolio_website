import { useEffect, useState } from 'react';
import { ArrowUpRight, Check, Copy, Download } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function Footer() {
  const [copied, setCopied] = useState(false);
  const [time, setTime] = useState('');
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  useEffect(() => {
    const tick = () => {
      const str = new Intl.DateTimeFormat('en-IN', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
        timeZone: 'Asia/Kolkata'
      }).format(new Date());
      setTime(`${str} IST`);
    };
    tick();
    const id = setInterval(tick, 30000);
    return () => clearInterval(id);
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Message from ${form.name || 'Visitor'}`);
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`);
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  return (
    <footer id="contact" className="footer-section">
      <div className="footer-inner">
        <div className="footer-grid">
          <div>
            <div className="section-eyebrow">Contact</div>
            <h2 className="footer-headline">
              Let’s build something <span>real</span>
            </h2>

            <div className="footer-email-row">
              <button type="button" className="copy-email-btn" onClick={copyEmail}>
                {copied ? <Check size={16} strokeWidth={1.5} /> : <Copy size={16} strokeWidth={1.5} />}
                <span>{copied ? 'Email copied' : PROFILE.email}</span>
              </button>

              <a
                href={PROFILE.resume}
                target="_blank"
                rel="noreferrer"
                className="btn-ghost"
              >
                <Download size={16} strokeWidth={1.5} /> Resume PDF
              </a>
            </div>
          </div>

          <form className="footer-form-card" onSubmit={handleSubmit}>
            <div className="field">
              <label htmlFor="f-name">Name</label>
              <input
                id="f-name"
                type="text"
                placeholder="Your name"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </div>
            <div className="field">
              <label htmlFor="f-email">Email</label>
              <input
                id="f-email"
                type="email"
                placeholder="you@company.com"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
            </div>
            <div className="field">
              <label htmlFor="f-msg">Message</label>
              <textarea
                id="f-msg"
                rows="3"
                placeholder="Role or project details"
                required
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
              />
            </div>
            <button type="submit" className="btn-primary" style={{ width: '100%' }}>
              Send message <ArrowUpRight size={16} strokeWidth={1.5} />
            </button>
          </form>
        </div>

        <div className="footer-bottom">
          <span>© 2026 {PROFILE.name} · {PROFILE.location}</span>
          <span>Local time · {time || 'IST'}</span>
          <div className="footer-socials">
            <a href={PROFILE.github} target="_blank" rel="noreferrer">
              GitHub <ArrowUpRight size={14} strokeWidth={1.5} />
            </a>
            <a href={PROFILE.linkedin} target="_blank" rel="noreferrer">
              LinkedIn <ArrowUpRight size={14} strokeWidth={1.5} />
            </a>
            <a href={PROFILE.linktree} target="_blank" rel="noreferrer">
              Linktree <ArrowUpRight size={14} strokeWidth={1.5} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
