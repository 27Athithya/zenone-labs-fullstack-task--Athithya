'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useTasks } from '@/hooks/useTasks';
import { useLocalToday } from '@/components/tasks/TaskStyles';

export default function HeaderTools() {
  const [open, setOpen] = useState(false);
  const today = useLocalToday();
  const tasks = useTasks(state => state.tasks);
  const due = tasks.filter(task => task.status !== 'Completed' && task.dueDate && task.dueDate <= today);
  return (     <div className="relative" onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false); }} onKeyDown={e => { if (e.key === 'Escape') setOpen(false); }}>
      <button aria-label={'Notifications: ' + due.length + ' tasks due'} aria-expanded={open} onClick={() => setOpen(!open)} className="relative grid size-11 place-items-center rounded-full bg-light-background">
        <span aria-hidden="true" className="material-symbols-outlined">notifications</span>
        {!!due.length && <span className="absolute right-2 top-2 size-2 rounded-full bg-light-error" />}
      </button>
      {open && <section className="absolute left-0 z-30 mt-2 w-56 max-h-72 overflow-auto rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-4 shadow-lg sm:left-auto sm:right-0">
        <h2 className="font-semibold">Due or overdue</h2>
        {due.length ? due.map(task => <Link key={task.id} onClick={() => setOpen(false)} className="block break-words border-b border-light-outline-variant py-2" href={'/tasks?q=' + encodeURIComponent(task.title)}>{task.title}</Link>) : <p>No tasks due.</p>}
      </section>}
    </div>
   );
}