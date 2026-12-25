/**
 * Animated separated candlestick indicators used in section kickers and section dividers.
 */
export function CandleMark({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-end gap-[4px] ${className}`} aria-hidden="true">
      <span className="candle-item candle-1 relative flex h-4 w-[5px] items-center justify-center">
        <span className="h-full w-[1px] bg-[#ebbc4f]/65" />
        <span className="candle-body absolute bottom-[3px] h-[7px] w-[4px] rounded-[1px] bg-[#a0680c]" />
      </span>
      <span className="candle-item candle-2 relative flex h-4 w-[5px] items-center justify-center">
        <span className="h-full w-[1px] bg-[#ebbc4f]/80" />
        <span className="candle-body absolute bottom-[2px] h-[10px] w-[4px] rounded-[1px] bg-[#ebbc4f]" />
      </span>
      <span className="candle-item candle-3 relative flex h-4 w-[5px] items-center justify-center">
        <span className="h-full w-[1px] bg-[#fbe89a]/90" />
        <span className="candle-body absolute bottom-[4px] h-[11px] w-[4px] rounded-[1px] bg-gradient-to-t from-[#ebbc4f] to-[#fbe89a]" />
      </span>
    </span>
  );
}

export function CandleDivider({ className = "" }: { className?: string }) {
  const candles = [
    { cls: "candle-1", body: "h-[8px] bottom-[4px] bg-[#a0680c]" },
    { cls: "candle-2", body: "h-[11px] bottom-[2px] bg-[#ebbc4f]" },
    { cls: "candle-3", body: "h-[13px] bottom-[5px] bg-gradient-to-t from-[#ebbc4f] to-[#fbe89a]" },
    { cls: "candle-2", body: "h-[9px] bottom-[3px] bg-[#ebbc4f]/85" },
    { cls: "candle-1", body: "h-[12px] bottom-[4px] bg-gradient-to-t from-[#d79a24] to-[#fbe89a]" },
  ];

  return (
    <div className={`flex items-center gap-4 ${className}`} aria-hidden="true">
      <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#ebbc4f]/25 to-[#ebbc4f]/50" />
      <div className="flex items-end gap-2">
        {candles.map((c, idx) => (
          <span key={idx} className={`candle-item ${c.cls} relative flex h-5 w-[6px] items-center justify-center`}>
            <span className="h-full w-[1px] bg-[#ebbc4f]/70" />
            <span className={`candle-body absolute w-[5px] rounded-[1px] ${c.body}`} />
          </span>
        ))}
      </div>
      <div className="h-px flex-1 bg-gradient-to-l from-transparent via-[#ebbc4f]/25 to-[#ebbc4f]/50" />
    </div>
  );
}
