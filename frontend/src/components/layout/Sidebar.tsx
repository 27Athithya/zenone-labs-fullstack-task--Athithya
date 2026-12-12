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
    <aside className="sticky top-0 z-50 w-full shrink-0 bg-sidebar text-on-sidebar lg:static lg:h-screen lg:w-60 lg:overflow-y-auto">
      {/* Top Brand & Navigation */}
      <div className="relative flex flex-col gap-gutter-xl p-gutter-md lg:gap-gutter-xl">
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
            className="inline-flex lg:hidden items-center justify-center w-11 h-11 rounded-full bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant shadow-sm transition-colors duration-state-change ease-state-change hover:bg-light-surface-container-low"
          >
            <span className="material-symbols-outlined text-body-md" aria-hidden="true">
              {expanded ? 'close' : 'menu'}
            </span>
          </button>
        </div>

        {/* Primary Nav */}
        <nav id="workspace-navigation" aria-label="Primary navigation" className={`${expanded ? 'flex' : 'hidden'} absolute inset-x-3 top-full flex-col gap-gutter-xs rounded-lg bg-sidebar p-2 shadow-xl lg:static lg:flex lg:rounded-none lg:bg-transparent lg:p-0 lg:shadow-none`}>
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
    </aside>
  );
}
