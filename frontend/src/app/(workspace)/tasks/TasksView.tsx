'use client';

import { useState } from 'react';
import { priorities, statuses, useTasks } from '@/hooks/useTasks';
import TaskTable from '@/components/tasks/TaskTable';
import { CreateTaskButton } from '@/components/tasks/TaskWorkspace';
import { fieldClass, panelClass, useLocalToday } from '@/components/tasks/TaskStyles';

export default function TasksView({ initialStatus, initialQuery, initialPriority }: {
  initialStatus: string;
  initialQuery: string;
  initialPriority: string;
}) {
  const tasks = useTasks((state) => state.tasks);
  const [query, setQuery] = useState(initialQuery);
  const [status, setStatus] = useState(initialStatus);
  const [priority, setPriority] = useState(initialPriority);
  const [due, setDue] = useState('all');
  const normalizedQuery = query.trim().toLowerCase();
  const today = useLocalToday();
  const visible = tasks.filter((task) =>
    (status === 'all' || task.status === status)
    && (priority === 'all' || task.priority === priority)
    && (due === 'all' || (due === 'today' ? task.dueDate === today : task.dueDate && task.dueDate < today && task.status !== 'Completed'))
    && `${task.title} ${task.description}`.toLowerCase().includes(normalizedQuery),
  );

  return (
    <div className="flex flex-col gap-gutter-lg">
      <header className="flex flex-wrap items-center justify-between gap-gutter-md">
        <div>
          <h1 className="font-headline text-headline-lg">My Tasks</h1>
          <p className="text-body-sm text-light-on-surface-variant">Filter, prioritize, and track your workspace tasks.</p>
        </div>
        <CreateTaskButton />
      </header>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Task status">
        {['all', ...statuses].map((value) => (
          <button key={value} type="button" aria-pressed={status === value} onClick={() => setStatus(value)}
            className="rounded-full border border-light-outline-variant bg-white px-4 py-1.5 text-label-md aria-pressed:border-light-primary aria-pressed:bg-light-primary aria-pressed:text-white">
            {value === 'all' ? 'All Tasks' : value} ({value === 'all' ? tasks.length : tasks.filter((task) => task.status === value).length})
          </button>
        ))}
      </div>
      <section className={`${panelClass} space-y-4`}>
        <div className="flex flex-wrap gap-2">
          <input type="search" aria-label="Filter tasks by title or description" placeholder="Search tasks by title or description..." value={query}
            onChange={(event) => setQuery(event.target.value)} className={`${fieldClass} w-full sm:max-w-xs`} />
          <select aria-label="Filter by priority" value={priority} onChange={(event) => setPriority(event.target.value)} className={fieldClass}>
            <option value="all">All priorities</option>
            {priorities.map((value) => <option key={value}>{value}</option>)}
          </select>
          <select aria-label="Filter by due date" value={due} onChange={(event) => setDue(event.target.value)} className={fieldClass}>
            <option value="all">All due dates</option><option value="today">Due today</option><option value="overdue">Overdue</option>
          </select>
        </div>
        <TaskTable tasks={visible} emptyMessage={tasks.length ? 'No tasks match your filters.' : 'Create a task to get started.'} />
      </section>
    </div>
  );
}
