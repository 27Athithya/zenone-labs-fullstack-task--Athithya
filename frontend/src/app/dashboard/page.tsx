import WorkspaceLayout from '@/components/layout/WorkspaceLayout';

export default function DashboardPage() {
  return (
    <WorkspaceLayout>
      <div className="flex flex-col gap-gutter-lg">
        {/* Greeting & Primary CTA Row */}
        <section className="flex flex-wrap items-center justify-between gap-gutter-md">
          <div className="flex items-center gap-gutter-md">
            <img
              src="https://images.unsplash.com/photo-1495616811223-4d98c6e9c869?w=100&h=100&fit=crop"
              alt="Warm desert sunrise"
              className="w-12 h-12 rounded-md object-cover border border-light-outline-variant shadow-sm shrink-0"
            />
            <div className="flex flex-col gap-gutter-xs">
              <div className="flex items-center gap-gutter-sm">
                <h1 className="font-headline text-headline-lg text-light-on-surface text-balance">
                  Good Morning, John!
                </h1>
                <span
                  className="material-symbols-outlined text-headline-md text-light-secondary"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                  aria-hidden="true"
                >
                  waving_hand
                </span>
              </div>
              <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                Here&apos;s your task overview for today, {new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}.
              </p>
            </div>
          </div>

          <button
            type="button"
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-md bg-light-primary text-light-on-primary font-body text-label-lg shadow-sm transition-colors duration-state-change ease-state-change hover:opacity-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              add
            </span>
            <span>Create Task</span>
          </button>
        </section>

        {/* 4 KPI Stat Cards */}
        <section aria-label="Task metrics" className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-gutter-md items-stretch">
          {/* KPI 1: Total Tasks */}
          <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg shadow-sm flex items-center justify-between gap-gutter-sm relative overflow-hidden">
            <div className="flex items-center gap-gutter-md relative z-10">
              <span className="w-11 h-11 rounded-full bg-light-surface-container-low text-light-primary flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                  layers
                </span>
              </span>
              <div className="flex flex-col">
                <span className="font-body text-label-md text-light-on-surface-variant">Total Tasks</span>
                <span className="font-headline text-display-lg text-light-on-surface tabular-nums">48</span>
              </div>
            </div>
            <span
              role="status"
              className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-status-completed-bg text-on-status-completed-bg font-body text-label-sm tabular-nums self-end relative z-10"
            >
              <span className="material-symbols-outlined text-label-md" aria-hidden="true">
                arrow_upward
              </span>
              <span>+12%</span>
            </span>
          </article>

          {/* KPI 2: In Progress */}
          <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg shadow-sm flex items-center justify-between gap-gutter-sm relative overflow-hidden">
            <div className="flex items-center gap-gutter-md relative z-10">
              <span className="w-11 h-11 rounded-full bg-status-progress-bg text-on-status-progress-bg flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                  autorenew
                </span>
              </span>
              <div className="flex flex-col">
                <span className="font-body text-label-md text-light-on-surface-variant">In Progress</span>
                <span className="font-headline text-display-lg text-light-on-surface tabular-nums">14</span>
              </div>
            </div>
            <span
              role="status"
              className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-status-completed-bg text-on-status-completed-bg font-body text-label-sm tabular-nums self-end relative z-10"
            >
              <span className="material-symbols-outlined text-label-md" aria-hidden="true">
                arrow_upward
              </span>
              <span>+27%</span>
            </span>
          </article>

          {/* KPI 3: Completed */}
          <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg shadow-sm flex items-center justify-between gap-gutter-sm relative overflow-hidden">
            <div className="flex items-center gap-gutter-md relative z-10">
              <span className="w-11 h-11 rounded-full bg-status-completed-bg text-on-status-completed-bg flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                  check
                </span>
              </span>
              <div className="flex flex-col">
                <span className="font-body text-label-md text-light-on-surface-variant">Completed</span>
                <span className="font-headline text-display-lg text-light-on-surface tabular-nums">18</span>
              </div>
            </div>
            <span
              role="status"
              className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-status-completed-bg text-on-status-completed-bg font-body text-label-sm tabular-nums self-end relative z-10"
            >
              <span className="material-symbols-outlined text-label-md" aria-hidden="true">
                arrow_upward
              </span>
              <span>+20%</span>
            </span>
          </article>

          {/* KPI 4: Overdue */}
          <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg shadow-sm flex items-center justify-between gap-gutter-sm relative overflow-hidden">
            <div className="flex items-center gap-gutter-md relative z-10">
              <span className="w-11 h-11 rounded-full bg-status-overdue-bg text-on-status-overdue-bg flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                  schedule
                </span>
              </span>
              <div className="flex flex-col">
                <span className="font-body text-label-md text-light-on-surface-variant">Overdue</span>
                <span className="font-headline text-display-lg text-light-on-surface tabular-nums">4</span>
              </div>
            </div>
            <span
              role="status"
              className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-status-overdue-bg text-on-status-overdue-bg font-body text-label-sm tabular-nums self-end relative z-10"
            >
              <span className="material-symbols-outlined text-label-md" aria-hidden="true">
                arrow_downward
              </span>
              <span>-25%</span>
            </span>
          </article>
        </section>

        {/* Weekly Productivity Chart Placeholder */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-md items-stretch">
          <article className="lg:col-span-4 h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg shadow-sm flex flex-col justify-between gap-gutter-md">
            <header className="flex items-center justify-between gap-gutter-sm">
              <div className="flex items-center gap-gutter-sm">
                <span className="material-symbols-outlined text-title-lg text-light-primary" aria-hidden="true">
                  bar_chart
                </span>
                <h2 className="font-headline text-title-lg text-light-on-surface">Weekly Productivity</h2>
              </div>
              <button
                type="button"
                className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-md bg-light-background border border-light-outline-variant text-label-sm text-light-on-surface"
              >
                <span>This Week</span>
                <span className="material-symbols-outlined text-body-sm" aria-hidden="true">
                  keyboard_arrow_down
                </span>
              </button>
            </header>
            <div className="flex items-center justify-center h-48 text-light-on-surface-variant">
              <p>Chart visualization coming soon</p>
            </div>
          </article>

          <article className="lg:col-span-8 h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg shadow-sm">
            <header className="flex items-center justify-between gap-gutter-sm mb-gutter-md">
              <div className="flex items-center gap-gutter-sm">
                <span className="material-symbols-outlined text-title-lg text-light-primary" aria-hidden="true">
                  schedule
                </span>
                <h2 className="font-headline text-title-lg text-light-on-surface">Upcoming Deadlines</h2>
              </div>
            </header>
            <div className="flex items-center justify-center h-48 text-light-on-surface-variant">
              <p>Task list coming soon</p>
            </div>
          </article>
        </section>
      </div>
    </WorkspaceLayout>
  );
}
