import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const ROW_ONE = [
  { num: '#253', title: 'CodeChef Starters 252', sub: 'Global Rank / 25,000+', tone: 'dark' },
  { num: '+35%', title: 'Telecom Support RAG', sub: 'Retrieval accuracy boost', tone: 'light' },
  { num: '#182', title: 'Nexus AI Quiz Ignite', sub: 'National Rank / 20,000+', tone: 'crimson' },
  { num: '50+', title: 'EduAgent Users', sub: 'ATS resumes generated', tone: 'light' },
  { num: 'R2', title: 'Adobe Univ. Hackathon', sub: 'Brand Visibility Case Study', tone: 'dark' }
];

const ROW_TWO = [
  { num: 'SIH', title: 'Smart India Hackathon', sub: '2025 Internal Round · Bug_Busters', tone: 'light' },
  { num: '05', title: 'Hackathons in Nov 2026', sub: 'Including AGNITIA ’26', tone: 'dark' },
  { num: '100%', title: 'Binance Futures CLI', sub: 'Pre-send parameter validation', tone: 'light' },
  { num: 'HM', title: 'Model United Nations', sub: 'Honourable Mention · France', tone: 'crimson' },
  { num: '02', title: 'Internships Completed', sub: 'Sysslan IT · InAmigos', tone: 'light' }
];

export default function ProofReel() {
  const wrapRef = useRef(null);
  const r1Ref = useRef(null);
  const r2Ref = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        r1Ref.current,
        { xPercent: -4 },
        {
          xPercent: -20,
          ease: 'none',
          scrollTrigger: {
            trigger: wrapRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.6
          }
        }
      );
      gsap.fromTo(
        r2Ref.current,
        { xPercent: -20 },
        {
          xPercent: -4,
          ease: 'none',
          scrollTrigger: {
            trigger: wrapRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.6
          }
        }
      );
    }, wrapRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={wrapRef} className="ds-reel-section" aria-label="Highlights and milestones">
      <div ref={r1Ref} className="ds-reel-row">
        {[...ROW_ONE, ...ROW_ONE].map((item, idx) => (
          <div key={idx} className={`ds-reel-card ${item.tone}`}>
            <div className="ds-reel-num">{item.num}</div>
            <div>
              <div className="ds-reel-title">{item.title}</div>
              <div className="ds-reel-sub">{item.sub}</div>
            </div>
          </div>
        ))}
      </div>

      <div ref={r2Ref} className="ds-reel-row">
        {[...ROW_TWO, ...ROW_TWO].map((item, idx) => (
          <div key={idx} className={`ds-reel-card ${item.tone}`}>
            <div className="ds-reel-num">{item.num}</div>
            <div>
              <div className="ds-reel-title">{item.title}</div>
              <div className="ds-reel-sub">{item.sub}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
