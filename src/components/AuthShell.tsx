import React from 'react';
import { Link } from 'react-router-dom';
import { siteConfig } from '@/config/content';
import { BrookLogoMark, LanguageSegmentedControl } from '@/components/Navbar';

/** Quiet frame for sign-in, sign-up and password pages. */
export const AuthShell: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="flex min-h-screen flex-col bg-[var(--paper)]">
    <header className="h-[72px] border-b border-[var(--hairline)]">
      <div className="container-custom flex h-full items-center justify-between gap-4">
        <Link to="/" className="inline-flex min-h-11 items-center gap-3" aria-label={`${siteConfig.name} home`}>
          <BrookLogoMark />
          <span lang="en" className="whitespace-nowrap text-[15px] font-semibold tracking-tight text-[var(--ink)]">
            {siteConfig.name}
          </span>
        </Link>
        <LanguageSegmentedControl />
      </div>
    </header>
    <main id="main-content" className="flex flex-1 items-start justify-center px-5 pb-20 pt-10 md:items-center md:pt-8">
      {children}
    </main>
  </div>
);
