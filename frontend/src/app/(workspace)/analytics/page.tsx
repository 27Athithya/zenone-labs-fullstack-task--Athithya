export default function AnalyticsPage() {
  return (
    <div className="flex flex-col gap-gutter-lg mx-auto">
    <section className="flex flex-wrap items-center justify-between gap-gutter-md">
      <div className="flex flex-col gap-gutter-xs">
        <h1 className="font-headline text-headline-lg text-light-on-surface">Analytics</h1>
        <p className="font-body text-body-sm text-light-on-surface-variant">Team velocity, completion rates, and workload distribution.</p>
      </div>
      <div className="flex flex-wrap items-center gap-gutter-sm">
        <select aria-label="Date range" className="py-gutter-xs pl-3 pr-8 rounded-md bg-light-surface-container-lowest border border-light-outline-variant text-label-md text-light-on-surface">
          <option>Last 30 Days</option>
          <option>Last 90 Days</option>
          <option>This Year</option>
        </select>
        <button type="button" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-md bg-light-primary text-light-on-primary font-body text-label-lg shadow-sm hover:opacity-95">
          <span className="material-symbols-outlined text-title-lg" aria-hidden="true">download</span>
          <span>Export Report</span>
        </button>
      </div>
    </section>

    {/* 4 Analytics KPI Cards */}
    <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-gutter-md items-stretch">
      <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg shadow-sm flex flex-col gap-gutter-xs">
        <span className="text-label-md text-light-on-surface-variant">Completion Rate</span>
        <div className="flex items-baseline justify-between">
          <span className="font-headline text-display-lg text-light-on-surface tabular-nums">38%</span>
          <span className="px-gutter-sm py-gutter-xs rounded-full bg-status-completed-bg text-on-status-completed-bg text-label-sm tabular-nums">+6.4%</span>
        </div>
      </article>
      <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg shadow-sm flex flex-col gap-gutter-xs">
        <span className="text-label-md text-light-on-surface-variant">Avg. Cycle Time</span>
        <div className="flex items-baseline justify-between">
          <span className="font-headline text-display-lg text-light-on-surface tabular-nums">2.4d</span>
          <span className="px-gutter-sm py-gutter-xs rounded-full bg-status-completed-bg text-on-status-completed-bg text-label-sm tabular-nums">-0.5d</span>
        </div>
      </article>
      <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg shadow-sm flex flex-col gap-gutter-xs">
        <span className="text-label-md text-light-on-surface-variant">On-Time Delivery</span>
        <div className="flex items-baseline justify-between">
          <span className="font-headline text-display-lg text-light-on-surface tabular-nums">92%</span>
          <span className="px-gutter-sm py-gutter-xs rounded-full bg-status-completed-bg text-on-status-completed-bg text-label-sm tabular-nums">+4.1%</span>
        </div>
      </article>
      <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg shadow-sm flex flex-col gap-gutter-xs">
        <span className="text-label-md text-light-on-surface-variant">Weekly Velocity</span>
        <div className="flex items-baseline justify-between">
          <span className="font-headline text-display-lg text-light-on-surface tabular-nums">18</span>
          <span className="px-gutter-sm py-gutter-xs rounded-full bg-status-progress-bg text-on-status-progress-bg text-label-sm tabular-nums">tasks/wk</span>
        </div>
      </article>
    </section>

    {/* Charts Row */}
    <section className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-md items-stretch">
      <article className="lg:col-span-7 bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg shadow-sm flex flex-col justify-between gap-gutter-md">
        <header className="flex items-center justify-between">
          <h2 className="font-headline text-title-lg text-light-on-surface">Monthly Task Throughput</h2>
          <span className="text-label-sm text-light-on-surface-variant">Aug 2025 – Jan 2026</span>
        </header>
        <div className="grid grid-cols-6 gap-gutter-xs sm:gap-gutter-md items-end h-44 border-b border-light-outline-variant pb-2 pt-4">
          <div className="flex flex-col items-center justify-end h-full gap-gutter-xs"><div className="w-full h-16 rounded-t-sm bg-light-surface-dim"></div><span className="text-label-sm text-light-on-surface-variant">Aug</span></div>
          <div className="flex flex-col items-center justify-end h-full gap-gutter-xs"><div className="w-full h-24 rounded-t-sm bg-light-inverse-primary"></div><span className="text-label-sm text-light-on-surface-variant">Sep</span></div>
          <div className="flex flex-col items-center justify-end h-full gap-gutter-xs"><div className="w-full h-20 rounded-t-sm bg-light-secondary-container"></div><span className="text-label-sm text-light-on-surface-variant">Oct</span></div>
          <div className="flex flex-col items-center justify-end h-full gap-gutter-xs"><div className="w-full h-28 rounded-t-sm bg-sidebar-active"></div><span className="text-label-sm text-light-on-surface-variant">Nov</span></div>
          <div className="flex flex-col items-center justify-end h-full gap-gutter-xs"><div className="w-full h-32 rounded-t-sm bg-sidebar-active"></div><span className="text-label-sm text-light-on-surface-variant">Dec</span></div>
          <div className="flex flex-col items-center justify-end h-full gap-gutter-xs"><div className="w-full h-36 rounded-t-sm bg-light-primary"></div><span className="text-label-sm text-light-on-surface-variant">Jan</span></div>
        </div>
      </article>

      <article className="lg:col-span-5 bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg shadow-sm flex flex-col justify-between gap-gutter-md">
        <header><h2 className="font-headline text-title-lg text-light-on-surface">Workload by Priority</h2></header>
        <div className="flex flex-col gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <div className="flex justify-between text-body-sm"><span className="text-light-on-surface">High Priority</span><span className="text-label-md text-light-on-surface tabular-nums">12 tasks (25%)</span></div>
            <div className="w-full h-2.5 rounded-full bg-status-todo-bg overflow-hidden"><div className="h-full w-1/4 rounded-full bg-light-primary"></div></div>
          </div>
          <div className="flex flex-col gap-gutter-xs">
            <div className="flex justify-between text-body-sm"><span className="text-light-on-surface">Medium Priority</span><span className="text-label-md text-light-on-surface tabular-nums">24 tasks (50%)</span></div>
            <div className="w-full h-2.5 rounded-full bg-status-todo-bg overflow-hidden"><div className="h-full w-1/2 rounded-full bg-light-secondary-container"></div></div>
          </div>
          <div className="flex flex-col gap-gutter-xs">
            <div className="flex justify-between text-body-sm"><span className="text-light-on-surface">Low Priority</span><span className="text-label-md text-light-on-surface tabular-nums">12 tasks (25%)</span></div>
            <div className="w-full h-2.5 rounded-full bg-status-todo-bg overflow-hidden"><div className="h-full w-1/4 rounded-full bg-light-tertiary-container"></div></div>
          </div>
        </div>
      </article>
    </section>


    </div>
  );
}
