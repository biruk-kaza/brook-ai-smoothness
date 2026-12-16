import React, { useState, useEffect, forwardRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/contexts/AuthContext';
import { navigation, siteConfig } from '@/config/content';
import { UserMenu } from '@/components/UserMenu';

const ADMIN_EMAILS = ['birukkida825@gmail.com', 'kidanebiruk33@gmail.com'];

export const Navbar = forwardRef<HTMLElement>((_, ref) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { language, toggleLanguage, t } = useLanguage();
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
  const languageLabel = language === 'en' ? 'አማርኛ' : 'English';
  const languageAria = language === 'en' ? 'Switch language to Amharic' : 'ቋንቋን ወደ እንግሊዝኛ ቀይር';

  return (
    <header
      ref={ref}
      className={`fixed inset-x-0 top-0 z-50 border-b transition-[border-color] duration-200 ${
        isOpen ? 'bg-background' : 'bg-background/95 backdrop-blur-sm'
      } ${isScrolled || isOpen ? 'border-border' : 'border-transparent'}`}
    >
      <nav aria-label="Primary" className="container-custom flex h-16 items-center justify-between md:h-[72px]">
        <Link to="/" className="flex items-center gap-2.5" aria-label={`${siteConfig.name} home`}>
          <img src="/brook-logo.png" alt="" width={28} height={28} className="h-7 w-7 rounded-sm object-cover" />
          <span className="text-[0.95rem] font-semibold tracking-tight">{siteConfig.name}</span>
        </Link>

        {/* Desktop */}
        <ul className="hidden items-center gap-8 lg:flex">
          {primaryLinks.map((link) => (
            <li key={link.href}>
              <NavLink
                to={link.href}
                end={link.href === '/'}
                className={({ isActive }) =>
                  `link-underline py-1 text-sm ${isActive ? 'text-foreground' : 'text-muted-foreground hover:text-foreground'}`
                }
              >
                {t(link.label)}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-5 lg:flex">
          <button
            type="button"
            onClick={toggleLanguage}
            aria-label={languageAria}
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            {languageLabel}
          </button>
          {user ? (
            <UserMenu />
          ) : (
            <Link to="/sign-in" className="link-underline py-1 text-sm text-muted-foreground hover:text-foreground">
              {t({ en: 'Sign in', am: 'ይግቡ' })}
            </Link>
          )}
          <Button asChild size="sm">
            <Link to="/contact">{t({ en: 'Contact us', am: 'ያግኙን' })}</Link>
          </Button>
        </div>

        {/* Mobile */}
        <div className="flex items-center gap-1 lg:hidden">
          <button
            type="button"
            onClick={toggleLanguage}
            aria-label={languageAria}
            className="h-11 px-3 text-sm text-muted-foreground"
          >
            {languageLabel}
          </button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsOpen((v) => !v)}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
          >
            {isOpen ? <X className="!size-5" /> : <Menu className="!size-5" />}
          </Button>
        </div>
      </nav>

      {isOpen && (
        <div
          id="mobile-menu"
          className="container-custom h-[calc(100dvh-4rem)] overflow-y-auto pb-10 lg:hidden"
        >
          <ul className="rule-list border-t border-border">
            {navigation.links.map((link) => (
              <li key={link.href}>
                <Link
                  to={link.href}
                  aria-current={location.pathname === link.href ? 'page' : undefined}
                  className={`flex min-h-14 items-center font-serif text-2xl ${
                    location.pathname === link.href ? 'text-foreground' : 'text-muted-foreground'
                  }`}
                >
                  {t(link.label)}
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-col gap-3">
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
                  <Link to="/sign-up">{t({ en: 'Create account', am: 'መለያ ይፍጠሩ' })}</Link>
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
