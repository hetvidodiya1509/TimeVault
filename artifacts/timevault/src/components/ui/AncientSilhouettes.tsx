export function PyramidSilhouette({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 320 200" className={className} fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      <polygon points="160,10 310,190 10,190" />
      <rect x="5" y="190" width="310" height="8" />
      <polygon points="160,50 240,190 80,190" opacity="0.3" />
    </svg>
  );
}

export function TempleColumnsSilhouette({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 300 200" className={className} fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      {/* Entablature */}
      <rect x="0" y="0" width="300" height="18" />
      <rect x="10" y="18" width="280" height="8" />
      {/* Columns */}
      {[30, 80, 130, 180, 230].map((x, i) => (
        <g key={i}>
          <rect x={x} y="26" width="14" height="155" />
          <ellipse cx={x + 7} cy="26" rx="10" ry="5" />
          <ellipse cx={x + 7} cy="181" rx="10" ry="5" />
        </g>
      ))}
      {/* Stylobate */}
      <rect x="0" y="181" width="300" height="10" />
      <rect x="0" y="191" width="300" height="7" />
    </svg>
  );
}

export function ColossumArchSilhouette({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 280 200" className={className} fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      {/* Main arch */}
      <path d="M20,200 L20,100 Q20,20 140,20 Q260,20 260,100 L260,200 Z" />
      <path d="M50,200 L50,108 Q50,55 140,55 Q230,55 230,108 L230,200 Z" fill="hsl(15 15% 10%)" />
      {/* Small side arches */}
      <rect x="0" y="90" width="20" height="110" />
      <rect x="260" y="90" width="20" height="110" />
      <path d="M0,90 Q10,60 20,90" />
      <path d="M260,90 Q270,60 280,90" />
    </svg>
  );
}

export function StupaSilhouette({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 220" className={className} fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      {/* Spire */}
      <rect x="97" y="0" width="6" height="40" />
      <ellipse cx="100" cy="40" rx="8" ry="5" />
      {/* Dome */}
      <ellipse cx="100" cy="100" rx="70" ry="65" />
      <ellipse cx="100" cy="100" rx="70" ry="65" fill="hsl(15 15% 10%)" transform="translate(0,30) scale(1,0.5)" />
      {/* Base tiers */}
      <rect x="25" y="155" width="150" height="18" rx="2" />
      <rect x="10" y="173" width="180" height="18" rx="2" />
      <rect x="0" y="191" width="200" height="18" rx="2" />
    </svg>
  );
}
