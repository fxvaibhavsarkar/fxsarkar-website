import { useId } from "react";

type MarketLogoProps = {
  symbol: string;
  size?: number;
};

function UsFlagCircle() {
  const clipId = useId();
  return (
    <svg viewBox="0 0 32 32" className="h-full w-full rounded-full" aria-hidden="true">
      <clipPath id={clipId}>
        <circle cx="16" cy="16" r="16" />
      </clipPath>
      <g clipPath={`url(#${clipId})`}>
        <rect width="32" height="32" fill="#FFFFFF" />
        <rect y="0" width="32" height="3.2" fill="#B22234" />
        <rect y="6.4" width="32" height="3.2" fill="#B22234" />
        <rect y="12.8" width="32" height="3.2" fill="#B22234" />
        <rect y="19.2" width="32" height="3.2" fill="#B22234" />
        <rect y="25.6" width="32" height="3.2" fill="#B22234" />
        <rect width="16" height="16" fill="#3C3B6E" />
        <circle cx="4.5" cy="4.5" r="1.1" fill="#FFF" />
        <circle cx="10.5" cy="4.5" r="1.1" fill="#FFF" />
        <circle cx="7.5" cy="8" r="1.1" fill="#FFF" />
        <circle cx="4.5" cy="11.5" r="1.1" fill="#FFF" />
        <circle cx="10.5" cy="11.5" r="1.1" fill="#FFF" />
      </g>
    </svg>
  );
}

function EuFlagCircle() {
  return (
    <svg viewBox="0 0 32 32" className="h-full w-full rounded-full" aria-hidden="true">
      <circle cx="16" cy="16" r="16" fill="#003399" />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
        const rad = (deg * Math.PI) / 180;
        const cx = 16 + Math.cos(rad) * 9.5;
        const cy = 16 + Math.sin(rad) * 9.5;
        return <circle key={deg} cx={cx} cy={cy} r="1.3" fill="#FFCC00" />;
      })}
    </svg>
  );
}

function GbFlagCircle() {
  const clipId = useId();
  return (
    <svg viewBox="0 0 32 32" className="h-full w-full rounded-full" aria-hidden="true">
      <clipPath id={clipId}>
        <circle cx="16" cy="16" r="16" />
      </clipPath>
      <g clipPath={`url(#${clipId})`}>
        <rect width="32" height="32" fill="#012169" />
        <path d="M0 0 L32 32 M32 0 L0 32" stroke="#FFFFFF" strokeWidth="6" />
        <path d="M0 0 L32 32 M32 0 L0 32" stroke="#C8102E" strokeWidth="2.8" />
        <path d="M16 0 V32 M0 16 H32" stroke="#FFFFFF" strokeWidth="8.5" />
        <path d="M16 0 V32 M0 16 H32" stroke="#C8102E" strokeWidth="5" />
      </g>
    </svg>
  );
}

function JpFlagCircle() {
  return (
    <svg viewBox="0 0 32 32" className="h-full w-full rounded-full" aria-hidden="true">
      <circle cx="16" cy="16" r="16" fill="#FFFFFF" />
      <circle cx="16" cy="16" r="7.5" fill="#BC002D" />
    </svg>
  );
}

