import { useEffect, useState } from 'react';

export default function Preloader({ onReveal, onDone }) {
  const [progress, setProgress] = useState(0);
  const [exit, setExit] = useState(false);

  useEffect(() => {
    let val = 0;
    const timer = setInterval(() => {
      val = Math.min(100, val + Math.floor(Math.random() * 14) + 10);
      setProgress(val);
      if (val >= 100) {
        clearInterval(timer);
        setTimeout(() => {
          setExit(true);
          onReveal?.();
        }, 120);
        setTimeout(() => onDone?.(), 860);
      }
    }, 50);

    return () => clearInterval(timer);
  }, [onReveal, onDone]);

  return (
    <div className={`preloader ${exit ? 'exit' : ''}`} aria-hidden={exit}>
      <div className="preloader-half top" />
      <div className="preloader-half bottom" />
      <div className="preloader-center">
        <div className="preloader-kicker">Initializing 3D Portfolio</div>
        <div className="preloader-count">
          {String(progress).padStart(3, '0')}
          <span>%</span>
        </div>
        <div className="preloader-track">
          <div className="preloader-bar" style={{ width: `${progress}%` }} />
        </div>
      </div>
    </div>
  );
}
