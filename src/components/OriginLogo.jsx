import React from 'react';

// Exact geometric vector recreation of the official ORIGIN slashed-O mark
// (thick circular ring pierced diagonally from bottom-left to top-right by a tapered blade)
export function OriginMark({ className = 'w-8 h-8', color = 'currentColor' }) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Top-left & bottom-right arc segments split cleanly by the diagonal slash */}
      <path
        d="M 80 28 A 34 34 0 1 0 32 80"
        stroke={color}
        strokeWidth="12.5"
        strokeLinecap="butt"
      />
      <path
        d="M 40 92 A 34 34 0 1 0 88 40"
        stroke={color}
        strokeWidth="12.5"
        strokeLinecap="butt"
      />
      {/* Signature razor-tapered diagonal blade slicing bottom-left to top-right */}
      <polygon points="104,16 58,64 16,104 62,56" fill={color} />
    </svg>
  );
}

// Full Official ORIGIN Wordmark (Slashed-O Mark + wide-tracked geometric R I G I N)
export function OriginWordmark({ className = 'h-7', color = 'currentColor' }) {
  return (
    <span
      role="img"
      aria-label="ORIGIN"
      className={`inline-flex items-center gap-2 select-none ${className}`}
      style={{ color }}
    >
      <OriginMark className="h-full w-auto" color={color} />
      <span
        aria-hidden="true"
        className="font-sans font-semibold tracking-[0.28em] text-[0.78em] leading-none uppercase"
      >
        RIGIN
      </span>
    </span>
  );
}
