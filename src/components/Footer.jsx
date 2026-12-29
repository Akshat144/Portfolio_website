import { useEffect, useState } from 'react';
import { ArrowUpRight, Check, Copy, Download, Loader2 } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import RevealHeading from './RevealHeading';
import { bindStickyOverlap } from '../utils/stickyHeading';

const WEB3FORMS_KEY = (
  import.meta.env.VITE_WEB3FORMS_KEY || '61409bed-3ba1-4e1d-b26b-2519647af581'
).trim();

function buildComposePayload(form) {
  const name = form.name.trim() || 'Visitor';
  const email = form.email.trim();
  const message = form.message.trim();
  const subject = `Portfolio message from ${name}`;
  const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
  const mailtoUrl = `mailto:${PROFILE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(PROFILE.email)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  return { subject, body, mailtoUrl, gmailUrl };
}

export default function Footer() {
  const [copied, setCopied] = useState(false);
  const [msgCopied, setMsgCopied] = useState(false);
  const [time, setTime] = useState('');
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | sending | sent | fallback
  const [feedback, setFeedback] = useState('');
  const [draftLinks, setDraftLinks] = useState(null);
  const [senderFirstName, setSenderFirstName] = useState('');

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

    const unbindOverlap = bindStickyOverlap(() => {
      const head = document.querySelector('.footer-head');
      const emailRow = document.querySelector('.footer-email-row');
      const formCard = document.querySelector('.footer-form-card');
      return [
        {
          head,
          content: [emailRow, formCard],
          active: window.innerWidth <= 900,
          offset: -4
        }
      ];
    });

    return () => {
      clearInterval(id);
      unbindOverlap();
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

  const copyMessageDraft = async () => {
    if (!draftLinks) return;
    try {
      await navigator.clipboard.writeText(`To: ${PROFILE.email}\nSubject: ${draftLinks.subject}\n\n${draftLinks.body}`);
      setMsgCopied(true);
      setTimeout(() => setMsgCopied(false), 2200);
    } catch {
      setMsgCopied(false);
    }
  };

  const handleResetForm = () => {
    setStatus('idle');
    setFeedback('');
    setDraftLinks(null);
    setMsgCopied(false);
    setSenderFirstName('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === 'sending') return;

    const compose = buildComposePayload(form);
    const firstName = form.name.trim().split(/\s+/)[0] || '';
    setStatus('sending');
    setFeedback('');
    setDraftLinks(null);
    setMsgCopied(false);

    try {
      const payload = new FormData();
      payload.append('access_key', WEB3FORMS_KEY);
      payload.append('name', form.name.trim());
      payload.append('email', form.email.trim());
      payload.append('message', form.message.trim());
      payload.append('subject', compose.subject);
      payload.append('from_name', form.name.trim() || 'Portfolio Visitor');

      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          Accept: 'application/json'
        },
        body: payload
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok || data.success === false) {
        throw new Error(data.message || 'Direct delivery is unavailable right now.');
      }

      setSenderFirstName(firstName);
      setForm({ name: '', email: '', message: '' });
      setStatus('sent');
    } catch (err) {
      setDraftLinks(compose);
      setStatus('fallback');
      const reason =
        err?.message && err.message.length < 120
          ? err.message
          : 'Direct delivery isn’t available right now.';
      setFeedback(
        `${reason} You can send your pre-filled message in one click below.`
      );
    }
  };

  return (
    <footer id="contact" className="footer-section">
      <div className="footer-inner">
        <div className="footer-grid">
          <div className="footer-copy">
            <div className="footer-head">
              <RevealHeading eyebrow="04 / Contact" className="footer-headline">
                Let’s build something <span>real</span>.
              </RevealHeading>
            </div>

            <p className="footer-availability">
              Open to AI engineering internships &amp; freelance builds · Replies within 24h
            </p>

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

          <div
            className={`footer-form-card ${status === 'sent' ? 'is-sent' : ''}`}
          >
            {status === 'sent' ? (
              <div className="footer-thank-frame" role="status" aria-live="polite">
                <div className="thank-mark" aria-hidden="true">
                  <svg viewBox="0 0 56 56" width="56" height="56" fill="none">
                    <circle
                      className="thank-ring"
                      cx="28"
                      cy="28"
                      r="25"
                      stroke="rgba(239, 68, 68, 0.72)"
                      strokeWidth="1.25"
                    />
                    <path
                      className="thank-check"
                      d="M18 28.5L25 35.5L38.5 21"
                      stroke="#fafafa"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>

                <p className="thank-eyebrow">Message Received</p>
                <h3 className="thank-title">
                  {senderFirstName ? `Thank you, ${senderFirstName}.` : 'Thank you.'}
                </h3>
                <p className="thank-copy">
                  Your note landed in my inbox. I’ll get back to you within 24 hours.
                </p>

                <button
                  type="button"
                  className="thank-reset-btn"
                  onClick={handleResetForm}
                >
                  <span>Send another message</span>
                  <ArrowUpRight size={13} />
                </button>
              </div>
            ) : (
              <form className="footer-form-inner" onSubmit={handleSubmit}>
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
                  ) : (
                    <>
                      <span>Send Message</span>
                      <ArrowUpRight size={15} />
                    </>
                  )}
                </button>

                {status === 'fallback' && feedback && (
                  <div className="form-feedback is-fallback" role="status">
                    <p>{feedback}</p>
                    {draftLinks && (
                      <div className="form-fallback-actions">
                        <a
                          href={draftLinks.gmailUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="form-fallback-btn"
                        >
                          <span>Open in Gmail</span>
                          <ArrowUpRight size={13} />
                        </a>
                        <a href={draftLinks.mailtoUrl} className="form-fallback-btn">
                          <span>Mail App</span>
                          <ArrowUpRight size={13} />
                        </a>
                        <button
                          type="button"
                          className="form-fallback-btn"
                          onClick={copyMessageDraft}
                        >
                          {msgCopied ? <Check size={13} /> : <Copy size={13} />}
                          <span>{msgCopied ? 'Copied' : 'Copy Message'}</span>
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </form>
            )}
          </div>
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
