'use client';

import { useState } from 'react';
import { priorities, useTasks } from '@/hooks/useTasks';
import { panelClass, fieldClass, primaryButton, useLocalToday, localDateKey } from '@/components/tasks/TaskStyles';

const day = 86400000;
const percent = (count: number, total: number) => total ? Math.round(count * 100 / total) + '%' : '—';

export default function AnalyticsPage() {
  const tasks = useTasks(state => state.tasks);
  const [period, setPeriod] = useState('30');
  const today = useLocalToday();
  if (!today) return <p role="status">Loading analytics…</p>;
  const start = new Date(today + 'T00:00:00');
  if (period === 'year') start.setMonth(0, 1);
  else start.setDate(start.getDate() - Number(period) + 1);
  const from = localDateKey(start);
  const days = Math.round((Date.parse(today) - Date.parse(from)) / day) + 1;
  const inRange = (value?: string) => {
    if (!value) return false;
    const date = localDateKey(new Date(value));
    return date >= from && date <= today;
  };
  const created = tasks.filter(task => inRange(task.createdAt));
  const completed = tasks.filter(task => inRange(task.completedAt));
  const dated = completed.filter(task => task.dueDate);
  const cycles = completed.flatMap(task => {
    const elapsed = Date.parse(task.completedAt!) - Date.parse(task.createdAt || '');
    return elapsed >= 0 ? [elapsed / day] : [];
  });
  const metrics = [
    ['Completion of tasks created', percent(created.filter(t => t.status === 'Completed').length, created.length)],
    ['Average time to completion', cycles.length ? (cycles.reduce((a,b) => a+b,0) / cycles.length).toFixed(1) + ' days' : '—'],
    ['Completed by due date', percent(dated.filter(t => localDateKey(new Date(t.completedAt!)) <= t.dueDate).length, dated.length)],
    ['Completions per week', (completed.length * 7 / days).toFixed(1)],
  ];
  const months: [string, number][] = [];
  for (const cursor = new Date(start.getFullYear(), start.getMonth(), 1); localDateKey(cursor) <= today; cursor.setMonth(cursor.getMonth()+1)) {
    const key = localDateKey(cursor).slice(0,7);
    months.push([key, completed.filter(t => localDateKey(new Date(t.completedAt!)).startsWith(key)).length]);
  }
  const workload = priorities.map(priority => [priority, created.filter(t => t.priority === priority).length] as const);
  function download() {
    const rows = [['Period start','Period end','Metric','Value'],
      ...[...metrics, ...months.map(([month,n]) => ['Completed ' + month,n]), ...workload.map(([p,n]) => [p + ' priority tasks created',n])]
        .map(([label,value]) => [from,today,label,value])];
    const url = URL.createObjectURL(new Blob([rows.map(row => row.join(',')).join('\r\n')], {type:'text/csv;charset=utf-8'}));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'taskflow-analytics-' + from + '-' + today + '.csv';
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  function bar(label: string, count: number, max: number) {
    return <div key={label}><div className="mb-1 flex justify-between"><span>{label}</span><strong>{count}</strong></div>
      <div className="h-2 overflow-hidden rounded-full bg-status-todo-bg"><div className="h-full rounded-full bg-light-primary" style={{width: (count * 100 / Math.max(1,max)) + '%'}} /></div></div>;
  }
  return <div className="space-y-5">
    <header className="flex flex-wrap items-center justify-between gap-4">
      <div><h1 className="font-headline text-headline-lg">Analytics</h1><p className="text-light-on-surface-variant">{from} – {today}</p></div>
      <div className="flex flex-wrap gap-2"><select aria-label="Date range" className={fieldClass} value={period} onChange={e => setPeriod(e.target.value)}>
        <option value="30">Last 30 days</option><option value="90">Last 90 days</option><option value="year">This year</option>
      </select><button className={primaryButton} onClick={download}>Export report</button></div>
    </header>
    {!created.length && !completed.length && <p role="status">No tasks were created or completed in this period.</p>}
    <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{metrics.map(([label,value]) =>
      <article key={label} className={panelClass}><h2>{label}</h2><strong className="font-headline text-display-lg">{value}</strong></article>)}</section>
    <section className="grid gap-4 lg:grid-cols-2">
      <article className={panelClass + ' space-y-4'}><h2 className="font-headline text-title-lg">Monthly completions</h2>
        {months.map(([month,count]) => bar(month,count,Math.max(...months.map(([,n]) => n))))}</article>
      <article className={panelClass + ' space-y-4'}><h2 className="font-headline text-title-lg">Tasks created by priority</h2>
        {workload.map(([label,count]) => bar(label,count,created.length))}</article>
    </section>
  </div>;
}