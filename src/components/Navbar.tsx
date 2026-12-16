import React, { useState, useEffect, forwardRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/contexts/AuthContext';
import { navigation, siteConfig } from '@/config/content';
import { UserMenu } from '@/components/UserMenu';
import { cn } from '@/lib/utils';

const ADMIN_EMAILS = ['birukkida825@gmail.com', 'kidanebiruk33@gmail.com'];

/** Crisp SVG logo mark harmonized with the warm paper + forest palette. */
export const BrookLogoMark: React.FC<{ inverted?: boolean }> = ({ inverted = false }) => (
  <svg
    width="28"
    height="28"
    viewBox="0 0 28 28"
    fill="none"
    aria-hidden="true"
    className="shrink-0"
  >
    <rect
      width="28"
      height="28"
      rx="2"
      fill={inverted ? 'var(--paper)' : 'var(--forest)'}
    />
    <path
      d="M6.5 7.5C11 7.5 11 14 15.5 14H21M6.5 14H21M6.5 20.5C11 20.5 11 14 15.5 14"
      stroke={inverted ? 'var(--forest-deep)' : 'var(--paper)'}
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    <circle
      cx="21"
      cy="14"
      r="1.75"
      fill={inverted ? 'var(--forest-deep)' : 'var(--paper)'}
    />
  </svg>
);

export const LanguageSegmentedControl: React.FC<{ inverted?: boolean }> = ({ inverted = false }) => {
  const { language, setLanguage } = useLanguage();

  return (
    <div
      role="group"
      aria-label="Language"
      className={cn(
        'inline-flex h-11 shrink-0 rounded-[2px] border p-0.5',
        inverted
          ? 'border-[rgba(245,245,240,0.28)] bg-transparent'
          : 'border-[var(--hairline-strong)] bg-[var(--paper)]'
      )}
    >
      <button
        type="button"
        lang="am"
        aria-pressed={language === 'am'}
        onClick={() => setLanguage('am')}
        className={cn(
          'inline-flex w-11 items-center justify-center rounded-[1px] text-xs font-medium transition-colors duration-150',
          language === 'am'
            ? inverted
              ? 'bg-[var(--paper)] text-[var(--ink)]'
              : 'bg-[var(--forest)] text-[var(--paper)]'
            : inverted
              ? 'text-[rgba(245,245,240,0.82)] hover:text-[var(--paper)]'
              : 'text-[var(--ink-2)] hover:bg-[var(--paper-2)] hover:text-[var(--ink)]'
        )}
      >
        አማ
      </button>
      <button
        type="button"
        lang="en"
        aria-pressed={language === 'en'}
        onClick={() => setLanguage('en')}
        className={cn(
          'inline-flex w-11 items-center justify-center rounded-[1px] text-xs font-medium transition-colors duration-150',
          language === 'en'
            ? inverted
              ? 'bg-[var(--paper)] text-[var(--ink)]'
              : 'bg-[var(--forest)] text-[var(--paper)]'
            : inverted
              ? 'text-[rgba(245,245,240,0.82)] hover:text-[var(--paper)]'
              : 'text-[var(--ink-2)] hover:bg-[var(--paper-2)] hover:text-[var(--ink)]'
        )}
      >
        EN
      </button>
    </div>
  );
};

export const Navbar = forwardRef<HTMLElement>((_, ref) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { t } = useLanguage();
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

  return (
    <header
      ref={ref}
      className={cn(
        'fixed inset-x-0 top-0 z-50 h-[72px] border-b transition-[border-color,background-color] duration-200 ease-brook',
        isOpen
          ? 'border-[var(--hairline)] bg-[var(--paper)]'
          : isScrolled
            ? 'border-[var(--hairline)] bg-[rgba(245,245,240,0.9)] backdrop-blur-md'
            : 'border-transparent bg-[rgba(245,245,240,0.9)] backdrop-blur-md'
      )}
    >
      <nav aria-label="Primary" className="container-custom flex h-full items-center justify-between gap-4">
        <Link
          to="/"
          className="inline-flex min-h-11 items-center gap-3 pr-2"
          aria-label={`${siteConfig.name} home`}
        >
          <BrookLogoMark />
          <span lang="en" className="whitespace-nowrap text-[15px] font-semibold tracking-tight text-[var(--ink)]">
            {siteConfig.name}
          </span>
        </Link>

        {/* Desktop Links */}
        <ul className="hidden items-center gap-7 lg:flex">
          {primaryLinks.map((link) => (
            <li key={link.href}>
              <NavLink
                to={link.href}
                end={link.href === '/'}
                className={({ isActive }) =>
                  cn(
                    'inline-flex min-h-11 items-center whitespace-nowrap px-1 text-[15px] transition-colors duration-200',
                    isActive
                      ? 'text-[var(--ink)]'
                      : 'text-[var(--ink-2)] hover:text-[var(--ink)]'
                  )
                }
              >
                {({ isActive }) => (
                  <span
                    className={cn(
                      'link-underline py-1',
                      isActive && 'bg-[length:100%_1px]'
                    )}
                  >
                    {t(link.label)}
                  </span>
                )}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-3 lg:flex">
          <LanguageSegmentedControl />
          {user ? (
            <UserMenu />
          ) : (
            <Link
              to="/sign-in"
              className="inline-flex min-h-11 items-center whitespace-nowrap px-2 text-[15px] text-[var(--ink-2)] hover:text-[var(--ink)]"
            >
              <span className="link-underline py-1">{t({ en: 'Sign in', am: 'ይግቡ' })}</span>
            </Link>
          )}
          <Button asChild size="default">
            <Link to="/contact">{t({ en: 'Contact us', am: 'ያግኙን' })}</Link>
          </Button>
        </div>

        {/* Mobile Actions */}
        <div className="flex items-center gap-2 lg:hidden">
          <LanguageSegmentedControl />
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsOpen((v) => !v)}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            aria-label={isOpen ? t({ en: 'Close menu', am: 'ምናሌን ዝጋ' }) : t({ en: 'Open menu', am: 'ምናሌን ክፈት' })}
          >
            {isOpen ? <X className="!size-5" strokeWidth={1.5} /> : <Menu className="!size-5" strokeWidth={1.5} />}
          </Button>
        </div>
      </nav>

      {/* Mobile Full-Height Sheet */}
      {isOpen && (
        <div
          id="mobile-menu"
          className="container-custom flex h-[calc(100dvh-72px)] flex-col justify-between overflow-y-auto border-t border-[var(--hairline)] bg-[var(--paper)] py-8 lg:hidden"
        >
          <ul className="rule-list border-y border-[var(--hairline)]">
            {navigation.links.map((link, index) => {
              const active = location.pathname === link.href;
              return (
                <li
                  key={link.href}
                  className="reveal-item"
                  style={{ animationDuration: '380ms', animationDelay: `${index * 40}ms` }}
                >
                  <Link
                    to={link.href}
                    aria-current={active ? 'page' : undefined}
                    className={cn(
                      'flex min-h-14 items-center justify-between py-3 font-serif text-[26px] leading-snug transition-colors',
                      active ? 'text-[var(--forest)]' : 'text-[var(--ink)] hover:text-[var(--forest)]'
                    )}
                  >
                    <span>{t(link.label)}</span>
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="mt-8 flex flex-col gap-3">
            {user ? (
              <>
                {ADMIN_EMAILS.includes(user.email || '') && (
                  <Button asChild variant="outline" size="lg" className="w-full">
                    <Link to="/admin">{t({ en: 'Dashboard', am: 'ዳሽቦርድ' })}</Link>
                  </Button>
                )}
                <Button onClick={() => signOut()} variant="ghost" size="lg" className="w-full justify-start">
                  <LogOut strokeWidth={1.5} />
                  {t({ en: 'Sign out', am: 'ውጣ' })}
                </Button>
              </>
            ) : (
              <>
                <Button asChild size="lg" className="w-full">
                  <Link to="/sign-up">{t({ en: 'Create account', am: 'መለያ ይፍጠሩ' })}</Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="w-full">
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
