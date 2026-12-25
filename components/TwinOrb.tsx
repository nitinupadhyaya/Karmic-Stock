// components/TwinOrb.tsx
// The signature visual: a glowing core with four orbiting faculties.
const nodes = [
  { label: "Manas", x: 120, y: 150, ly: 122, fill: "#F4A89A", text: "#C0604F", delay: "0s" },
  { label: "Buddhi", x: 450, y: 160, ly: 132, fill: "#9CCBEF", text: "#3F7FAF", delay: "1s" },
  { label: "Ahamkara", x: 450, y: 420, ly: 462, fill: "#F3CF8B", text: "#9A7416", delay: "2s" },
  { label: "Chitta", x: 130, y: 430, ly: 472, fill: "#B9A4EA", text: "#7456BE", delay: "3s" },
];

export default function TwinOrb({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 560 560"
      className={className}
      role="img"
      aria-label="A glowing core surrounded by four orbiting faculties: Manas, Buddhi, Ahamkara and Chitta"
    >
      <defs>
        <radialGradient id="twin-core">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="35%" stopColor="#D9CEF7" />
          <stop offset="100%" stopColor="#A895E6" />
        </radialGradient>
        <radialGradient id="twin-halo">
          <stop offset="0%" stopColor="#B9A4EA" stopOpacity=".55" />
          <stop offset="100%" stopColor="#B9A4EA" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx="280" cy="280" r="270" fill="url(#twin-halo)" opacity=".5"
        className="motion-safe:animate-pulse [animation-duration:6s]" />
      <circle cx="280" cy="280" r="96" fill="none" stroke="#CFC7E6" />
      <circle cx="280" cy="280" r="160" fill="none" stroke="#E3DDF0" />
      <circle cx="280" cy="280" r="268" fill="none" stroke="#EAE4F3" />
      <circle cx="280" cy="280" r="228" fill="none" stroke="#C2B8E0" strokeDasharray="2 10"
        className="origin-center [transform-box:fill-box] motion-safe:animate-spin [animation-duration:90s]" />

      {nodes.map((n) => (
        <g key={n.label}>
          <line x1="280" y1="280" x2={n.x} y2={n.y} stroke={n.fill} strokeOpacity=".5" />
          <circle cx={n.x} cy={n.y} r="20" fill="none" stroke={n.fill} strokeOpacity=".5" />
          <circle cx={n.x} cy={n.y} r="9" fill={n.fill}
            className="motion-safe:animate-pulse [animation-duration:4s]"
            style={{ animationDelay: n.delay }} />
          <text x={n.x} y={n.ly} textAnchor="middle" fill={n.text} fontSize="14" fontFamily="var(--font-sans)">
            {n.label}
          </text>
        </g>
      ))}

      <circle cx="280" cy="280" r="44" fill="url(#twin-core)"
        className="origin-center [transform-box:fill-box] motion-safe:animate-pulse [animation-duration:6s]" />
    </svg>
  );
}