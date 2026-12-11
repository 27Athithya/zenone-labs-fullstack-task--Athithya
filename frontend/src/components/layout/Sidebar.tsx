'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navigationItems = [
  { href: '/dashboard', icon: 'home', label: 'Dashboard' },
  { href: '/tasks', icon: 'checklist', label: 'My Tasks' },
  { href: '/kanban', icon: 'view_kanban', label: 'Kanban Board' },
  { href: '/calendar', icon: 'calendar_today', label: 'Calendar' },
  { href: '/analytics', icon: 'bar_chart', label: 'Analytics' },
];

export default function Sidebar() {
  const pathname = usePathname();
  const [expanded, setExpanded] = useState(false);

  return (
    <aside className="w-full lg:w-60 shrink-0 lg:sticky lg:top-0 lg:h-screen lg:overflow-y-auto bg-sidebar text-on-sidebar flex flex-col justify-between p-gutter-md relative">
      {/* Top Brand & Navigation */}
      <div className="flex flex-col gap-gutter-xl">
        {/* Brand Row */}
        <div className="flex items-center justify-between px-gutter-sm pt-gutter-xs">
          <div className="flex items-center gap-gutter-sm">
            <span className="w-8 h-8 rounded-md bg-light-primary text-light-on-primary flex items-center justify-center shadow-sm">
              <span className="material-symbols-outlined text-title-lg" style={{ fontVariationSettings: "'FILL' 1" }} aria-hidden="true">
                check_box
              </span>
            </span>
            <span className="font-headline text-title-lg text-on-sidebar tracking-tight">TaskFlow</span>
          </div>
          <button
            type="button"
            aria-label="Toggle navigation"
            aria-controls="workspace-navigation"
            aria-expanded={expanded}
            onClick={() => setExpanded((open) => !open)}
            className="inline-flex lg:hidden items-center justify-center w-7 h-7 rounded-full bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant shadow-sm transition-colors duration-state-change ease-state-change hover:bg-light-surface-container-low"
          >
            <span className="material-symbols-outlined text-body-md" aria-hidden="true">
              {expanded ? 'close' : 'menu'}
            </span>
          </button>
        </div>

        {/* Primary Nav */}
        <nav id="workspace-navigation" aria-label="Primary navigation" className={`${expanded ? 'flex' : 'hidden'} lg:flex flex-col gap-gutter-xs`}>
          {navigationItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setExpanded(false)}
                aria-current={isActive ? 'page' : undefined}
                className={
                  isActive
                    ? 'flex items-center gap-gutter-sm px-gutter-md py-gutter-sm rounded-md bg-light-primary text-light-on-primary font-body text-label-lg transition-colors duration-state-change ease-state-change'
                    : 'flex items-center gap-gutter-sm px-gutter-md py-gutter-sm rounded-md text-on-sidebar opacity-85 hover:opacity-100 hover:bg-light-inverse-surface font-body text-body-md transition-colors duration-state-change ease-state-change'
                }
              >
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  {item.icon}
                </span>
                <span>{item.label}</span>
              </Link>
            );
          })}

          <div className="my-gutter-sm border-t border-light-inverse-surface"></div>

          <Link
            href="/settings"
            onClick={() => setExpanded(false)}
            aria-current={pathname === '/settings' ? 'page' : undefined}
            className="aria-[current=page]:bg-light-primary aria-[current=page]:opacity-100 flex items-center gap-gutter-sm px-gutter-md py-gutter-sm rounded-md text-on-sidebar opacity-85 hover:opacity-100 hover:bg-light-inverse-surface font-body text-body-md transition-colors duration-state-change ease-state-change"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              settings
            </span>
            <span>Settings</span>
          </Link>
        </nav>
      </div>

      {/* Upgrade to Pro Promo Card */}
      <article className="hidden lg:flex mt-gutter-xl rounded-lg bg-light-inverse-surface p-gutter-md flex-col gap-gutter-sm relative overflow-hidden border border-light-primary">
        <header className="flex flex-col gap-gutter-xs relative z-10">
          <h3 className="font-headline text-title-md text-on-sidebar">Upgrade to Pro</h3>
          <p className="text-body-sm text-on-sidebar opacity-85 text-pretty">
            Unlock advanced features, team collaboration, and more.
          </p>
        </header>
        <footer className="relative z-10 pt-gutter-xs">
          <button
            type="button"
            className="w-full inline-flex items-center justify-center gap-gutter-xs py-gutter-sm px-gutter-md rounded-md bg-light-surface-container-lowest text-light-on-surface font-body text-label-md shadow-sm transition-colors duration-state-change ease-state-change hover:bg-light-surface-container-low"
          >
            <span
              className="material-symbols-outlined text-body-md text-light-secondary"
              style={{ fontVariationSettings: "'FILL' 1" }}
              aria-hidden="true"
            >
              workspace_premium
            </span>
            <span>Upgrade Now</span>
          </button>
        </footer>
      </article>
    </aside>
  );
}
