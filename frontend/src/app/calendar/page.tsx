import WorkspaceLayout from '@/components/layout/WorkspaceLayout';

export default function CalendarPage() {
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const currentMonth = new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

  // Generate sample calendar dates (simplified)
  const dates = Array.from({ length: 35 }, (_, i) => i + 1);

  return (
    <WorkspaceLayout>
      <div className="flex flex-col gap-gutter-lg">
        {/* Page Header */}
        <section className="flex flex-wrap items-center justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <h1 className="font-headline text-headline-lg text-light-on-surface">Calendar</h1>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              View and manage your task schedule
            </p>
          </div>
          <div className="flex items-center gap-gutter-sm">
            <button
              type="button"
              className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-md bg-light-background border border-light-outline-variant text-label-md text-light-on-surface"
            >
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                view_week
              </span>
              <span>Week</span>
            </button>
            <button
              type="button"
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-md bg-light-primary text-light-on-primary font-body text-label-lg shadow-sm"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                add
              </span>
              <span>New Event</span>
            </button>
          </div>
        </section>

        {/* Calendar */}
        <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg shadow-sm p-gutter-lg">
          {/* Calendar Header */}
          <div className="flex items-center justify-between mb-gutter-lg">
            <h2 className="font-headline text-title-lg text-light-on-surface">{currentMonth}</h2>
            <div className="flex items-center gap-gutter-sm">
              <button
                type="button"
                className="inline-flex items-center justify-center w-8 h-8 rounded-md hover:bg-light-surface-container transition-colors"
              >
                <span className="material-symbols-outlined text-body-md text-light-on-surface" aria-hidden="true">
                  chevron_left
                </span>
              </button>
              <button
                type="button"
                className="inline-flex items-center justify-center px-gutter-md py-gutter-xs rounded-md bg-light-background border border-light-outline-variant text-label-sm text-light-on-surface"
              >
                Today
              </button>
              <button
                type="button"
                className="inline-flex items-center justify-center w-8 h-8 rounded-md hover:bg-light-surface-container transition-colors"
              >
                <span className="material-symbols-outlined text-body-md text-light-on-surface" aria-hidden="true">
                  chevron_right
                </span>
              </button>
            </div>
          </div>

          {/* Days of Week */}
          <div className="grid grid-cols-7 gap-gutter-xs mb-gutter-xs">
            {days.map((day) => (
              <div key={day} className="text-center font-body text-label-md text-light-on-surface-variant p-gutter-sm">
                {day}
              </div>
            ))}
          </div>

          {/* Calendar Grid */}
          <div className="grid grid-cols-7 gap-gutter-xs">
            {dates.map((date, index) => (
              <div
                key={index}
                className={`min-h-24 p-gutter-sm border border-light-outline-variant rounded-md hover:bg-light-surface-container-low transition-colors cursor-pointer ${
                  date === 26 ? 'bg-light-primary-container border-light-primary' : 'bg-light-surface-container-lowest'
                }`}
              >
                <div className="font-body text-body-sm text-light-on-surface">{date > 31 ? date - 31 : date}</div>
                {date === 26 && (
                  <div className="mt-gutter-xs">
                    <div className="text-label-sm bg-status-progress-bg text-on-status-progress-bg px-gutter-xs py-gutter-xs rounded">
                      Meeting
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      </div>
    </WorkspaceLayout>
  );
}
