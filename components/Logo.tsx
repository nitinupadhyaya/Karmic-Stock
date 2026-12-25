export default function Logo({ size = 48 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      role="img"
      aria-label="The Relationships Lab"
    >
      <defs>
        <clipPath id="rl-overlap">
          <circle cx="25" cy="32" r="19" />
        </clipPath>
      </defs>
      <circle cx="25" cy="32" r="19" fill="none" stroke="#1e8a67" strokeWidth="3.5" />
      <circle cx="40" cy="32" r="19" fill="none" stroke="#e08e4d" strokeWidth="3.5" />
      <circle
        cx="40"
        cy="32"
        r="19"
        fill="#1e8a67"
        opacity="0.28"
        clipPath="url(#rl-overlap)"
      />
      <path d="M32.5 22c4 3.4 4 16.6 0 20-4-3.4-4-16.6 0-20z" fill="#1e8a67" />
    </svg>
  );
}