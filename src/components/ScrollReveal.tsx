import React from 'react';

/**
 * Kept for API compatibility. Content is always visible: no hidden initial
 * state, no observers, so nothing depends on JavaScript to appear.
 */
interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  width?: 'fit-content' | '100%';
  delay?: number;
  direction?: 'up' | 'down' | 'left' | 'right' | 'none';
  distance?: number;
  scale?: number;
  stagger?: boolean;
}

export const ScrollReveal = ({ children, className = '' }: ScrollRevealProps) => (
  <div className={className}>{children}</div>
);
