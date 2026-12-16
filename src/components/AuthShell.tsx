import React from 'react';
import { Link } from 'react-router-dom';
import { siteConfig } from '@/config/content';

/** Quiet frame for sign-in, sign-up and password pages: logo home link plus a centred form. */
export const AuthShell: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="flex min-h-screen flex-col bg-background">
    <header className="container-custom flex h-16 items-center md:h-[72px]">
      <Link to="/" className="flex items-center gap-2.5" aria-label={`${siteConfig.name} home`}>
        <img src="/brook-logo.png" alt="" width={28} height={28} className="h-7 w-7 rounded-sm object-cover" />
        <span className="text-[0.95rem] font-semibold tracking-tight">{siteConfig.name}</span>
      </Link>
    </header>
    <main className="flex flex-1 items-start justify-center px-5 pb-20 pt-8 md:items-center md:pt-0">{children}</main>
  </div>
);
