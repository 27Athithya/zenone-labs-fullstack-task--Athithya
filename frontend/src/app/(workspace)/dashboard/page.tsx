import Link from 'next/link';

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-gutter-lg mx-auto">
    {/* Greeting & Primary CTA Row */}
    <section className="flex flex-wrap items-center justify-between gap-gutter-md">
      <div className="flex items-center gap-gutter-md">
        <img src="https://lh3.googleusercontent.com/aida/ALJJyrC388vdxD4kKyN1jt_nEDj2Q4txYA2EVtCG0Q8AJv7cMaS4cTcoH1vkKe2-rhG7KqvNQcgxlYeBm3esx1I_4oTFttCUdpC_NipqHiV7TtDxTuoayS_CHLV6TMLGHH6H5-lX0Vs3m-A_ZeM75x8sJUtbGlmWf4jGS1X52uMLlD6vAPg2sKPoC0SPlvyrWecpuyRfeQ0Ku4ICFLk8UsNJBBEzwmm51brA9a0-ModAKYM3PX3HnyUIqg" alt="Warm desert sunrise" className="w-12 h-12 rounded-md object-cover border border-light-outline-variant shadow-sm shrink-0" />
        <div className="flex flex-col gap-gutter-xs">
          <div className="flex items-center gap-gutter-sm">
            <h1 className="font-headline text-headline-lg text-light-on-surface text-balance">Good Morning, John!</h1>
            <span className="material-symbols-outlined text-headline-md text-light-secondary" style={{ fontVariationSettings: "'FILL' 1" }} aria-hidden="true">waving_hand</span>
          </div>
          <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
            Here&#39;s your task overview for today, Jan 26, 2026.
          </p>
        </div>
      </div>

      <button type="button" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-md bg-light-primary text-light-on-primary font-body text-label-lg shadow-sm transition-colors duration-state-change ease-state-change hover:opacity-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary">
        <span className="material-symbols-outlined text-title-lg" aria-hidden="true">add</span>
        <span>Create Task</span>
      </button>
    </section>

    {/* 4 KPI Stat Cards */}
    <section aria-label="Task metrics" className="grid grid-cols-1 sm:grid-cols-2 min-[1440px]:grid-cols-4 gap-gutter-md items-stretch">
      {/* KPI 1: Total Tasks */}
      <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg shadow-sm flex items-center justify-between gap-gutter-sm relative overflow-hidden">
        <div className="flex items-center gap-gutter-md relative z-10">
          <span className="w-11 h-11 rounded-full bg-light-surface-container-low text-light-primary flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-headline-md" aria-hidden="true">layers</span>
          </span>
          <div className="flex flex-col">
            <span className="font-body text-label-md text-light-on-surface-variant">Total Tasks</span>
            <span className="font-headline text-display-lg text-light-on-surface tabular-nums">48</span>
          </div>
        </div>
        <span role="status" className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-status-completed-bg text-on-status-completed-bg font-body text-label-sm tabular-nums self-end relative z-10">
          <span className="material-symbols-outlined text-label-md" aria-hidden="true">arrow_upward</span>
          <span>+12%</span>
        </span>
      </article>

      {/* KPI 2: In Progress */}
      <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg shadow-sm flex items-center justify-between gap-gutter-sm relative overflow-hidden">
        <div className="flex items-center gap-gutter-md relative z-10">
          <span className="w-11 h-11 rounded-full bg-status-progress-bg text-on-status-progress-bg flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-headline-md" aria-hidden="true">autorenew</span>
          </span>
          <div className="flex flex-col">
            <span className="font-body text-label-md text-light-on-surface-variant">In Progress</span>
            <span className="font-headline text-display-lg text-light-on-surface tabular-nums">14</span>
          </div>
        </div>
        <span role="status" className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-status-completed-bg text-on-status-completed-bg font-body text-label-sm tabular-nums self-end relative z-10">
          <span className="material-symbols-outlined text-label-md" aria-hidden="true">arrow_upward</span>
          <span>+27%</span>
        </span>
      </article>

      {/* KPI 3: Completed */}
      <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg shadow-sm flex items-center justify-between gap-gutter-sm relative overflow-hidden">
        <div className="flex items-center gap-gutter-md relative z-10">
          <span className="w-11 h-11 rounded-full bg-status-completed-bg text-on-status-completed-bg flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-headline-md" aria-hidden="true">check</span>
          </span>
          <div className="flex flex-col">
            <span className="font-body text-label-md text-light-on-surface-variant">Completed</span>
            <span className="font-headline text-display-lg text-light-on-surface tabular-nums">18</span>
          </div>
        </div>
        <span role="status" className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-status-completed-bg text-on-status-completed-bg font-body text-label-sm tabular-nums self-end relative z-10">
          <span className="material-symbols-outlined text-label-md" aria-hidden="true">arrow_upward</span>
          <span>+20%</span>
        </span>
      </article>

      {/* KPI 4: Overdue */}
      <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg shadow-sm flex items-center justify-between gap-gutter-sm relative overflow-hidden">
        <div className="flex items-center gap-gutter-md relative z-10">
          <span className="w-11 h-11 rounded-full bg-status-overdue-bg text-on-status-overdue-bg flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-headline-md" aria-hidden="true">schedule</span>
          </span>
          <div className="flex flex-col">
            <span className="font-body text-label-md text-light-on-surface-variant">Overdue</span>
            <span className="font-headline text-display-lg text-light-on-surface tabular-nums">4</span>
          </div>
        </div>
        <span role="status" className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-status-overdue-bg text-on-status-overdue-bg font-body text-label-sm tabular-nums self-end relative z-10">
          <span className="material-symbols-outlined text-label-md" aria-hidden="true">arrow_downward</span>
          <span>-25%</span>
        </span>
      </article>
    </section>

    {/* Middle Row: Weekly Productivity, Task Status Distribution, Upcoming Deadlines */}
    <section className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-md items-stretch">

      {/* Weekly Productivity Bar Chart */}
      <article className="lg:col-span-6 min-[1440px]:col-span-4 min-w-0 h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg shadow-sm flex flex-col justify-between gap-gutter-md">
        <header className="flex items-center justify-between gap-gutter-sm">
          <div className="flex items-center gap-gutter-sm">
            <span className="material-symbols-outlined text-title-lg text-light-primary" aria-hidden="true">bar_chart</span>
            <h2 className="font-headline text-title-lg text-light-on-surface">Weekly Productivity</h2>
          </div>
          <button type="button" className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-md bg-light-background border border-light-outline-variant text-label-sm text-light-on-surface">
            <span>This Week</span>
            <span className="material-symbols-outlined text-body-sm" aria-hidden="true">keyboard_arrow_down</span>
          </button>
        </header>

        {/* Bar Chart Grid */}
        <div className="flex gap-gutter-sm items-end pt-gutter-sm">
          {/* Y-axis Labels */}
          <div className="flex flex-col justify-between h-36 text-right pr-gutter-xs text-light-on-surface-variant font-body text-label-sm tabular-nums pb-5">
            <span>20</span>
            <span>15</span>
            <span>10</span>
            <span>5</span>
            <span>0</span>
          </div>
          {/* Bars */}
          <div className="flex-1 min-w-0 grid grid-cols-7 gap-gutter-xs sm:gap-gutter-sm items-end h-36 border-b border-light-outline-variant pb-1">
            <div className="flex flex-col items-center justify-end h-full gap-gutter-xs">
              <div className="w-full h-7 rounded-t-sm bg-light-surface-dim"></div>
              <span className="text-label-sm text-light-on-surface-variant">Mon</span>
            </div>
            <div className="flex flex-col items-center justify-end h-full gap-gutter-xs">
              <div className="w-full h-11 rounded-t-sm bg-light-inverse-primary"></div>
              <span className="text-label-sm text-light-on-surface-variant">Tue</span>
            </div>
            <div className="flex flex-col items-center justify-end h-full gap-gutter-xs">
              <div className="w-full h-9 rounded-t-sm bg-light-inverse-primary"></div>
              <span className="text-label-sm text-light-on-surface-variant">Wed</span>
            </div>
            <div className="flex flex-col items-center justify-end h-full gap-gutter-xs">
              <div className="w-full h-16 rounded-t-sm bg-light-secondary-container"></div>
              <span className="text-label-sm text-light-on-surface-variant">Thu</span>
            </div>
            <div className="flex flex-col items-center justify-end h-full gap-gutter-xs">
              <div className="w-full h-20 rounded-t-sm bg-sidebar-active"></div>
              <span className="text-label-sm text-light-on-surface-variant">Fri</span>
            </div>
            <div className="flex flex-col items-center justify-end h-full gap-gutter-xs">
              <div className="w-full h-20 rounded-t-sm bg-sidebar-active"></div>
              <span className="text-label-sm text-light-on-surface-variant">Sat</span>
            </div>
            <div className="flex flex-col items-center justify-end h-full gap-gutter-xs">
              <div className="w-full h-28 rounded-t-sm bg-light-primary"></div>
              <span className="text-label-sm text-light-on-surface-variant">Sun</span>
            </div>
          </div>
        </div>
      </article>

      {/* Task Status Distribution Donut */}
      <article className="lg:col-span-6 min-[1440px]:col-span-4 min-w-0 h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg shadow-sm flex flex-col justify-between gap-gutter-md">
        <header className="flex items-center gap-gutter-sm">
          <span className="material-symbols-outlined text-title-lg text-light-primary" aria-hidden="true">donut_large</span>
          <h2 className="font-headline text-title-lg text-light-on-surface">Task Status Distribution</h2>
        </header>

        <div className="flex flex-wrap items-center justify-center gap-gutter-md">
          {/* Donut SVG */}
          <div className="relative w-32 h-32 shrink-0 flex items-center justify-center">
            <svg viewBox="0 0 120 120" className="w-full h-full -rotate-90" aria-hidden="true">
              {/* Completed 38% (circumference = 2 * pi * 44 ≈ 276.46) */}
              <circle cx="60" cy="60" r="44" fill="none" stroke="#6F8E3B" strokeWidth="18" strokeDasharray="105 276.46" strokeDashoffset="0"></circle>
              {/* In Progress 29% */}
              <circle cx="60" cy="60" r="44" fill="none" stroke="#DF9B2F" strokeWidth="18" strokeDasharray="80 276.46" strokeDashoffset="-105"></circle>
              {/* To Do 25% */}
              <circle cx="60" cy="60" r="44" fill="none" stroke="#EADCD2" strokeWidth="18" strokeDasharray="69 276.46" strokeDashoffset="-185"></circle>
              {/* Overdue 8% */}
              <circle cx="60" cy="60" r="44" fill="none" stroke="#9E4718" strokeWidth="18" strokeDasharray="22.46 276.46" strokeDashoffset="-254"></circle>
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="font-headline text-headline-md text-light-on-surface tabular-nums">48</span>
              <span className="font-body text-label-sm text-light-on-surface-variant">Tasks</span>
            </div>
          </div>

          {/* Legend */}
          <ul className="flex-1 min-w-[8rem] flex flex-col gap-gutter-sm">
            <li className="flex items-center justify-between gap-gutter-sm">
              <span className="flex items-center gap-gutter-xs">
                <span className="w-2.5 h-2.5 rounded-full bg-light-tertiary-container"></span>
                <span className="text-body-sm text-light-on-surface">Completed</span>
              </span>
              <span className="text-label-md text-light-on-surface tabular-nums">38%</span>
            </li>
            <li className="flex items-center justify-between gap-gutter-sm">
              <span className="flex items-center gap-gutter-xs">
                <span className="w-2.5 h-2.5 rounded-full bg-light-secondary-container"></span>
                <span className="text-body-sm text-light-on-surface">In Progress</span>
              </span>
              <span className="text-label-md text-light-on-surface tabular-nums">29%</span>
            </li>
            <li className="flex items-center justify-between gap-gutter-sm">
              <span className="flex items-center gap-gutter-xs">
                <span className="w-2.5 h-2.5 rounded-full bg-light-outline-variant"></span>
                <span className="text-body-sm text-light-on-surface">To Do</span>
              </span>
              <span className="text-label-md text-light-on-surface tabular-nums">25%</span>
            </li>
            <li className="flex items-center justify-between gap-gutter-sm">
              <span className="flex items-center gap-gutter-xs">
                <span className="w-2.5 h-2.5 rounded-full bg-light-primary"></span>
                <span className="text-body-sm text-light-on-surface">Overdue</span>
              </span>
              <span className="text-label-md text-light-on-surface tabular-nums">8%</span>
            </li>
          </ul>
        </div>
      </article>

      {/* Upcoming Deadlines */}
      <article className="lg:col-span-12 min-[1440px]:col-span-4 min-w-0 h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg shadow-sm flex flex-col justify-between gap-gutter-md">
        <header className="flex items-center justify-between gap-gutter-sm">
          <div className="flex items-center gap-gutter-sm">
            <span className="material-symbols-outlined text-title-lg text-light-primary" aria-hidden="true">calendar_month</span>
            <h2 className="font-headline text-title-lg text-light-on-surface">Upcoming Deadlines</h2>
          </div>
          <Link href="/tasks" className="inline-flex items-center gap-gutter-xs text-label-md text-light-primary hover:underline">
            <span>View All</span>
            <span className="material-symbols-outlined text-body-sm" aria-hidden="true">arrow_forward</span>
          </Link>
        </header>

        <ul className="divide-y divide-light-outline-variant">
          <li className="py-gutter-sm flex flex-wrap items-center justify-between gap-gutter-sm">
            <div className="flex items-center gap-gutter-sm min-w-0">
              <span className="w-1 h-4 rounded-full bg-light-primary shrink-0"></span>
              <span className="font-body text-body-sm font-medium text-light-on-surface truncate">Design landing page</span>
            </div>
            <div className="flex items-center gap-gutter-sm shrink-0">
              <span className="inline-flex items-center gap-gutter-xs text-label-sm text-light-on-surface-variant tabular-nums">
                <span className="material-symbols-outlined text-label-md" aria-hidden="true">calendar_today</span>
                <span>Jan 28, 2026</span>
              </span>
              <span className="px-gutter-sm py-gutter-xs rounded-full bg-status-overdue-bg text-on-status-overdue-bg text-label-sm">
                <span>High</span>
              </span>
            </div>
          </li>

          <li className="py-gutter-sm flex flex-wrap items-center justify-between gap-gutter-sm">
            <div className="flex items-center gap-gutter-sm min-w-0">
              <span className="w-1 h-4 rounded-full bg-light-secondary-container shrink-0"></span>
              <span className="font-body text-body-sm font-medium text-light-on-surface truncate">API integration</span>
            </div>
            <div className="flex items-center gap-gutter-sm shrink-0">
              <span className="inline-flex items-center gap-gutter-xs text-label-sm text-light-on-surface-variant tabular-nums">
                <span className="material-symbols-outlined text-label-md" aria-hidden="true">calendar_today</span>
                <span>Jan 29, 2026</span>
              </span>
              <span className="px-gutter-sm py-gutter-xs rounded-full bg-status-progress-bg text-on-status-progress-bg text-label-sm">
                <span>Medium</span>
              </span>
            </div>
          </li>

          <li className="py-gutter-sm flex flex-wrap items-center justify-between gap-gutter-sm">
            <div className="flex items-center gap-gutter-sm min-w-0">
              <span className="w-1 h-4 rounded-full bg-light-secondary-container shrink-0"></span>
              <span className="font-body text-body-sm font-medium text-light-on-surface truncate">Write documentation</span>
            </div>
            <div className="flex items-center gap-gutter-sm shrink-0">
              <span className="inline-flex items-center gap-gutter-xs text-label-sm text-light-on-surface-variant tabular-nums">
                <span className="material-symbols-outlined text-label-md" aria-hidden="true">calendar_today</span>
                <span>Jan 30, 2026</span>
              </span>
              <span className="px-gutter-sm py-gutter-xs rounded-full bg-status-progress-bg text-on-status-progress-bg text-label-sm">
                <span>Medium</span>
              </span>
            </div>
          </li>

          <li className="py-gutter-sm flex flex-wrap items-center justify-between gap-gutter-sm">
            <div className="flex items-center gap-gutter-sm min-w-0">
              <span className="w-1 h-4 rounded-full bg-light-primary shrink-0"></span>
              <span className="font-body text-body-sm font-medium text-light-on-surface truncate">Deploy to production</span>
            </div>
            <div className="flex items-center gap-gutter-sm shrink-0">
              <span className="inline-flex items-center gap-gutter-xs text-label-sm text-light-on-surface-variant tabular-nums">
                <span className="material-symbols-outlined text-label-md" aria-hidden="true">calendar_today</span>
                <span>Feb 02, 2026</span>
              </span>
              <span className="px-gutter-sm py-gutter-xs rounded-full bg-status-overdue-bg text-on-status-overdue-bg text-label-sm">
                <span>High</span>
              </span>
            </div>
          </li>
        </ul>
      </article>

    </section>

    {/* Overall Progress & Recent Tasks Row */}
    <section className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-md items-stretch">

      {/* Overall Progress */}
      <article className="lg:col-span-5 h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg shadow-sm flex flex-col justify-between gap-gutter-md">
        <header className="flex items-center gap-gutter-sm">
          <span className="material-symbols-outlined text-title-lg text-light-primary" aria-hidden="true">trending_up</span>
          <h2 className="font-headline text-title-lg text-light-on-surface">Overall Progress</h2>
        </header>

        <div className="flex items-center gap-gutter-lg">
          {/* Circular 38% Gauge */}
          <div className="relative w-20 h-20 shrink-0 flex items-center justify-center">
            <svg viewBox="0 0 80 80" className="w-full h-full -rotate-90" aria-hidden="true">
              <circle cx="40" cy="40" r="32" fill="none" stroke="#F3ECE4" strokeWidth="8"></circle>
              <circle cx="40" cy="40" r="32" fill="none" stroke="#9E4718" strokeWidth="8" strokeLinecap="round" strokeDasharray="76.4 201"></circle>
            </svg>
            <span className="absolute font-headline text-title-lg text-light-on-surface tabular-nums">38%</span>
          </div>

          {/* Horizontal Progress Bar */}
          <div className="flex-1 flex flex-col gap-gutter-sm">
            <p className="font-body text-body-md font-medium text-light-on-surface tabular-nums">
              18 of 48 tasks completed
            </p>
            <div className="w-full h-3 rounded-full bg-status-todo-bg overflow-hidden" role="progressbar" aria-valuenow={38} aria-valuemin={0} aria-valuemax={100}>
              <div className="h-full w-2/5 rounded-full bg-light-primary"></div>
            </div>
          </div>
        </div>
      </article>

      {/* Recent Tasks */}
      <article className="lg:col-span-7 h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg shadow-sm flex flex-col justify-between gap-gutter-md relative overflow-hidden">
        <img src="https://lh3.googleusercontent.com/aida/ALJJyrDdFp9_X1zamGiaSEWoG9E7jr7gMbjZza8HdHjsIzCGGNaZqRoWlG05rkYuPU_kGVcMSzVZPRMNt_TCGCzadlaPI8U8ONWs9nt4tiSPCzyfN92KbEfe7fGMHa043fgOezfCM4XvP8botsKNMYhqF3owcqDe40Oj955NhbuqutaTXlVlJF63GnpjyP2uLuFJ-zyOHpQVk_BC00AkoxBDySIJKBRaoiY4oguaki3bZiPNO2nOBI57b6wjHm1HIg4" alt="" aria-hidden="true" className="absolute right-0 bottom-0 w-72 h-32 object-cover opacity-35 pointer-events-none select-none" />

        <header className="flex items-center justify-between gap-gutter-sm relative z-10">
          <div className="flex items-center gap-gutter-sm">
            <span className="material-symbols-outlined text-title-lg text-light-secondary" style={{ fontVariationSettings: "'FILL' 1" }} aria-hidden="true">bolt</span>
            <h2 className="font-headline text-title-lg text-light-on-surface">Recent Tasks</h2>
          </div>
          <Link href="/tasks" className="inline-flex items-center gap-gutter-xs text-label-md text-light-primary hover:underline">
            <span>View All</span>
            <span className="material-symbols-outlined text-body-sm" aria-hidden="true">arrow_forward</span>
          </Link>
        </header>

        <ul className="flex flex-col gap-gutter-sm relative z-10">
          <li className="flex items-center gap-gutter-md">
            <span className="w-8 h-8 rounded-full bg-status-completed-bg text-on-status-completed-bg flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">check</span>
            </span>
            <div className="flex flex-col">
              <span className="font-body text-body-md text-light-on-surface">Marked &#34;Authentication flow&#34; as completed</span>
              <span className="font-body text-label-sm text-light-on-surface-variant">5 minutes ago</span>
            </div>
          </li>
          <li className="flex items-center gap-gutter-md">
            <span className="w-8 h-8 rounded-full bg-status-progress-bg text-on-status-progress-bg flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">edit</span>
            </span>
            <div className="flex flex-col">
              <span className="font-body text-body-md text-light-on-surface">Updated &#34;API integration&#34;</span>
              <span className="font-body text-label-sm text-light-on-surface-variant">20 minutes ago</span>
            </div>
          </li>
        </ul>
      </article>

    </section>

    {/* My Tasks Table Section */}
    <section id="my-tasks" className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
      {/* Table Header & Filters */}
      <div className="flex flex-wrap items-center justify-between gap-gutter-md">
        <div className="flex items-center gap-gutter-sm">
          <span className="w-9 h-9 rounded-md bg-light-surface-container-low text-light-primary flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">assignment</span>
          </span>
          <div className="flex flex-col">
            <h2 className="font-headline text-title-lg text-light-on-surface">My Tasks</h2>
            <p className="font-body text-body-sm text-light-on-surface-variant">Manage and track all your tasks in one place.</p>
          </div>
        </div>

        {/* Filter Toolbar */}
        <form action="/tasks" className="flex max-w-full flex-wrap items-center gap-gutter-sm">
          <div className="relative max-w-full">
            <span className="material-symbols-outlined text-body-md text-light-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true">search</span>
            <input name="q" type="search" aria-label="Search tasks" placeholder="Search tasks..." className="w-full pl-9 pr-3 py-gutter-xs rounded-md bg-light-background border border-light-outline-variant text-body-sm text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-1 focus:ring-light-primary" />
          </div>

          <select name="status" aria-label="Filter by status" className="py-gutter-xs pl-3 pr-8 rounded-md bg-light-background border border-light-outline-variant text-label-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary">
            <option value="all">Status: All</option>
            <option value="In Progress">Status: In Progress</option>
            <option value="To Do">Status: To Do</option>
            <option value="Completed">Status: Completed</option>
          </select>

          <select name="priority" aria-label="Filter by priority" className="py-gutter-xs pl-3 pr-8 rounded-md bg-light-background border border-light-outline-variant text-label-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary">
            <option value="all">Priority: All</option>
            <option value="High">Priority: High</option>
            <option value="Medium">Priority: Medium</option>
            <option value="Low">Priority: Low</option>
          </select>

          <button type="submit" className="rounded-md bg-light-primary px-gutter-md py-gutter-xs text-label-md text-light-on-primary">
            Apply Filters
          </button>
        </form>
      </div>

      {/* Selectable Data Table */}
      <div className="w-full overflow-x-auto" role="region" aria-label="Dashboard task table" tabIndex={0}>
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-y border-light-outline-variant bg-light-background">
              <th scope="col" className="py-gutter-sm px-gutter-sm w-10">
                <input type="checkbox" aria-label="Select all tasks" className="rounded-sm border-light-outline text-light-primary focus:ring-light-primary" />
              </th>
              <th scope="col" className="py-gutter-sm px-gutter-sm text-light-on-surface-variant font-body text-label-md">
                <span>#</span>
              </th>
              <th scope="col" className="py-gutter-sm px-gutter-sm text-light-on-surface-variant font-body text-label-md">
                <span>Task Title</span>
              </th>
              <th scope="col" className="py-gutter-sm px-gutter-sm text-light-on-surface-variant font-body text-label-md">
                <span>Description</span>
              </th>
              <th scope="col" className="py-gutter-sm px-gutter-sm text-light-on-surface-variant font-body text-label-md">
                <span>Status</span>
              </th>
              <th scope="col" className="py-gutter-sm px-gutter-sm text-light-on-surface-variant font-body text-label-md">
                <span>Priority</span>
              </th>
              <th scope="col" className="py-gutter-sm px-gutter-sm text-light-on-surface-variant font-body text-label-md">
                <span>Due Date</span>
              </th>
              <th scope="col" className="py-gutter-sm px-gutter-sm text-right text-light-on-surface-variant font-body text-label-md">
                <span>Actions</span>
              </th>
            </tr>
          </thead>
          <tbody id="task-table-body" className="divide-y divide-light-outline-variant">
            <tr data-status="In Progress" data-priority="High" className="hover:bg-light-background transition-colors duration-state-change ease-state-change">
              <td className="py-gutter-sm px-gutter-sm"><input type="checkbox" aria-label="Select Design landing page" className="rounded-sm border-light-outline text-light-primary focus:ring-light-primary" /></td>
              <td className="py-gutter-sm px-gutter-sm text-body-sm text-light-on-surface-variant tabular-nums"><span>1</span></td>
              <td className="py-gutter-sm px-gutter-sm text-body-sm font-semibold text-light-on-surface"><span>Design landing page</span></td>
              <td className="py-gutter-sm px-gutter-sm text-body-sm text-light-on-surface-variant"><span>Create a modern and responsive landing page for TaskFlow.</span></td>
              <td className="py-gutter-sm px-gutter-sm">
                <span className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-status-progress-bg text-on-status-progress-bg text-label-sm">
                  <span className="material-symbols-outlined text-label-md" aria-hidden="true">autorenew</span>
                  <span>In Progress</span>
                </span>
              </td>
              <td className="py-gutter-sm px-gutter-sm">
                <span className="inline-flex items-center px-gutter-sm py-gutter-xs rounded-full bg-status-overdue-bg text-on-status-overdue-bg text-label-sm">
                  <span>High</span>
                </span>
              </td>
              <td className="py-gutter-sm px-gutter-sm text-body-sm text-light-on-surface tabular-nums">
                <span className="inline-flex items-center gap-gutter-xs">
                  <span className="material-symbols-outlined text-body-sm text-light-on-surface-variant" aria-hidden="true">calendar_today</span>
                  <span>Jan 28, 2026</span>
                </span>
              </td>
              <td className="py-gutter-sm px-gutter-sm text-right">
                <div className="inline-flex items-center gap-gutter-xs">
                  <button type="button" aria-label="View task" className="p-1 text-light-on-surface-variant hover:text-light-on-surface"><span className="material-symbols-outlined text-title-lg" aria-hidden="true">visibility</span></button>
                  <button type="button" aria-label="Edit task" className="p-1 text-light-on-surface-variant hover:text-light-primary"><span className="material-symbols-outlined text-title-lg" aria-hidden="true">edit</span></button>
                  <button type="button" aria-label="Delete task" className="p-1 text-light-error hover:opacity-80"><span className="material-symbols-outlined text-title-lg" aria-hidden="true">delete</span></button>
                </div>
              </td>
            </tr>

            <tr data-status="To Do" data-priority="Medium" className="hover:bg-light-background transition-colors duration-state-change ease-state-change">
              <td className="py-gutter-sm px-gutter-sm"><input type="checkbox" aria-label="Select API integration" className="rounded-sm border-light-outline text-light-primary focus:ring-light-primary" /></td>
              <td className="py-gutter-sm px-gutter-sm text-body-sm text-light-on-surface-variant tabular-nums"><span>2</span></td>
              <td className="py-gutter-sm px-gutter-sm text-body-sm font-semibold text-light-on-surface"><span>API integration</span></td>
              <td className="py-gutter-sm px-gutter-sm text-body-sm text-light-on-surface-variant"><span>Integrate task APIs with backend and handle error states.</span></td>
              <td className="py-gutter-sm px-gutter-sm">
                <span className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-status-todo-bg text-on-status-todo-bg text-label-sm">
                  <span className="material-symbols-outlined text-label-md" aria-hidden="true">radio_button_unchecked</span>
                  <span>To Do</span>
                </span>
              </td>
              <td className="py-gutter-sm px-gutter-sm">
                <span className="inline-flex items-center px-gutter-sm py-gutter-xs rounded-full bg-status-progress-bg text-on-status-progress-bg text-label-sm">
                  <span>Medium</span>
                </span>
              </td>
              <td className="py-gutter-sm px-gutter-sm text-body-sm text-light-on-surface tabular-nums">
                <span className="inline-flex items-center gap-gutter-xs">
                  <span className="material-symbols-outlined text-body-sm text-light-on-surface-variant" aria-hidden="true">calendar_today</span>
                  <span>Jan 29, 2026</span>
                </span>
              </td>
              <td className="py-gutter-sm px-gutter-sm text-right">
                <div className="inline-flex items-center gap-gutter-xs">
                  <button type="button" aria-label="View task" className="p-1 text-light-on-surface-variant hover:text-light-on-surface"><span className="material-symbols-outlined text-title-lg" aria-hidden="true">visibility</span></button>
                  <button type="button" aria-label="Edit task" className="p-1 text-light-on-surface-variant hover:text-light-primary"><span className="material-symbols-outlined text-title-lg" aria-hidden="true">edit</span></button>
                  <button type="button" aria-label="Delete task" className="p-1 text-light-error hover:opacity-80"><span className="material-symbols-outlined text-title-lg" aria-hidden="true">delete</span></button>
                </div>
              </td>
            </tr>

            <tr data-status="In Progress" data-priority="Medium" className="hover:bg-light-background transition-colors duration-state-change ease-state-change">
              <td className="py-gutter-sm px-gutter-sm"><input type="checkbox" aria-label="Select Write documentation" className="rounded-sm border-light-outline text-light-primary focus:ring-light-primary" /></td>
              <td className="py-gutter-sm px-gutter-sm text-body-sm text-light-on-surface-variant tabular-nums"><span>3</span></td>
              <td className="py-gutter-sm px-gutter-sm text-body-sm font-semibold text-light-on-surface"><span>Write documentation</span></td>
              <td className="py-gutter-sm px-gutter-sm text-body-sm text-light-on-surface-variant"><span>Prepare project documentation and setup guide.</span></td>
              <td className="py-gutter-sm px-gutter-sm">
                <span className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-status-progress-bg text-on-status-progress-bg text-label-sm">
                  <span className="material-symbols-outlined text-label-md" aria-hidden="true">autorenew</span>
                  <span>In Progress</span>
                </span>
              </td>
              <td className="py-gutter-sm px-gutter-sm">
                <span className="inline-flex items-center px-gutter-sm py-gutter-xs rounded-full bg-status-progress-bg text-on-status-progress-bg text-label-sm">
                  <span>Medium</span>
                </span>
              </td>
              <td className="py-gutter-sm px-gutter-sm text-body-sm text-light-on-surface tabular-nums">
                <span className="inline-flex items-center gap-gutter-xs">
                  <span className="material-symbols-outlined text-body-sm text-light-on-surface-variant" aria-hidden="true">calendar_today</span>
                  <span>Jan 30, 2026</span>
                </span>
              </td>
              <td className="py-gutter-sm px-gutter-sm text-right">
                <div className="inline-flex items-center gap-gutter-xs">
                  <button type="button" aria-label="View task" className="p-1 text-light-on-surface-variant hover:text-light-on-surface"><span className="material-symbols-outlined text-title-lg" aria-hidden="true">visibility</span></button>
                  <button type="button" aria-label="Edit task" className="p-1 text-light-on-surface-variant hover:text-light-primary"><span className="material-symbols-outlined text-title-lg" aria-hidden="true">edit</span></button>
                  <button type="button" aria-label="Delete task" className="p-1 text-light-error hover:opacity-80"><span className="material-symbols-outlined text-title-lg" aria-hidden="true">delete</span></button>
                </div>
              </td>
            </tr>

            <tr data-status="To Do" data-priority="High" className="hover:bg-light-background transition-colors duration-state-change ease-state-change">
              <td className="py-gutter-sm px-gutter-sm"><input type="checkbox" aria-label="Select Deploy to production" className="rounded-sm border-light-outline text-light-primary focus:ring-light-primary" /></td>
              <td className="py-gutter-sm px-gutter-sm text-body-sm text-light-on-surface-variant tabular-nums"><span>4</span></td>
              <td className="py-gutter-sm px-gutter-sm text-body-sm font-semibold text-light-on-surface"><span>Deploy to production</span></td>
              <td className="py-gutter-sm px-gutter-sm text-body-sm text-light-on-surface-variant"><span>Deploy the application to Render and verify functionality.</span></td>
              <td className="py-gutter-sm px-gutter-sm">
                <span className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-status-todo-bg text-on-status-todo-bg text-label-sm">
                  <span className="material-symbols-outlined text-label-md" aria-hidden="true">radio_button_unchecked</span>
                  <span>To Do</span>
                </span>
              </td>
              <td className="py-gutter-sm px-gutter-sm">
                <span className="inline-flex items-center px-gutter-sm py-gutter-xs rounded-full bg-status-overdue-bg text-on-status-overdue-bg text-label-sm">
                  <span>High</span>
                </span>
              </td>
              <td className="py-gutter-sm px-gutter-sm text-body-sm text-light-on-surface tabular-nums">
                <span className="inline-flex items-center gap-gutter-xs">
                  <span className="material-symbols-outlined text-body-sm text-light-on-surface-variant" aria-hidden="true">calendar_today</span>
                  <span>Feb 02, 2026</span>
                </span>
              </td>
              <td className="py-gutter-sm px-gutter-sm text-right">
                <div className="inline-flex items-center gap-gutter-xs">
                  <button type="button" aria-label="View task" className="p-1 text-light-on-surface-variant hover:text-light-on-surface"><span className="material-symbols-outlined text-title-lg" aria-hidden="true">visibility</span></button>
                  <button type="button" aria-label="Edit task" className="p-1 text-light-on-surface-variant hover:text-light-primary"><span className="material-symbols-outlined text-title-lg" aria-hidden="true">edit</span></button>
                  <button type="button" aria-label="Delete task" className="p-1 text-light-error hover:opacity-80"><span className="material-symbols-outlined text-title-lg" aria-hidden="true">delete</span></button>
                </div>
              </td>
            </tr>

            <tr data-status="Completed" data-priority="Low" className="hover:bg-light-background transition-colors duration-state-change ease-state-change">
              <td className="py-gutter-sm px-gutter-sm"><input type="checkbox" aria-label="Select Fix login validation" className="rounded-sm border-light-outline text-light-primary focus:ring-light-primary" /></td>
              <td className="py-gutter-sm px-gutter-sm text-body-sm text-light-on-surface-variant tabular-nums"><span>5</span></td>
              <td className="py-gutter-sm px-gutter-sm text-body-sm font-semibold text-light-on-surface"><span>Fix login validation</span></td>
              <td className="py-gutter-sm px-gutter-sm text-body-sm text-light-on-surface-variant"><span>Resolve form validation issues in the authentication flow.</span></td>
              <td className="py-gutter-sm px-gutter-sm">
                <span className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-status-completed-bg text-on-status-completed-bg text-label-sm">
                  <span className="material-symbols-outlined text-label-md" aria-hidden="true">check</span>
                  <span>Completed</span>
                </span>
              </td>
              <td className="py-gutter-sm px-gutter-sm">
                <span className="inline-flex items-center px-gutter-sm py-gutter-xs rounded-full bg-status-completed-bg text-on-status-completed-bg text-label-sm">
                  <span>Low</span>
                </span>
              </td>
              <td className="py-gutter-sm px-gutter-sm text-body-sm text-light-on-surface tabular-nums">
                <span className="inline-flex items-center gap-gutter-xs">
                  <span className="material-symbols-outlined text-body-sm text-light-on-surface-variant" aria-hidden="true">calendar_today</span>
                  <span>Jan 25, 2026</span>
                </span>
              </td>
              <td className="py-gutter-sm px-gutter-sm text-right">
                <div className="inline-flex items-center gap-gutter-xs">
                  <button type="button" aria-label="View task" className="p-1 text-light-on-surface-variant hover:text-light-on-surface"><span className="material-symbols-outlined text-title-lg" aria-hidden="true">visibility</span></button>
                  <button type="button" aria-label="Edit task" className="p-1 text-light-on-surface-variant hover:text-light-primary"><span className="material-symbols-outlined text-title-lg" aria-hidden="true">edit</span></button>
                  <button type="button" aria-label="Delete task" className="p-1 text-light-error hover:opacity-80"><span className="material-symbols-outlined text-title-lg" aria-hidden="true">delete</span></button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <footer className="flex justify-end pt-gutter-sm">
        <Link href="/tasks" className="inline-flex items-center gap-gutter-xs text-label-md text-light-primary hover:underline">
          View All Tasks
          <span className="material-symbols-outlined text-body-sm" aria-hidden="true">arrow_forward</span>
        </Link>
      </footer>
    </section>


    </div>
  );
}
