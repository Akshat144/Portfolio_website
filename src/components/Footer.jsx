import { useEffect, useState } from 'react';
import { ArrowUpRight, Check, Copy, Download, Loader2 } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import RevealHeading from './RevealHeading';

const FORM_ENDPOINT = `https://formsubmit.co/ajax/${PROFILE.email}`;

export default function Footer() {
  const [copied, setCopied] = useState(false);
  const [time, setTime] = useState('');
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error
  const [feedback, setFeedback] = useState('');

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

    const updateOverlap = () => {
      const head = document.querySelector('.footer-head');
      const emailRow = document.querySelector('.footer-email-row');
      const form = document.querySelector('.footer-form-card');
      if (!head || !emailRow || !form) return;
      const hRect = head.getBoundingClientRect();
      const eRect = emailRow.getBoundingClientRect();
      const fRect = form.getBoundingClientRect();
      const overlapping = window.innerWidth <= 900 && eRect.top < hRect.bottom - 4 && fRect.bottom > hRect.top;
      head.classList.toggle('is-overlapping', overlapping);
    };

    window.addEventListener('scroll', updateOverlap, { passive: true });
    window.addEventListener('resize', updateOverlap);
    updateOverlap();

    return () => {
      clearInterval(id);
      window.removeEventListener('scroll', updateOverlap);
      window.removeEventListener('resize', updateOverlap);
    };
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt('Copy email address:', PROFILE.email);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === 'sending') return;

    setStatus('sending');
    setFeedback('');

    try {
      const formData = new FormData();
      formData.append('name', form.name.trim());
      formData.append('email', form.email.trim());
      formData.append('message', form.message.trim());
      formData.append(
        '_subject',
        `Portfolio message from ${form.name.trim() || 'Visitor'}`
      );
      formData.append('_template', 'table');

      const res = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: {
          Accept: 'application/json'
        },
        body: formData
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok || data.success === 'false' || data.success === false) {
        throw new Error(data.message || 'Could not send message right now.');
      }

      setStatus('sent');
      setFeedback('Message sent directly to Akshat. Thanks for reaching out!');
      setForm({ name: '', email: '', message: '' });
      setTimeout(() => {
        setStatus('idle');
      }, 4500);
    } catch (err) {
      setStatus('error');
      setFeedback(
        err?.message ||
          `Sending failed. Please copy ${PROFILE.email} and email directly.`
      );
    }
  };

  return (
    <footer id="contact" className="footer-section">
      <div className="footer-inner">
        <div className="footer-grid">
          <div className="footer-copy">
            <div className="footer-head">
              <RevealHeading eyebrow="05 / Contact" className="footer-headline">
                Let’s build something <span>real</span>.
              </RevealHeading>
            </div>

            <div className="footer-email-row">
              <button type="button" className="copy-email-btn" onClick={copyEmail}>
                {copied ? <Check size={15} /> : <Copy size={15} />}
                <span>{copied ? 'Email Copied!' : PROFILE.email}</span>
              </button>

              <a
                href={PROFILE.resume}
                target="_blank"
                rel="noreferrer"
                className="btn-ghost btn-fill-red"
              >
                <Download size={15} /> <span>Resume PDF</span>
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
                disabled={status === 'sending'}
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
                disabled={status === 'sending'}
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
            </div>
            <div className="field">
              <label htmlFor="f-msg">Message</label>
              <textarea
                id="f-msg"
                rows="3"
                placeholder="Tell me about the role or project..."
                required
                disabled={status === 'sending'}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
              />
            </div>

            <button
              type="submit"
              className="btn-primary btn-fill-white"
              style={{ width: '100%', justifyContent: 'center' }}
              disabled={status === 'sending'}
            >
              {status === 'sending' ? (
                <>
                  <Loader2 size={15} className="spin-icon" />
                  <span>Sending...</span>
                </>
              ) : status === 'sent' ? (
                <>
                  <Check size={15} />
                  <span>Message Sent</span>
                </>
              ) : (
                <>
                  <span>Send Message</span>
                  <ArrowUpRight size={15} />
                </>
              )}
            </button>

            {feedback && (
              <p
                className={`form-feedback ${status === 'error' ? 'is-error' : 'is-success'}`}
                role="status"
              >
                {feedback}
              </p>
            )}
          </form>
        </div>

        <div className="footer-bottom">
          <span>
            © 2026 {PROFILE.name} · {PROFILE.location}
          </span>
          <span>Local Time · {time || 'IST'}</span>
          <div className="footer-socials">
            <a href={PROFILE.github} target="_blank" rel="noreferrer">
              GitHub <ArrowUpRight size={12} />
            </a>
            <a href={PROFILE.linkedin} target="_blank" rel="noreferrer">
              LinkedIn <ArrowUpRight size={12} />
            </a>
            <a href={PROFILE.linktree} target="_blank" rel="noreferrer">
              Linktree <ArrowUpRight size={12} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
