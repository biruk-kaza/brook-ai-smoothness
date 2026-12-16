import React, { useEffect, useId, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

export type BrookLinesVariant = 'hero' | 'page-header' | 'divider' | 'footer' | 'empty';

interface BrookLinesProps {
  variant?: BrookLinesVariant;
  labels?: [string, string, string];
  caption?: string;
  className?: string;
}

// Module-level coordination: at most one animated motif runs its ambient pulse in the viewport.
const visibleMotifs = new Map<string, number>();
const listeners = new Set<() => void>();

function notifyListeners() {
  listeners.forEach((cb) => cb());
}

function getActiveMotifId(): string | null {
  let activeId: string | null = null;
  let bestPriority = -1;
  visibleMotifs.forEach((priority, id) => {
    if (priority > bestPriority) {
      bestPriority = priority;
      activeId = id;
    }
  });
  return activeId;
}

const VARIANT_PRIORITY: Record<BrookLinesVariant, number> = {
  hero: 5,
  'page-header': 4,
  empty: 3,
  divider: 2,
  footer: 1,
};

export const BrookLines: React.FC<BrookLinesProps> = ({
  variant = 'hero',
  labels = ['መልዕክቶች', 'ቀጠሮዎች', 'ደረሰኞች'],
  caption = 'አንድ ግልጽ የሥራ ፍሰት',
  className,
}) => {
  const id = useId();
  const ref = useRef<HTMLDivElement>(null);
  const [hasEntered, setHasEntered] = useState(variant === 'hero' || variant === 'page-header');
  const [isActiveInView, setIsActiveInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setHasEntered(true);
      setIsActiveInView(true);
      return;
    }

    const updateActive = () => {
      setIsActiveInView(getActiveMotifId() === id);
    };
    listeners.add(updateActive);

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry.isIntersecting) {
          setHasEntered(true);
          visibleMotifs.set(id, VARIANT_PRIORITY[variant]);
        } else {
          visibleMotifs.delete(id);
        }
        notifyListeners();
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      visibleMotifs.delete(id);
      listeners.delete(updateActive);
      notifyListeners();
    };
  }, [id, variant]);

  const pauseClass = !isActiveInView ? 'brook-stream-paused' : '';

  if (variant === 'hero') {
    const sources = [
      { x: 76, label: labels[0] },
      { x: 210, label: labels[1] },
      { x: 344, label: labels[2] },
    ];
    const offsets = [-15, -5, 5, 15];

    return (
      <div
        ref={ref}
        data-surface="forest"
        className={cn('w-full bg-[var(--forest)] text-[var(--paper)] rounded-[2px]', className)}
      >
        <svg
          viewBox="0 0 420 460"
          role="img"
          aria-label={`${labels.join(', ')}: ${caption}`}
          className="block w-full h-auto"
        >
          {sources.map(({ x, label }, groupIdx) => (
            <g key={x}>
              <text
                x={x}
                y="46"
                textAnchor="middle"
                fill="var(--paper)"
                fontSize="14"
                fontWeight="500"
                className="font-sans"
              >
                {label}
              </text>
              {offsets.map((offset, lineIdx) => {
                const streamIndex = groupIdx * offsets.length + lineIdx;
                const delayMs = streamIndex * 60;
                const endX = 210 + offset / 4;
                return (
                  <path
                    key={offset}
                    pathLength={1}
                    fill="none"
                    stroke="var(--moss)"
                    strokeWidth={1}
                    vectorEffect="non-scaling-stroke"
                    className={cn(
                      hasEntered && 'brook-stream-draw',
                      isActiveInView && 'brook-stream-pulse',
                      pauseClass
                    )}
                    style={{
                      '--draw-delay': `${delayMs}ms`,
                      '--pulse-delay': `${1200 + delayMs}ms`,
                    } as React.CSSProperties}
                    d={`M${x + offset} 68 C ${x + offset} 188, ${endX} 214, ${endX} 322 V 376`}
                  />
                );
              })}
            </g>
          ))}

          {/* Converging node */}
          <circle
            cx="210"
            cy="380"
            r="14"
            fill="none"
            stroke="var(--moss)"
            strokeWidth={1}
            vectorEffect="non-scaling-stroke"
            className={cn('brook-node', isActiveInView && 'brook-node-pulse', pauseClass)}
          />
          <circle
            cx="210"
            cy="380"
            r="7"
            fill="var(--paper)"
            className={cn('brook-node', isActiveInView && 'brook-node-pulse', pauseClass)}
          />

          <text
            x="210"
            y="428"
            textAnchor="middle"
            fill="var(--paper)"
            fontSize="18"
            className="font-serif"
          >
            {caption}
          </text>
        </svg>
      </div>
    );
  }

  if (variant === 'page-header') {
    const streams = [0, 1, 2, 3, 4, 5];
    return (
      <div ref={ref} aria-hidden="true" className={cn('pointer-events-none select-none', className)}>
        <svg viewBox="0 0 360 220" fill="none" className="w-full h-full">
          {streams.map((i) => (
            <path
              key={i}
              pathLength={1}
              stroke="var(--moss)"
              strokeOpacity={0.55}
              strokeWidth={1}
              vectorEffect="non-scaling-stroke"
              className={cn(
                hasEntered && 'brook-stream-draw',
                isActiveInView && 'brook-stream-pulse',
                pauseClass
              )}
              style={{
                '--draw-delay': `${i * 60}ms`,
                '--pulse-delay': `${1200 + i * 60}ms`,
              } as React.CSSProperties}
              d={`M 0 ${16 + i * 36} C 140 ${16 + i * 36}, 175 ${104 + i * 3}, 360 ${104 + i * 3}`}
            />
          ))}
        </svg>
      </div>
    );
  }

  if (variant === 'divider') {
    const lanes = [-12, -4, 4, 12];
    return (
      <div ref={ref} aria-hidden="true" className={cn('w-full overflow-hidden py-4', className)}>
        <svg viewBox="0 0 1200 40" preserveAspectRatio="none" fill="none" className="block h-10 w-full">
          {lanes.map((offset, i) => (
            <path
              key={offset}
              pathLength={1}
              stroke="var(--moss)"
              strokeOpacity={0.45}
              strokeWidth={1}
              vectorEffect="non-scaling-stroke"
              className={cn(
                hasEntered && 'brook-stream-draw',
                isActiveInView && 'brook-stream-pulse',
                pauseClass
              )}
              style={{
                '--draw-delay': `${i * 60}ms`,
                '--pulse-delay': `${1200 + i * 60}ms`,
              } as React.CSSProperties}
              d={`M 0 ${20 + offset} C 360 ${20 + offset}, 420 20, 600 20 C 780 20, 840 ${20 - offset}, 1200 ${20 - offset}`}
            />
          ))}
        </svg>
      </div>
    );
  }

  if (variant === 'footer') {
    const lines = [0, 1, 2, 3, 4];
    return (
      <div ref={ref} aria-hidden="true" className={cn('pointer-events-none select-none overflow-hidden', className)}>
        <svg viewBox="0 0 1400 240" preserveAspectRatio="none" fill="none" className="block h-full w-full">
          {lines.map((i) => (
            <path
              key={i}
              pathLength={1}
              stroke="var(--moss)"
              strokeOpacity={0.22}
              strokeWidth={1}
              vectorEffect="non-scaling-stroke"
              className={cn(
                hasEntered && 'brook-stream-draw',
                isActiveInView && 'brook-stream-pulse',
                pauseClass
              )}
              style={{
                '--draw-delay': `${i * 60}ms`,
                '--pulse-delay': `${1200 + i * 60}ms`,
              } as React.CSSProperties}
              d={`M -20 ${36 + i * 42} C 420 ${36 + i * 42}, 780 ${116 + i * 5}, 1420 ${116 + i * 5}`}
            />
          ))}
        </svg>
      </div>
    );
  }

  // 'empty' variant for dashboard & empty states
  return (
    <div ref={ref} aria-hidden="true" className={cn('mx-auto w-40 text-[var(--forest)]', className)}>
      <svg viewBox="0 0 160 72" fill="none" className="block w-full h-auto">
        {[-18, -6, 6, 18].map((offset, i) => (
          <path
            key={offset}
            pathLength={1}
            stroke="var(--moss)"
            strokeOpacity={0.85}
            strokeWidth={1}
            vectorEffect="non-scaling-stroke"
            className={cn(hasEntered && 'brook-stream-draw', pauseClass)}
            style={{ animationDelay: `${i * 60}ms` }}
            d={`M ${80 + offset} 6 C ${80 + offset} 32, ${80 + offset / 4} 38, ${80 + offset / 4} 58`}
          />
        ))}
        <circle cx="80" cy="60" r="4" fill="var(--forest)" />
      </svg>
    </div>
  );
};
