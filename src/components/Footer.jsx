import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Magnetic from './Magnetic';
import { PROFILE } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

function getIST() {
  return new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true
  }).format(new Date());
}

export default function Footer() {
  const curveRef = useRef(null);
  const [time, setTime] = useState(getIST);

  useEffect(() => {
    const id = setInterval(() => setTime(getIST()), 30000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const anim = gsap.fromTo(
      curveRef.current,
      { scaleY: 1 },
      {
        scaleY: 0.15,
        ease: 'none',
        scrollTrigger: {
          trigger: curveRef.current,
          start: 'top bottom',
          end: 'bottom 25%',
          scrub: 0.6
        }
      }
    );
    return () => {
      anim.scrollTrigger?.kill();
      anim.kill();
    };
  }, []);

  return (
    <>
      <div className="ds-curve-wrap" aria-hidden="true">
        <div ref={curveRef} className="ds-curve-shape" />
      </div>

      <footer id="contact" className="ds-footer">
        <div className="ds-footer-inner">
          <div className="ds-footer-head">
            <img src="./assets/portrait.jpg" alt="" className="ds-footer-avatar" />
            <h2 className="ds-footer-title">Let&apos;s work</h2>
          </div>
          <h2 className="ds-footer-title">together</h2>

          <div className="ds-footer-divider">
            <div className="ds-footer-cta-pos">
              <Magnetic strength={0.32}>
                <a href={`mailto:${PROFILE.email}`} className="ds-circle-btn accent">
                  <span>Get in touch</span>
                  <span className="ds-circle-btn-fill" aria-hidden="true" />
                </a>
              </Magnetic>
            </div>
          </div>

          <div className="ds-footer-pills">
            <a href={`mailto:${PROFILE.email}`} className="ds-footer-pill">
              {PROFILE.email}
            </a>
            <a
              href={PROFILE.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="ds-footer-pill"
            >
              Download Resume
            </a>
          </div>

          <div className="ds-footer-meta">
            <div className="ds-meta-group">
              <div>
                <div className="ds-meta-label">Version</div>
                <div className="ds-meta-val">2026 © Edition</div>
              </div>
              <div>
                <div className="ds-meta-label">Local Time</div>
                <div className="ds-meta-val">{time} IST</div>
              </div>
            </div>

            <div>
              <div className="ds-meta-label">Socials</div>
              <div className="ds-socials">
                <a href={PROFILE.github} target="_blank" rel="noopener noreferrer">
                  GitHub
                </a>
                <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">
                  LinkedIn
                </a>
                <a href={PROFILE.linktree} target="_blank" rel="noopener noreferrer">
                  Linktree
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
