import { Link } from 'react-router-dom';
import { LogOut, LayoutDashboard } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { useLanguage } from '@/contexts/LanguageContext';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

const ADMIN_EMAILS = ['birukkida825@gmail.com', 'kidanebiruk33@gmail.com'];

export const UserMenu = () => {
  const { user, signOut } = useAuth();
  const { t } = useLanguage();

  if (!user) return null;

  const userEmail = user.email || '';
  const fullName = (user.user_metadata?.full_name as string | undefined) || userEmail.split('@')[0] || 'User';
  const initials = fullName
    .split(/[\s._-]+/)
    .filter(Boolean)
    .map((part) => part[0])
    .slice(0, 2)
    .join('')
    .toUpperCase() || 'BA';

  const isAdmin = ADMIN_EMAILS.includes(userEmail);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          aria-label={t({ en: 'Account menu', am: 'የመለያ ምናሌ' })}
          className="inline-flex h-11 w-11 items-center justify-center rounded-[2px] border border-[var(--hairline-strong)] bg-[var(--paper-2)] text-sm font-medium text-[var(--forest)] transition-colors duration-150 hover:border-[var(--forest)] hover:bg-[var(--forest)] hover:text-[var(--paper)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--focus-ring)] focus-visible:outline-offset-[3px]"
        >
          <span lang="en">{initials}</span>
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        sideOffset={8}
        className="w-64 rounded-[2px] border border-[var(--hairline-strong)] bg-[var(--paper)] p-1.5 shadow-popover z-50"
      >
        <DropdownMenuLabel className="px-2.5 py-2 font-normal">
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              lang="en"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[2px] border border-[var(--hairline)] bg-[var(--paper-2)] text-xs font-semibold text-[var(--forest)]"
            >
              {initials}
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-[var(--ink)]">{fullName}</p>
              <p className="truncate text-xs text-[var(--ink-2)]" lang="en">{userEmail}</p>
            </div>
          </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator className="bg-[var(--hairline)]" />
        {isAdmin && (
          <DropdownMenuItem asChild className="min-h-11 cursor-pointer rounded-[2px] px-2.5 text-sm text-[var(--ink)] focus:bg-[var(--paper-2)]">
            <Link to="/admin" className="flex items-center gap-2.5">
              <LayoutDashboard className="h-4 w-4 text-[var(--forest)]" strokeWidth={1.5} />
              <span>{t({ en: 'Dashboard', am: 'ዳሽቦርድ' })}</span>
            </Link>
          </DropdownMenuItem>
        )}
        <DropdownMenuItem
          className="min-h-11 cursor-pointer rounded-[2px] px-2.5 text-sm text-[var(--error)] focus:bg-[var(--error-soft)] focus:text-[var(--error)]"
          onClick={() => signOut()}
        >
          <LogOut className="mr-2.5 h-4 w-4" strokeWidth={1.5} />
          <span>{t({ en: 'Sign out', am: 'ውጣ' })}</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
