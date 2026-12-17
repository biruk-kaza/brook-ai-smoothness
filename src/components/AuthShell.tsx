import React from 'react';
import { Link } from 'react-router-dom';
import { Sun, Moon, ArrowLeft } from 'lucide-react';
import { siteConfig } from '@/config/content';
import { BrandMark } from '@/components/BrandMark';
import { useTheme } from '@/contexts/ThemeContext';

/** Minimal studio frame for sign-in, sign-up, and password recovery pages. */
export const AuthShell: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { theme, toggleTheme } = useTheme();
  return (
    <div className="relative flex min-h-screen flex-col bg-background">
      <div className="pointer-events-none absolute inset-0 bg-[repeating-radial-gradient(circle_at_50%_55%,transparent_0_99px,hsl(var(--flow)/0.14)_100px_101px)]" />
      <header className="relative container-custom flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5" aria-label={`${siteConfig.name} home`}>
          <BrandMark size={28} />
          <span className="text-[15px] font-semibold tracking-tight">{siteConfig.name}</span>
        </Link>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border bg-card text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
          >
            {theme === 'dark' ? <Sun className="size-3.5" /> : <Moon className="size-3.5" />}
          </button>
          <Link
            to="/"
            className="inline-flex h-8 items-center gap-1.5 rounded-full border border-border bg-card px-3 text-xs font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
          >
            <ArrowLeft className="size-3.5" />
            Home
          </Link>
        </div>
      </header>
      <main className="relative flex flex-1 items-start justify-center px-5 pb-20 pt-8 md:items-center md:pt-0">
        {children}
      </main>
    </div>
  );
};
