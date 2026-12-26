import { useState } from 'react';
import { Plus } from 'lucide-react';

const FAQS = [
  {
    q: '1. What kind of roles am I looking for?',
    a: 'AI Engineering, Applied LLM/RAG, and Full-Stack Development internships or collaborative product roles where I can ship reliable end-to-end systems.'
  },
  {
    q: '2. Which project should you inspect first?',
    a: 'Start with Telecom Support RAG Assistant for production retrieval engineering (+35% accuracy over baseline) or BolKirana for voice-first multilingual product design.'
  },
  {
    q: '3. What is my core technical stack?',
    a: 'Python, LangChain, Gemini API, Groq (Qwen3-32B), vector search, TypeScript, React 19, Next.js 16, Node/Express, Firebase/Firestore, Docker, and Git.'
  },
  {
    q: '4. Can I work remotely or collaborate with teams across time zones?',
    a: 'Yes. Both of my 2026 internships (Sysslan IT Solutions and InAmigos Foundation) were delivered fully remotely on tight sprint schedules.'
  },
  {
    q: '5. How quickly can I be reached for a project or interview?',
    a: 'Email aakshat4444@gmail.com or submit the form right below—I typically respond within 24 hours (IST).'
  }
];

export default function FaqSection() {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <section className="faq-section" aria-labelledby="faq-heading">
      <div className="faq-inner">
        <div>
          <div className="eyebrow-pill">FAQ</div>
          <h2 id="faq-heading" className="faq-title">
            Frequent
            <br />
            Questions
          </h2>
        </div>

        <div className="faq-list">
          {FAQS.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={item.q} className={`faq-item ${isOpen ? 'open' : ''}`}>
                <button
                  type="button"
                  className="faq-trigger"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                >
                  <span>{item.q}</span>
                  <Plus size={16} className="faq-icon" aria-hidden="true" />
                </button>
                <div className="faq-answer-wrap">
                  <div className="faq-answer">
                    <p>{item.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
