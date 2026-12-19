/** The glowing shield in the middle of the skills section. */
export function Shield() {
  return (
    <div className="core" aria-hidden="true">
      <div className="halo" />
      <div className="orb" />
      <div className="orb orb2" />
      <div className="plate" />
      <svg className="shield" viewBox="0 0 120 140">
        <defs>
          <linearGradient id="shield-fill" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#b3baff" />
            <stop offset=".5" stopColor="#5e6ad2" />
            <stop offset="1" stopColor="#262d78" />
          </linearGradient>
          <linearGradient id="shield-shine" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffffff" stopOpacity=".5" />
            <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M60 4l50 18v38c0 34-22 60-50 74C32 120 10 94 10 60V22z"
          fill="url(#shield-fill)"
          stroke="#d6daff"
          strokeWidth="2"
        />
        <path d="M60 14l40 14v32c0 28-18 50-40 62z" fill="url(#shield-shine)" opacity=".35" />
        <circle cx="60" cy="62" r="11" fill="#0b0f18" />
        <path d="M55 70h10l3 22H52z" fill="#0b0f18" />
      </svg>
    </div>
  );
}
