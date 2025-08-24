// src/components/InfiniteMarquee.tsx
"use client";

import React, { memo } from "react";

type InfiniteMarqueeProps = {
  children: React.ReactNode;
  className?: string;      // padding/background on outer wrapper
  gapClass?: string;       // e.g., "gap-6 md:gap-8"
  ariaLabel?: string;
  durationSec?: number;    // loop duration
};

function InfiniteMarqueeBase({
  children,
  className = "",
  gapClass = "gap-6",
  ariaLabel = "Featured items",
  durationSec = 24,
}: InfiniteMarqueeProps) {
  return (
    <div
      className={`relative w-full overflow-hidden ${className}`}
      aria-label={ariaLabel}
      role="region"
    >
      {/* Track: NO gap here to avoid seam mismatch */}
      <div
        className={`flex whitespace-nowrap will-change-transform animate-scroll`}
        style={{ animationDuration: `${durationSec}s` }}
      >
        {/* Pass 1 */}
        <div className={`flex ${gapClass} items-stretch`}>
          {React.Children.map(children, (child, i) => (
            <div key={`p1-${i}`} className="shrink-0">
              {child}
            </div>
          ))}
        </div>

        {/* Pass 2 (duplicate) */}
        <div className={`flex ${gapClass} items-stretch`}>
          {React.Children.map(children, (child, i) => (
            <div key={`p2-${i}`} className="shrink-0">
              {child}
            </div>
          ))}
        </div>
      </div>

      {/* Reduced motion fallback */}
      <style jsx>{`
        @media (prefers-reduced-motion: reduce) {
          :global(.animate-scroll) {
            animation: none !important;
            transform: none !important;
          }
        }
      `}</style>
    </div>
  );
}

export default memo(InfiniteMarqueeBase);
