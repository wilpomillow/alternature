// src/components/InfiniteMarquee.tsx
"use client";

import React, { memo } from "react";

type InfiniteMarqueeProps = {
  children: React.ReactNode;
  className?: string;     
  gapClass?: string;      
  ariaLabel?: string;
  durationSec?: number;   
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
      <div
        className={`flex whitespace-nowrap will-change-transform animate-scroll`}
        style={{ animationDuration: `${durationSec}s` }}
      >
        <div className={`flex ${gapClass} items-stretch`}>
          {React.Children.map(children, (child, i) => (
            <div key={`p1-${i}`} className="shrink-0">
              {child}
            </div>
          ))}
        </div>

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