export function MarketLogo({ symbol, size = 34 }: MarketLogoProps) {
  const boxStyle = { height: size, width: size };

  if (symbol === "XAUUSD") {
    return (
      <div className="relative flex shrink-0 items-center" style={{ width: size + 12, height: size }}>
        <div
          style={boxStyle}
          className="relative z-10 flex items-center justify-center rounded-full border border-[#fbe89a]/70 bg-gradient-to-br from-[#fbe89a] via-[#ebbc4f] to-[#9a630a] shadow-[0_0_16px_rgba(235,188,79,0.35)]"
        >
          <span className="font-serif text-[12px] font-bold tracking-tight text-[#120d05]">Au</span>
        </div>
        <div
          style={{ height: size * 0.78, width: size * 0.78 }}
          className="-ml-3 overflow-hidden rounded-full border border-[#0a0a0a] ring-1 ring-white/20"
        >
          <UsFlagCircle />
        </div>
      </div>
    );
  }

  if (symbol === "EURUSD") {
    return (
      <div className="relative flex shrink-0 items-center" style={{ width: size + 12, height: size }}>
        <div style={boxStyle} className="z-10 overflow-hidden rounded-full border border-[#0a0a0a] ring-1 ring-white/20">
          <EuFlagCircle />
        </div>
        <div
          style={{ height: size * 0.78, width: size * 0.78 }}
          className="-ml-3 overflow-hidden rounded-full border border-[#0a0a0a] ring-1 ring-white/20"
        >
          <UsFlagCircle />
        </div>
      </div>
    );
  }

  if (symbol === "GBPUSD") {
    return (
      <div className="relative flex shrink-0 items-center" style={{ width: size + 12, height: size }}>
        <div style={boxStyle} className="z-10 overflow-hidden rounded-full border border-[#0a0a0a] ring-1 ring-white/20">
          <GbFlagCircle />
        </div>
        <div
          style={{ height: size * 0.78, width: size * 0.78 }}
          className="-ml-3 overflow-hidden rounded-full border border-[#0a0a0a] ring-1 ring-white/20"
        >
          <UsFlagCircle />
        </div>
      </div>
    );
  }

  if (symbol === "USDJPY") {
    return (
      <div className="relative flex shrink-0 items-center" style={{ width: size + 12, height: size }}>
        <div style={boxStyle} className="z-10 overflow-hidden rounded-full border border-[#0a0a0a] ring-1 ring-white/20">
          <UsFlagCircle />
        </div>
        <div
          style={{ height: size * 0.78, width: size * 0.78 }}
          className="-ml-3 overflow-hidden rounded-full border border-[#0a0a0a] ring-1 ring-white/20"
        >
          <JpFlagCircle />
        </div>
      </div>
    );
  }

  if (symbol === "BTCUSDT") {
    return (
      <div className="relative flex shrink-0 items-center" style={{ width: size + 12, height: size }}>
        <div
          style={boxStyle}
          className="z-10 flex items-center justify-center rounded-full border border-[#ffb347]/50 bg-[#F7931A] shadow-[0_0_14px_rgba(247,147,26,0.3)]"
        >
          <span className="text-[15px] font-bold leading-none text-white">₿</span>
        </div>
        <div
          style={{ height: size * 0.78, width: size * 0.78 }}
          className="-ml-3 flex items-center justify-center rounded-full border border-[#0a0a0a] bg-[#26A17B] ring-1 ring-white/20"
        >
          <span className="text-[11px] font-bold leading-none text-white">₮</span>
        </div>
      </div>
    );
  }

  if (symbol === "NAS100") {
    return (
      <div
        style={boxStyle}
        className="flex shrink-0 items-center justify-center rounded-full border border-[#38bdf8]/40 bg-gradient-to-br from-[#0284c7] to-[#0f172a] shadow-[0_0_14px_rgba(2,132,199,0.28)]"
      >
        <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="none" aria-hidden="true">
          <path
            d="M4 17 L9.5 7 L14.5 17 L20 7"
            stroke="#38bdf8"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    );
  }

  if (symbol === "US30") {
    return (
      <div className="relative flex shrink-0 items-center" style={{ width: size + 12, height: size }}>
        <div style={boxStyle} className="z-10 overflow-hidden rounded-full border border-[#0a0a0a] ring-1 ring-[#ebbc4f]/40">
          <UsFlagCircle />
        </div>
        <div
          style={{ height: size * 0.78, width: size * 0.78 }}
          className="-ml-3 flex items-center justify-center rounded-full border border-[#0a0a0a] bg-[#1e293b] ring-1 ring-[#ebbc4f]/45"
        >
          <span className="text-[9px] font-bold tracking-tight text-[#ebbc4f]">30</span>
        </div>
      </div>
    );
  }

  return (
    <div
      style={boxStyle}
      className="flex shrink-0 items-center justify-center rounded-full border border-[#ebbc4f]/35 bg-[#1a1610]"
    >
      <span className="text-[10px] font-bold text-[#ebbc4f]">{symbol.slice(0, 3)}</span>
    </div>
  );
}
