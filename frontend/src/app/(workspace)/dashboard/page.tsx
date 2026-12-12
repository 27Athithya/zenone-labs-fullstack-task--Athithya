'use client';

import Link from 'next/link';
import { useState } from 'react';
import { priorities, statuses, useTasks } from '@/hooks/useTasks';
import TaskTable from '@/components/tasks/TaskTable';
import { CreateTaskButton } from '@/components/tasks/TaskWorkspace';
import { fieldClass, formatDate, localDateKey, panelClass, useLocalToday } from '@/components/tasks/TaskStyles';

const titleClass = 'flex items-center gap-2 font-headline text-title-lg';

function SectionTitle({ icon, children }: { icon: string; children: React.ReactNode }) {
  return (
    <h2 className={titleClass}>
      <span aria-hidden="true" className="material-symbols-outlined text-title-lg text-light-primary">{icon}</span>
      {children}
    </h2>
  );
}
const linkClass = 'shrink-0 text-label-md text-light-primary hover:underline';
const dateLabel = new Intl.DateTimeFormat('en-US', { weekday: 'short' });

export default function DashboardPage() {
  const tasks = useTasks((state) => state.tasks);
  const [weekOffset, setWeekOffset] = useState(0);
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState('all');
  const [priority, setPriority] = useState('all');
  const normalizedQuery = query.trim().toLowerCase();
  const matchingTasks = tasks.filter((task) =>
    (status === 'all' || task.status === status)
    && (priority === 'all' || task.priority === priority)
    && `${task.title} ${task.description}`.toLowerCase().includes(normalizedQuery),
  );
  const todayKey = useLocalToday();
  const today = new Date(`${todayKey || '2000-01-03'}T00:00:00`);
  const completed = tasks.filter((task) => task.status === 'Completed').length;
  const inProgress = tasks.filter((task) => task.status === 'In Progress').length;
  const inReview = tasks.filter((task) => task.status === 'In Review').length;
  const overdue = tasks.filter((task) => task.status !== 'Completed' && task.dueDate && task.dueDate < todayKey).length;
  const progress = tasks.length ? Math.round(completed / tasks.length * 100) : 0;
  const weekStart = new Date(today.getFullYear(), today.getMonth(), today.getDate() - (today.getDay() + 6) % 7 - weekOffset * 7);
  const dailyCompletions = Array.from({ length: 7 }, (_, index) => {
    const date = new Date(weekStart.getFullYear(), weekStart.getMonth(), weekStart.getDate() + index);
    const count = tasks.filter((task) => task.completedAt && localDateKey(new Date(task.completedAt)) === localDateKey(date)).length;
    return { day: dateLabel.format(date), count };
  });
  const maxDaily = Math.max(1, ...dailyCompletions.map(({ count }) => count));
  const deadlines = tasks.filter((task) => todayKey && task.dueDate >= todayKey && task.status !== 'Completed')
    .sort((left, right) => left.dueDate.localeCompare(right.dueDate)).slice(0, 4);
  const recent = tasks.filter((task) => task.updatedAt)
    .sort((left, right) => (right.updatedAt ?? '').localeCompare(left.updatedAt ?? '')).slice(0, 3);
  const metrics = [
    { label: 'Total Tasks', count: tasks.length, icon: 'layers', color: 'bg-light-surface-container-low text-light-primary' },
    { label: 'In Progress', count: inProgress, icon: 'autorenew', color: 'bg-status-progress-bg text-on-status-progress-bg' },
    { label: 'Completed', count: completed, icon: 'check', color: 'bg-status-completed-bg text-on-status-completed-bg' },
    { label: 'Overdue', count: overdue, icon: 'schedule', color: 'bg-status-overdue-bg text-on-status-overdue-bg' },
  ];
  const distribution = [
    { label: 'Completed', count: completed, color: 'bg-light-tertiary-container' },
    { label: 'In Progress', count: inProgress, color: 'bg-light-secondary-container' },
    { label: 'In Review', count: inReview, color: 'bg-light-primary' },
    { label: 'To Do', count: tasks.length - completed - inProgress - inReview, color: 'bg-status-todo-bg' },
  ];
  const completedEnd = tasks.length ? completed / tasks.length * 100 : 0;
  const activeEnd = tasks.length ? (completed + inProgress) / tasks.length * 100 : 0;
  const reviewEnd = tasks.length ? (completed + inProgress + inReview) / tasks.length * 100 : 0;

  return (
    <div className="flex flex-col gap-gutter-lg">
      <header className="flex flex-col items-stretch gap-4 rounded-xl border border-light-outline-variant bg-gradient-to-r from-light-surface-container-low to-white p-4 sm:flex-row sm:items-center sm:justify-between sm:p-gutter-lg">
        <div className="flex items-center gap-3">
          <span aria-hidden="true" className="grid size-12 shrink-0 place-items-center rounded-md bg-light-surface-container-high text-light-primary">
            <span className="material-symbols-outlined text-headline-md">wb_twilight</span>
          </span>
          <div>
            <h1 className="font-headline text-headline-lg">Dashboard</h1>
            <p className="text-body-sm text-light-on-surface-variant">Your task overview{todayKey && ` for ${formatDate(todayKey)}`}.</p>
          </div>
        </div>
        <div className="sm:shrink-0"><CreateTaskButton /></div>
      </header>

      <section aria-label="Task metrics" className="grid grid-cols-2 gap-2.5 sm:gap-4 xl:grid-cols-4">
        {metrics.map(({ label, count, icon, color }) => (
          <article key={label} className={`${panelClass} flex items-center gap-3`}>
            <span className={`grid size-11 shrink-0 place-items-center rounded-full ${color}`} aria-hidden="true">
              <span className="material-symbols-outlined text-headline-md">{icon}</span>
            </span>
            <div>
              <h2 className="text-label-md text-light-on-surface-variant">{label}</h2>
            <p className="font-headline text-display-lg-mobile sm:text-display-lg tabular-nums">{count}</p>
            </div>
          </article>
        ))}
      </section>

      <section className="grid gap-4 lg:grid-cols-2 min-[1440px]:grid-cols-3">
        <article className={`${panelClass} flex flex-col gap-4`}>
          <header className="flex flex-wrap items-center justify-between gap-2">
            <SectionTitle icon="bar_chart">Weekly Productivity</SectionTitle>
            <select aria-label="Productivity week" value={weekOffset} onChange={(event) => setWeekOffset(Number(event.target.value))} className={fieldClass}>
              <option value={0}>This Week</option><option value={1}>Last Week</option>
            </select>
          </header>
          <div className="grid h-36 grid-cols-7 gap-1.5">
            {dailyCompletions.map(({ day, count }) => (
              <div key={day} className="flex min-h-0 flex-col items-center gap-1 text-label-sm" aria-label={`${day}: ${count} completed`}>
                <div className="flex w-full flex-1 items-end rounded-t-sm bg-light-background">
                  <div className="w-full rounded-t-sm bg-light-primary/80" style={{ height: `${count / maxDaily * 100}%` }} />
                </div>
                <span className="tabular-nums">{count}</span><span>{day}</span>
              </div>
            ))}
          </div>
        </article>

        <article className={`${panelClass} flex flex-col gap-4`}>
          <SectionTitle icon="donut_large">Task Status Distribution</SectionTitle>
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            <div className="grid size-28 shrink-0 place-items-center rounded-full" style={{ background: `conic-gradient(#4C691A ${completedEnd}%, #FEB648 ${completedEnd}% ${activeEnd}%, #9E4718 ${activeEnd}% ${reviewEnd}%, #F3ECE4 ${reviewEnd}%)` }}>
              <div className="grid size-20 place-content-center rounded-full bg-white text-center">
                <strong className="font-headline text-headline-md tabular-nums">{tasks.length}</strong>
                <span className="text-label-sm">Tasks</span>
              </div>
            </div>
            <ul className="min-w-28 flex-1 space-y-2 text-body-sm">
              {distribution.map(({ label, count, color }) => (
                <li key={label} className="flex items-center gap-2">
                  <span className={`size-2.5 shrink-0 rounded-full ${color}`} aria-hidden="true" />
                  <span className="flex-1">{label}</span>
                  <strong className="tabular-nums">{count}</strong>
                </li>
              ))}
            </ul>
          </div>
        </article>

        <article className={`${panelClass} lg:col-span-2 min-[1440px]:col-span-1`}>
          <header className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <SectionTitle icon="calendar_month">Upcoming Deadlines</SectionTitle>
            <Link href="/tasks" className={linkClass}>View All</Link>
          </header>
          {deadlines.length ? <ul className="divide-y divide-light-outline-variant">
            {deadlines.map((task) => (
              <li key={task.id} className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-1 py-2 text-body-sm">
                <Link href={`/tasks?q=${encodeURIComponent(task.title)}`} className="min-w-0 break-words font-semibold hover:underline">{task.title}</Link>
                <span className="shrink-0 text-light-on-surface-variant">{formatDate(task.dueDate)}</span>
              </li>
            ))}
          </ul> : <p className="text-body-sm text-light-on-surface-variant">No upcoming deadlines.</p>}
        </article>
      </section>

      <section className="grid gap-4 lg:grid-cols-2">
        <article className={panelClass}>
          <SectionTitle icon="monitoring">Overall Progress</SectionTitle>
          <div className="mt-3 flex items-center gap-4">
            <div className="grid size-20 shrink-0 place-items-center rounded-full" aria-hidden="true"
              style={{ background: `conic-gradient(#9E4718 ${progress}%, #EADCD2 0)` }}>
              <strong className="grid size-16 place-items-center rounded-full bg-white font-headline text-title-lg">{progress}%</strong>
            </div>
            <div className="min-w-0 flex-1 space-y-2">
              <p className="text-body-md">{completed} of {tasks.length} tasks completed</p>
              <div role="progressbar" aria-label="Task completion" aria-valuenow={progress} className="h-3 overflow-hidden rounded-full bg-status-todo-bg">
                <div className="h-full rounded-full bg-light-primary" style={{ width: `${progress}%` }} />
              </div>
            </div>
          </div>
        </article>
        <article className={panelClass}>
          <SectionTitle icon="bolt">Recent Tasks</SectionTitle>
          {recent.length ? <ul className="mt-2 divide-y divide-light-outline-variant">
            {recent.map((task) => (
              <li key={task.id} className="flex flex-wrap justify-between gap-2 py-2 text-body-sm">
                <Link href={`/tasks?q=${encodeURIComponent(task.title)}`} className="min-w-0 break-words font-semibold hover:underline">{task.title}</Link>
                <span className="text-light-on-surface-variant">{task.status}</span>
              </li>
            ))}
          </ul> : <p className="mt-2 text-body-sm text-light-on-surface-variant">Tasks you create or update will appear here.</p>}
        </article>
      </section>

      <section className={`${panelClass} space-y-4`}>
        <header className="flex flex-wrap items-center justify-between gap-3">
          <SectionTitle icon="assignment">My Tasks</SectionTitle>
          <div className="flex max-w-full flex-wrap gap-2" role="group" aria-label="Dashboard task filters">
            <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} aria-label="Search dashboard tasks" placeholder="Search tasks..." className={`${fieldClass} max-w-full`} />
            <select value={status} onChange={(event) => setStatus(event.target.value)} aria-label="Filter by status" className={fieldClass}>
              <option value="all">All statuses</option>{statuses.map((status) => <option key={status}>{status}</option>)}
            </select>
            <select value={priority} onChange={(event) => setPriority(event.target.value)} aria-label="Filter by priority" className={fieldClass}>
              <option value="all">All priorities</option>{priorities.map((priority) => <option key={priority}>{priority}</option>)}
            </select>
          </div>
        </header>
        <TaskTable tasks={matchingTasks.slice(0, 5)} emptyMessage={tasks.length ? "No tasks match your filters." : "Create a task to get started."} />
        <footer className="flex justify-end">
          <Link href={{ pathname: '/tasks', query: { q: query.trim(), status, priority } }} className={linkClass}>View All Tasks</Link>
        </footer>
      </section>
    </div>
  );
}
