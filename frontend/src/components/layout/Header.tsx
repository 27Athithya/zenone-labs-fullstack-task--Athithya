import Link from 'next/link';

export default function Header() {
  return (
    <header className="bg-light-surface-container-lowest border-b border-light-outline-variant px-gutter-md sm:px-gutter-xl py-gutter-sm flex flex-wrap items-center justify-between gap-gutter-md">
      {/* Global Search */}
      <form action="/tasks" role="search" className="relative w-full sm:flex-1 sm:max-w-md">
        <span
          className="material-symbols-outlined text-title-lg text-light-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
          aria-hidden="true"
        >
          search
        </span>
        <input
          type="search"
          name="q"
          aria-label="Search tasks"
          placeholder="Search tasks..."
          className="w-full pl-10 pr-10 py-gutter-sm rounded-md bg-light-background border border-light-outline-variant text-body-sm text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-1 focus:ring-light-primary"
        />
        <button type="submit" aria-label="Submit task search" className="absolute right-2 top-1/2 -translate-y-1/2 rounded-sm p-1 text-light-primary hover:bg-light-surface-container-low">
          <span className="material-symbols-outlined text-body-md" aria-hidden="true">arrow_forward</span>
        </button>
      </form>

      {/* Right Header Controls */}
      <div className="flex flex-wrap items-center gap-gutter-sm sm:gap-gutter-md">
        {/* Theme Toggle Pill */}
        <div
          className="inline-flex items-center gap-gutter-xs p-gutter-xs rounded-full bg-light-background border border-light-outline-variant"
          role="group"
          aria-label="Theme mode"
        >
          <button
            type="button"
            aria-label="Light mode"
            aria-pressed="true"
            className="w-7 h-7 rounded-full bg-light-primary text-light-on-primary flex items-center justify-center"
          >
            <span
              className="material-symbols-outlined text-body-md"
              style={{ fontVariationSettings: "'FILL' 1" }}
              aria-hidden="true"
            >
              light_mode
            </span>
          </button>
          <button
            type="button"
            aria-label="Dark mode"
            aria-pressed="false"
            className="w-7 h-7 rounded-full text-light-on-surface-variant flex items-center justify-center hover:text-light-on-surface"
          >
            <span className="material-symbols-outlined text-body-md" aria-hidden="true">
              dark_mode
            </span>
          </button>
        </div>

        {/* Notification Bell */}
        <div className="relative">
          <button
            type="button"
            aria-label="Notifications"
            className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface transition-colors duration-state-change ease-state-change hover:bg-light-surface-container-low"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              notifications
            </span>
          </button>
          <span
            role="status"
            aria-label="Unread notifications"
            className="w-2 h-2 rounded-full bg-light-error absolute top-1 right-1"
          ></span>
        </div>

        {/* User Profile */}
        <Link
          href="/settings"
          className="inline-flex items-center gap-gutter-sm pl-gutter-xs pr-gutter-sm py-gutter-xs rounded-full hover:bg-light-surface-container-low transition-colors duration-state-change ease-state-change"
        >
          <img
            src="https://ui-avatars.com/api/?name=John+Doe&background=9E4718&color=fff"
            alt="John Doe"
            className="w-8 h-8 rounded-full object-cover border border-light-outline-variant"
          />
          <span className="font-body text-label-lg text-light-on-surface">John Doe</span>
          <span className="material-symbols-outlined text-body-md text-light-on-surface-variant" aria-hidden="true">
            keyboard_arrow_down
          </span>
        </Link>
      </div>
    </header>
  );
}
