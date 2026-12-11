import HeaderSearch from './HeaderSearch';
import HeaderTools from './HeaderTools';
import { signOut } from '@/services/auth.service';
import Link from 'next/link';

export default function Header({ name }: { name: string }) {
  return (
    <header className="bg-light-surface-container-lowest border-b border-light-outline-variant px-gutter-md sm:px-gutter-xl py-gutter-sm flex flex-wrap items-center justify-between gap-gutter-md">
      {/* Global Search */}
      <HeaderSearch />

      {/* Right Header Controls */}
      <div className="flex max-w-full min-w-0 flex-wrap items-center gap-gutter-sm sm:gap-gutter-md">
        <HeaderTools />{/* User Profile */}
        <Link
          href="/settings"
          className="inline-flex min-w-0 max-w-full items-center gap-gutter-sm pl-gutter-xs pr-gutter-sm py-gutter-xs rounded-full hover:bg-light-surface-container-low transition-colors duration-state-change ease-state-change"
        >
          <span aria-hidden="true">{name.slice(0, 1).toUpperCase()}</span>
          <span className="truncate font-body text-label-lg text-light-on-surface">{name}</span>
          <span className="material-symbols-outlined text-body-md text-light-on-surface-variant" aria-hidden="true">
            keyboard_arrow_down
          </span>
        </Link><form action={signOut}><button type="submit">Sign out</button></form>
      </div>
    </header>
  );
}
