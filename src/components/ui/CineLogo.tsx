interface CineLogoProps {
  size?: number;
  className?: string;
}

export default function CineLogo({ size = 28, className = "" }: CineLogoProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="cineBg" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#181824" />
          <stop offset="100%" stopColor="#07070c" />
        </linearGradient>
        <linearGradient id="cinePrism" x1="16" y1="12" x2="50" y2="52" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ff2442" />
          <stop offset="55%" stopColor="#e50914" />
          <stop offset="100%" stopColor="#ff6b35" />
        </linearGradient>
      </defs>
      <rect
        x="2"
        y="2"
        width="60"
        height="60"
        rx="16"
        fill="url(#cineBg)"
        stroke="rgba(255,255,255,0.16)"
        strokeWidth="2"
      />
      <path
        d="M23.5 18.8C23.5 16.7 25.8 15.4 27.6 16.5L47.2 28.7C48.9 29.8 48.9 32.2 47.2 33.3L27.6 45.5C25.8 46.6 23.5 45.3 23.5 43.2V18.8Z"
        fill="url(#cinePrism)"
      />
      <circle cx="17.5" cy="31" r="2.6" fill="#ff6b35" />
    </svg>
  );
}
