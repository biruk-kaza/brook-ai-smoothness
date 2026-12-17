import React, { useState, useEffect, forwardRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, LogOut, Sun, Moon } from 'lucide-react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import { useTheme } from '@/contexts/ThemeContext';
import { useAuth } from '@/contexts/AuthContext';
import { navigation, siteConfig } from '@/config/content';
import { UserMenu } from '@/components/UserMenu';
import { BrandMark } from '@/components/BrandMark';

const ADMIN_EMAILS = ['birukkida825@gmail.com', 'kidanebiruk33@gmail.com'];

export const Navbar = forwardRef<HTMLElement>((_, ref) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { language, toggleLanguage, t } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const { user, signOut } = useAuth();
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const primaryLinks = navigation.links.filter((l) => l.href !== '/contact');
  const languageLabel = language === 'en' ? 'አማ' : 'EN';
  const languageAria = language === 'en' ? 'Switch language to Amharic' : 'ቋንቋን ወደ እንግሊዝኛ ቀይር';
  const themeAria = theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';

  return (
    <header
      ref={ref}
      className={`fixed inset-x-0 top-0 z-50 px-3 pt-3 ${isOpen ? 'bg-background' : ''}`}
    >
      <nav aria-label="Primary" className={`mx-auto flex h-14 max-w-[1200px] items-center justify-between rounded-full border px-3 transition-colors ${isScrolled && !isOpen ? 'border-border bg-card/80 backdrop-blur-xl' : 'border-transparent'}`}>
        <Link
          to="/"
          className="flex items-center gap-2.5 rounded-full py-1 pr-2 transition-opacity hover:opacity-85"
          aria-label={`${siteConfig.name} home`}
        >
          <BrandMark size={28} />
          <span className="text-[15px] font-semibold tracking-tight text-foreground">
            {siteConfig.name}
          </span>
        </Link>

        {/* Desktop navigation */}
        <ul className="hidden items-center gap-1 lg:flex">
          {primaryLinks.map((link) => (
            <li key={link.href}>
              <NavLink
                to={link.href}
                end={link.href === '/'}
                className="relative block rounded-full px-3.5 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground aria-[current=page]:text-foreground"
              >
                {({ isActive }) => (
                  <>
                    {isActive && <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-full bg-secondary" />}
                    <span className="relative">{t(link.label)}</span>
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Desktop controls */}
        <div className="hidden items-center gap-2 lg:flex">
          <button
            type="button"
            onClick={toggleLanguage}
            aria-label={languageAria}
            className="inline-flex h-8 items-center rounded-full border border-border bg-card px-2.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
          >
            {languageLabel}
          </button>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={themeAria}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border bg-card text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
          >
            {theme === 'dark' ? <Sun className="size-3.5" /> : <Moon className="size-3.5" />}
          </button>

          <div className="mx-1 h-4 w-px bg-border" aria-hidden="true" />

          {user ? (
            <UserMenu />
          ) : (
            <Link
              to="/sign-in"
              className="rounded-full px-3 py-1.5 text-[13.5px] font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {t({ en: 'Sign in', am: 'ይግቡ' })}
            </Link>
          )}

          <Button asChild size="sm">
            <Link to="/contact">
              {t({ en: 'Start a project', am: 'ፕሮጀክት ይጀምሩ' })}
            </Link>
          </Button>
        </div>

        {/* Mobile controls */}
        <div className="flex items-center gap-1.5 lg:hidden">
          <button
            type="button"
            onClick={toggleLanguage}
            aria-label={languageAria}
            className="inline-flex h-9 items-center rounded-full border border-border bg-card px-2.5 text-xs font-medium text-muted-foreground"
          >
            {languageLabel}
          </button>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={themeAria}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-card text-muted-foreground"
          >
            {theme === 'dark' ? <Sun className="size-4" /> : <Moon className="size-4" />}
          </button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsOpen((v) => !v)}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
          >
            {isOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </Button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {isOpen && (
        <div
          id="mobile-menu"
          className="container-custom h-[calc(100dvh-4.25rem)] overflow-y-auto border-t border-border bg-background pb-10 pt-4 lg:hidden"
        >
          <ul className="space-y-1">
            {navigation.links.map((link) => {
              const active = location.pathname === link.href;
              return (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    aria-current={active ? 'page' : undefined}
                    className={`flex min-h-14 items-center justify-between rounded-2xl px-3 text-3xl font-light transition-colors ${
                      active
                        ? 'bg-secondary text-foreground'
                        : 'text-muted-foreground hover:bg-secondary/50 hover:text-foreground'
                    }`}
                  >
                    {t(link.label)}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="mt-6 border-t border-border pt-6 flex flex-col gap-3">
            {user ? (
              <>
                {ADMIN_EMAILS.includes(user.email || '') && (
                  <Button asChild variant="outline" size="lg">
                    <Link to="/admin">Dashboard</Link>
                  </Button>
                )}
                <Button onClick={() => signOut()} variant="ghost" size="lg" className="justify-start">
                  <LogOut /> {t({ en: 'Sign out', am: 'ውጣ' })}
                </Button>
              </>
            ) : (
              <>
                <Button asChild size="lg">
                  <Link to="/contact">{t({ en: 'Start a project', am: 'ፕሮጀክት ይጀምሩ' })}</Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link to="/sign-in">{t({ en: 'Sign in', am: 'ይግቡ' })}</Link>
                </Button>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
});

Navbar.displayName = 'Navbar';
