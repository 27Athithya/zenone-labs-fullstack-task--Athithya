'use client';

import { useState } from 'react';
import { useTasks } from '@/hooks/useTasks';

export default function HeaderSearch() {
  const tasks = useTasks(state => state.tasks);
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const term = query.trim().toLowerCase();
  const matches = term ? tasks.filter(task => (task.title + ' ' + task.description).toLowerCase().includes(term)) : [];
  return (<form action="/tasks" method="get" role="search" onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false); }} onKeyDown={event => { if (event.key === "Escape") setOpen(false); }} className="relative w-full sm:flex-1 sm:max-w-md">
        <span
          className="material-symbols-outlined text-title-lg text-light-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
          aria-hidden="true"
        >
          search
        </span>
        <input
          type="search"
          name="q" value={query} onFocus={() => setOpen(true)} onChange={event => { setQuery(event.target.value); setOpen(true); }}
          aria-label="Search tasks"
          placeholder="Search tasks..."
          className="w-full pl-10 pr-10 py-gutter-sm rounded-md bg-light-background border border-light-outline-variant text-body-sm text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-1 focus:ring-light-primary"
        />
        <button type="submit" aria-label="Submit task search" className="absolute right-2 top-1/2 -translate-y-1/2 rounded-sm p-1 text-light-primary hover:bg-light-surface-container-low">
          <span className="material-symbols-outlined text-body-md" aria-hidden="true">arrow_forward</span>
        </button>
        {open && term && <div className="absolute inset-x-0 top-full z-40 mt-1 rounded-md border border-light-outline-variant bg-white p-2 shadow-lg">
    {matches.slice(0,5).map(task => <a key={task.id} className="block rounded px-3 py-2 hover:bg-light-background focus:bg-light-background" href={'/tasks?' + new URLSearchParams({q:task.title})}>{task.title}</a>)}
    {matches.length ? <button type="submit" className="px-3 py-2 text-light-primary">View all matches ({matches.length})</button> : <p role="status" className="px-3 py-2">No matching tasks.</p>}
  </div>}
</form>);
}
