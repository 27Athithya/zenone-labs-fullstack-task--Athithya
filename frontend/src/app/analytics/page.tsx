import WorkspaceLayout from '@/components/layout/WorkspaceLayout';

export default function AnalyticsPage() {
  return (
    <WorkspaceLayout>
      <div className="flex flex-col gap-gutter-lg">
        {/* Page Header */}
        <section className="flex flex-wrap items-center justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <h1 className="font-headline text-headline-lg text-light-on-surface">Analytics</h1>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              Track your productivity and performance metrics
            </p>
          </div>
          <button
            type="button"
            className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-md bg-light-background border border-light-outline-variant text-label-md text-light-on-surface"
          >
            <span>Last 30 Days</span>
            <span className="material-symbols-outlined text-body-sm" aria-hidden="true">
              keyboard_arrow_down
            </span>
          </button>
        </section>

        {/* Stats Grid */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md">
          <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg shadow-sm">
            <div className="flex items-center gap-gutter-sm mb-gutter-sm">
              <span className="material-symbols-outlined text-title-lg text-light-primary" aria-hidden="true">
                trending_up
              </span>
              <h2 className="font-headline text-title-md text-light-on-surface">Completion Rate</h2>
            </div>
            <p className="font-headline text-display-lg text-light-on-surface tabular-nums">87%</p>
            <p className="font-body text-body-sm text-status-completed-bg mt-gutter-xs">+5% from last month</p>
          </article>

          <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg shadow-sm">
            <div className="flex items-center gap-gutter-sm mb-gutter-sm">
              <span className="material-symbols-outlined text-title-lg text-light-secondary" aria-hidden="true">
                schedule
              </span>
              <h2 className="font-headline text-title-md text-light-on-surface">Avg. Completion Time</h2>
            </div>
            <p className="font-headline text-display-lg text-light-on-surface tabular-nums">2.4d</p>
            <p className="font-body text-body-sm text-status-completed-bg mt-gutter-xs">-0.3d from last month</p>
          </article>

          <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg shadow-sm">
            <div className="flex items-center gap-gutter-sm mb-gutter-sm">
              <span className="material-symbols-outlined text-title-lg text-light-tertiary" aria-hidden="true">
                assignment
              </span>
              <h2 className="font-headline text-title-md text-light-on-surface">Tasks Completed</h2>
            </div>
            <p className="font-headline text-display-lg text-light-on-surface tabular-nums">142</p>
            <p className="font-body text-body-sm text-status-completed-bg mt-gutter-xs">+18 from last month</p>
          </article>
        </section>

        {/* Charts Grid */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-md">
          <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg shadow-sm">
            <header className="flex items-center justify-between gap-gutter-sm mb-gutter-md">
              <div className="flex items-center gap-gutter-sm">
                <span className="material-symbols-outlined text-title-lg text-light-primary" aria-hidden="true">
                  bar_chart
                </span>
                <h2 className="font-headline text-title-lg text-light-on-surface">Task Distribution</h2>
              </div>
            </header>
            <div className="flex items-center justify-center h-64 text-light-on-surface-variant">
              <p>Chart visualization coming soon</p>
            </div>
          </article>

          <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg shadow-sm">
            <header className="flex items-center justify-between gap-gutter-sm mb-gutter-md">
              <div className="flex items-center gap-gutter-sm">
                <span className="material-symbols-outlined text-title-lg text-light-primary" aria-hidden="true">
                  show_chart
                </span>
                <h2 className="font-headline text-title-lg text-light-on-surface">Productivity Trend</h2>
              </div>
            </header>
            <div className="flex items-center justify-center h-64 text-light-on-surface-variant">
              <p>Chart visualization coming soon</p>
            </div>
          </article>
        </section>

        {/* Recent Activity */}
        <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg shadow-sm">
          <header className="flex items-center gap-gutter-sm mb-gutter-md">
            <span className="material-symbols-outlined text-title-lg text-light-primary" aria-hidden="true">
              history
            </span>
            <h2 className="font-headline text-title-lg text-light-on-surface">Recent Activity</h2>
          </header>
          <div className="flex flex-col gap-gutter-sm">
            {[
              { action: 'Completed task', task: 'Update landing page design', time: '2 hours ago' },
              { action: 'Created task', task: 'Review pull requests', time: '5 hours ago' },
              { action: 'Completed task', task: 'Write documentation', time: '1 day ago' },
              { action: 'Updated task', task: 'Fix authentication bug', time: '2 days ago' },
            ].map((activity, index) => (
              <div key={index} className="flex items-center justify-between p-gutter-md hover:bg-light-surface-container-low rounded-md transition-colors">
                <div className="flex flex-col gap-gutter-xs">
                  <p className="font-body text-body-md text-light-on-surface">
                    <span className="font-semibold">{activity.action}:</span> {activity.task}
                  </p>
                  <p className="font-body text-body-sm text-light-on-surface-variant">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </WorkspaceLayout>
  );
}
