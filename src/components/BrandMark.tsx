import React, { useId } from 'react';
import { useCopy } from '@/hooks/useSiteCopy';

interface BrandMarkProps {
  className?: string;
  size?: number;
}

/**
 * The BROOK AI mark. Shows the logo uploaded in the admin (Page text → Site-wide)
 * and falls back to the built-in circuit-B emblem, drawn in the site's Still Water teal.
 */
export const BrandMark: React.FC<BrandMarkProps> = ({ className = '', size = 28 }) => {
  const gradId = useId();
  const { plain } = useCopy();
  const logo = plain('site.logo');

  if (logo) {
    return <img src={logo} alt="" width={size} height={size} className={`rounded-lg object-cover ${className}`} style={{ width: size, height: size }} />;
  }

  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id={gradId} x1="4" y1="4" x2="28" y2="28" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#4DE8F4" />
          <stop offset="55%" stopColor="#14B8C8" />
          <stop offset="100%" stopColor="#0E7C8A" />
        </linearGradient>
      </defs>
      <rect width="32" height="32" rx="8" fill="#0A2229" />
      <rect x="0.75" y="0.75" width="30.5" height="30.5" rx="7.25" stroke={`url(#${gradId})`} strokeOpacity="0.45" strokeWidth="1.2" />
      <path
        d="M14.5 8.5H11.5C9.84 8.5 8.5 9.84 8.5 11.5V13.5M14.5 13H11.5M14.5 19H11.5M14.5 23.5H11.5C9.84 23.5 8.5 22.16 8.5 20.5V18.5M8.5 16H13"
        stroke={`url(#${gradId})`} strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"
      />
      <circle cx="11.2" cy="13" r="1.15" fill="#4DE8F4" />
      <circle cx="11.2" cy="19" r="1.15" fill="#14B8C8" />
      <path
        d="M17.25 8.5H20.5C22.43 8.5 24 9.84 24 11.75C24 13.3 22.95 14.55 21.45 15.05C23.15 15.5 24.35 16.95 24.35 18.75C24.35 20.9 22.6 22.5 20.4 22.5H17.25V8.5Z"
        stroke={`url(#${gradId})`} strokeWidth="1.85" strokeLinejoin="round"
      />
      <path d="M17.25 15.25H21.25" stroke={`url(#${gradId})`} strokeWidth="1.75" strokeLinecap="round" />
    </svg>
  );
};
