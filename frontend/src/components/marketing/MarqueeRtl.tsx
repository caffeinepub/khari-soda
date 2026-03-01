import { ReactNode } from 'react';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

interface MarqueeRtlProps {
  children: ReactNode;
  speed?: number;
}

export function MarqueeRtl({ children, speed = 30 }: MarqueeRtlProps) {
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <div className="relative overflow-hidden">
      <div
        className={`flex ${prefersReducedMotion ? '' : 'marquee-rtl'}`}
        style={
          !prefersReducedMotion
            ? { animationDuration: `${speed}s` }
            : undefined
        }
      >
        <div className="flex gap-0">{children}</div>
        {!prefersReducedMotion && <div className="flex gap-0">{children}</div>}
      </div>
    </div>
  );
}
