'use client';

import { useState } from 'react';
import { useTasks } from '@/hooks/useTasks';
import TaskDialog from '@/components/tasks/CreateTaskDialog';
import { fieldClass, localDateKey, primaryButton, useLocalToday } from '@/components/tasks/TaskStyles';

export default function CalendarPage() {
  const today = useLocalToday();
  const tasks = useTasks(state => state.tasks);
  const [offset, setOffset] = useState(0);
  const [scheduled, setScheduled] = useState('');
  if (!today) return <p role="status">Loading calendar…</p>;
  const now = new Date(today + 'T12:00:00');
  const first = new Date(now.getFullYear(), now.getMonth() + offset, 1);
  const start = first.getDay();
  const days = new Date(first.getFullYear(), first.getMonth()+1, 0).getDate();
  const title = first.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  return <div className="space-y-4">
    <header className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <h1 className="font-headline text-headline-lg">Calendar</h1>
      <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:items-center">
        <button className={fieldClass} aria-label="Previous month" onClick={() => setOffset(offset-1)}>‹</button>
        <h2 aria-live="polite" className="col-span-2 text-center font-headline text-title-lg sm:order-first sm:col-span-1">{title}</h2>
        <button className={fieldClass} aria-label="Next month" onClick={() => setOffset(offset+1)}>›</button>
        <button className={fieldClass} onClick={() => setOffset(0)}>Today</button>
        <button className={`${primaryButton} col-span-2 w-full sm:col-span-1 sm:w-auto`} disabled={offset < 0} onClick={() => setScheduled(offset === 0 ? today : localDateKey(first))}>Schedule task</button>
      </div>
    </header>
    <section aria-label={title} className="overflow-x-auto rounded-lg border border-light-outline-variant bg-white">
      <div className="grid min-w-[36rem] grid-cols-7">
        {['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map(day => <strong className="bg-light-background p-2 text-center" key={day}>{day}</strong>)}
        {Array.from({length: Math.ceil((start+days)/7)*7}, (_,i) => {
          const day = i-start+1;
          if (day < 1 || day > days) return <div key={i} className="bg-light-background" />;
          const date = localDateKey(new Date(first.getFullYear(),first.getMonth(),day));
          return <div key={i} className="min-h-24 min-w-0 space-y-1 border border-light-outline-variant p-1">
            <button disabled={date < today} aria-current={date === today ? 'date' : undefined} aria-label={'Schedule task on '+date} className="size-9 rounded-full disabled:text-light-outline hover:enabled:bg-light-surface-container aria-[current=date]:bg-light-primary aria-[current=date]:text-white" onClick={() => setScheduled(date)}>{day}</button>
            {tasks.filter(t => t.dueDate === date).map(t => <div key={t.id} className="break-words rounded bg-status-progress-bg px-1 text-label-sm">{t.title}</div>)}
          </div>;
        })}
      </div>
    </section>
    {scheduled && <TaskDialog mode="create" initialDate={scheduled} onClose={() => setScheduled('')} onEdit={() => {}} />}
  </div>;
}
