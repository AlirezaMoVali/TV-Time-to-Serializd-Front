interface ServiceLogoProps {
  size?: number;
  className?: string;
}

export function ServiceLogo({ size = 48, className }: ServiceLogoProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect width="48" height="48" rx="11" fill="#0E0F10" />

      <g opacity="0.18">
        <rect x="4" y="4" width="5" height="5" rx="0.6" fill="#1A1B1E" />
        <rect x="39" y="4" width="5" height="5" rx="0.6" fill="#141518" />
        <rect x="4" y="39" width="5" height="5" rx="0.6" fill="#141518" />
        <rect x="39" y="39" width="5" height="5" rx="0.6" fill="#1A1B1E" />
      </g>

      <circle cx="24.35" cy="24.55" r="13" fill="#2A7F8A" opacity="0.5" />
      <circle cx="24" cy="24" r="13" fill="#3D9BA9" />

      <g transform="rotate(-52 24 24)">
        <rect x="14.9" y="23.35" width="4.6" height="4.6" rx="0.95" fill="#C89E10" />
        <rect x="15.2" y="23.05" width="4.6" height="4.6" rx="0.95" fill="#F5C518" />
        <rect x="19.35" y="23.35" width="4.6" height="4.6" rx="0.95" fill="#2E8A94" />
        <rect x="19.65" y="23.05" width="4.6" height="4.6" rx="0.95" fill="#6BBAC2" />
        <rect x="23.8" y="23.35" width="4.6" height="4.6" rx="0.95" fill="#2E8A94" />
        <rect x="24.1" y="23.05" width="4.6" height="4.6" rx="0.95" fill="#A8E8FD" />
      </g>

      <g transform="rotate(-52 24 24)" stroke="#fff" strokeLinecap="round" opacity="0.5">
        <line x1="16.4" y1="23.6" x2="16.4" y2="26.4" strokeWidth="0.55" />
        <line x1="20.85" y1="23.6" x2="20.85" y2="26.4" strokeWidth="0.4" opacity="0.65" />
        <line x1="25.3" y1="23.6" x2="25.3" y2="26.4" strokeWidth="0.35" opacity="0.8" />
      </g>
    </svg>
  );
}
