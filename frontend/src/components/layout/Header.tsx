import HeaderSearch from './HeaderSearch';
import HeaderTools from './HeaderTools';
import { signOut } from '@/services/auth.service';
import Link from 'next/link';

export default function Header({ name }: { name: string }) {
  return (
    <header className="flex flex-wrap items-center justify-between gap-2 border-b border-light-outline-variant bg-light-surface-container-lowest px-3 py-2.5 sm:gap-gutter-md sm:px-gutter-xl sm:py-gutter-sm">
      {/* Global Search */}
      <HeaderSearch />

      {/* Right Header Controls */}
      <div className="flex max-w-full min-w-0 flex-1 items-center justify-end gap-1.5 sm:flex-none sm:gap-gutter-md">
        <HeaderTools />{/* User Profile */}
        <Link
          href="/settings"
          className="inline-flex min-w-0 max-w-[9rem] items-center gap-1 rounded-full px-2 py-1.5 hover:bg-light-surface-container-low transition-colors duration-state-change ease-state-change sm:max-w-full sm:gap-gutter-sm sm:py-gutter-xs"
        >
          <span aria-hidden="true">{name.slice(0, 1).toUpperCase()}</span>
          <span className="hidden truncate font-body text-label-lg text-light-on-surface sm:inline">{name}</span>
          <span className="material-symbols-outlined text-body-md text-light-on-surface-variant" aria-hidden="true">
            keyboard_arrow_down
          </span>
        </Link><form action={signOut}><button type="submit" className="hidden rounded-md px-2 py-2 text-label-md text-light-on-surface-variant hover:bg-light-background sm:inline-flex">Sign out</button></form>
      </div>
    </header>
  );
}
