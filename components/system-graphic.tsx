export function SystemGraphic() {
  return (
    <svg className="system-graphic" viewBox="0 0 640 480" aria-hidden="true">
      <defs>
        <linearGradient id="heroStroke" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#2563EB" />
          <stop offset="100%" stopColor="#00C8FF" />
        </linearGradient>
      </defs>
      <g className="system-links" fill="none" stroke="url(#heroStroke)" strokeWidth="1.4">
        <path d="M80 90 H240 V210 H400" />
        <path d="M240 210 H120 V340 H300" />
        <path d="M400 210 H520 V120" />
        <path d="M400 210 V360 H560" />
        <path d="M300 340 H460 V360" />
      </g>
      <g fill="#0D1422" stroke="#00C8FF" strokeWidth="1.4">
        <circle cx="80" cy="90" r="16" />
        <circle cx="240" cy="90" r="10" />
        <rect x="224" y="194" width="32" height="32" rx="8" />
        <circle cx="400" cy="210" r="18" />
        <rect x="504" y="104" width="32" height="32" rx="4" transform="rotate(45 520 120)" />
        <circle cx="120" cy="340" r="12" />
        <circle cx="300" cy="340" r="14" />
        <circle cx="560" cy="360" r="16" />
        <rect x="444" y="344" width="28" height="28" rx="6" />
      </g>
    </svg>
  );
}
