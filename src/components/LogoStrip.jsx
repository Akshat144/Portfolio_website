const ITEMS = [
  'CodeChef #253',
  'Google AI',
  'Adobe Hackathon',
  'SIH 2025',
  'Sysslan IT',
  'InAmigos',
  'Medicaps University',
  'HackerRank',
  'freeCodeCamp'
];

export default function LogoStrip() {
  return (
    <div className="logo-strip" aria-label="Recognitions and organizations">
      <div className="logo-strip-label">
        Built &amp; Recognized
        <br />
        Across Platforms
      </div>
      <div className="logo-marquee">
        <div className="logo-track">
          {[...ITEMS, ...ITEMS].map((item, idx) => (
            <span key={`${item}-${idx}`} className="logo-word">
              <span className="dot" aria-hidden="true" />
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
