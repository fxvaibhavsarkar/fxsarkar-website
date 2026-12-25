import Image from "next/image";

type LogoProps = {
  className?: string;
  withTagline?: boolean;
};

/**
 * FXSarKar brand logo image (golden bull, candlesticks, FXSarKar wordmark & tagline).
 * Uses mix-blend-lighten so the pure black backdrop integrates seamlessly into dark headers/footers.
 */
export function Logo({ className = "", withTagline = false }: LogoProps) {
  return (
    <span className={`inline-flex items-center ${className}`}>
      <Image
        src="/images/fxsarkar-logo.png"
        alt="FXSarKar — Trade with precision, win with patience"
        width={475}
        height={218}
        priority
        className={`w-auto object-contain mix-blend-lighten select-none ${
          withTagline ? "h-20 sm:h-24" : "h-11 sm:h-12"
        }`}
      />
    </span>
  );
}

/** Compact monogram for favicons, watermarks and small spaces. */
export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 96 96" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id="mark-gold" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="#A0680C" />
          <stop offset="55%" stopColor="#EBBC4F" />
          <stop offset="100%" stopColor="#F6DE8A" />
        </linearGradient>
      </defs>
      <text
        x="8"
        y="66"
        fontFamily="Georgia, 'Times New Roman', serif"
        fontSize="62"
        fontWeight="700"
        fontStyle="italic"
        fill="url(#mark-gold)"
      >
        FX
      </text>
      <g fill="url(#mark-gold)">
        <rect x="63" y="56" width="5" height="12" rx="0.7" />
        <rect x="72" y="47" width="5" height="19" rx="0.7" />
        <rect x="81" y="36" width="5" height="27" rx="0.7" />
      </g>
      <g stroke="url(#mark-gold)" strokeWidth="1.3" strokeLinecap="round">
        <line x1="65.5" y1="51" x2="65.5" y2="73" />
        <line x1="74.5" y1="41" x2="74.5" y2="73" />
        <line x1="83.5" y1="30" x2="83.5" y2="73" />
      </g>
      <path
        d="M4 80 C 26 76, 52 64, 92 42"
        fill="none"
        stroke="#EBBC4F"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}
