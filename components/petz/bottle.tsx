export function Bottle({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 160 240" className={className} role="img" aria-label="Liquid collagen dropper bottle">
      <rect x="64" y="4" width="32" height="40" rx="14" fill="#1b1b1f" />
      <rect x="58" y="40" width="44" height="22" rx="4" fill="#2a2a30" />
      <path d="M52 66h56l12 24v128a16 16 0 0 1-16 16H56a16 16 0 0 1-16-16V90z" fill="#3a2410" />
      <path d="M52 66h56l12 24v128a16 16 0 0 1-16 16H56a16 16 0 0 1-16-16V90z" fill="url(#g)" opacity=".5" />
      <rect x="48" y="110" width="64" height="86" rx="4" fill="#14213d" />
      <text x="80" y="134" textAnchor="middle" fontSize="8" fontWeight="700" fill="#fff">Healthy Petz</text>
      <text x="80" y="148" textAnchor="middle" fontSize="9" fontWeight="700" fill="#4DBAF6">Liquid</text>
      <text x="80" y="160" textAnchor="middle" fontSize="9" fontWeight="700" fill="#4DBAF6">Collagen</text>
      <text x="80" y="184" textAnchor="middle" fontSize="5" fill="#fff">NET 60 ML / 2 FL OZ</text>
      <defs>
        <linearGradient id="g" x1="0" x2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".5" />
          <stop offset=".3" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>
    </svg>
  );
}
