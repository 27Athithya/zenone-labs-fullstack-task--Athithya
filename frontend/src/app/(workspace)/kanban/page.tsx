'use client';

import { useState } from 'react';
import { statuses, type TaskStatus } from '@/constants/status';
import { priorities, useTasks, type Task } from '@/hooks/useTasks';
import { CreateTaskButton } from '@/components/tasks/TaskWorkspace';
import { fieldClass, formatDate } from '@/components/tasks/TaskStyles';

const columnColors: Record<TaskStatus, string> = {
  'To Do': 'bg-light-outline',
  'In Progress': 'bg-light-secondary',
  'In Review': 'bg-light-primary',
  Completed: 'bg-light-tertiary',
};

const priorityColors = {
  Low: 'bg-status-completed-bg text-on-status-completed-bg',
  Medium: 'bg-status-progress-bg text-on-status-progress-bg',
  High: 'bg-status-overdue-bg text-on-status-overdue-bg',
};

export default function KanbanPage() {
  const tasks = useTasks((state) => state.tasks);
  const save = useTasks((state) => state.save);
  const [priority, setPriority] = useState('all');
  const [draggedId, setDraggedId] = useState<string | null>(null);
  const [dropTarget, setDropTarget] = useState<TaskStatus | null>(null);
  const [announcement, setAnnouncement] = useState('');
  const visibleTasks = priority === 'all' ? tasks : tasks.filter((task) => task.priority === priority);

  function clearDrag() {
    setDraggedId(null);
    setDropTarget(null);
  }

  function moveTask(task: Task, status: TaskStatus) {
    if (task.status === status) return;
    save({ ...task, status }, task.id);
    setAnnouncement(`${task.title} moved to ${status}.`);
  }

  return (
    <div className="flex flex-col gap-gutter-lg">
      <header className="flex flex-col items-stretch gap-4 sm:flex-row sm:items-center sm:justify-between sm:gap-gutter-md">
        <div>
          <h1 className="font-headline text-headline-lg">Kanban Board</h1>
          <p className="text-body-sm text-light-on-surface-variant">Drag a task to another column or change its status on the card.</p>
        </div>
        <div className="flex flex-col items-stretch gap-2 sm:flex-row sm:items-center">
          <select aria-label="Filter by priority" value={priority} onChange={(event) => setPriority(event.target.value)} className={fieldClass}>
            <option value="all">All priorities</option>
            {priorities.map((value) => <option key={value}>{value}</option>)}
          </select>
          <CreateTaskButton />
        </div>
      </header>
      <p className="sr-only" role="status">{announcement}</p>
      <div className="grid items-stretch gap-gutter-md sm:grid-cols-2 min-[1360px]:grid-cols-4">
        {statuses.map((status) => {
          const columnTasks = visibleTasks.filter((task) => task.status === status);
          return (
            <section
              key={status}
              aria-label={status}
              onDragOver={(event) => {
                if (!draggedId) return;
                event.preventDefault();
                event.dataTransfer.dropEffect = 'move';
                setDropTarget(status);
              }}
              onDragLeave={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                  setDropTarget((current) => current === status ? null : current);
                }
              }}
              onDrop={(event) => {
                if (!draggedId) return;
                event.preventDefault();
                const task = tasks.find(({ id }) => id === draggedId);
                if (task) moveTask(task, status);
                clearDrag();
              }}
              className={`min-h-48 min-w-0 rounded-lg border p-gutter-md transition-colors ${
                dropTarget === status
                  ? 'border-light-primary bg-light-surface-container-high ring-1 ring-light-primary'
                  : 'border-light-outline-variant bg-light-surface-container-low'
              }`}
            >
              <header className="mb-4 flex items-center gap-2">
                <span aria-hidden="true" className={`size-2.5 shrink-0 rounded-full ${columnColors[status]}`} />
                <h2 className="font-headline text-title-md">{status}</h2>
                <span className="rounded-full bg-white px-2 py-0.5 text-label-sm tabular-nums">{columnTasks.length}</span>
              </header>
              <div className="space-y-3">
                {columnTasks.length === 0 && (
                  <p className="rounded-md border border-dashed border-light-outline-variant p-3 text-body-sm text-light-on-surface-variant">
                    {draggedId ? 'Drop task here' : 'No tasks'}
                  </p>
                )}
                {columnTasks.map((task) => (
                  <article
                    key={task.id}
                    draggable
                    onDragStart={(event) => {
                      event.dataTransfer.setData('text/plain', task.id);
                      event.dataTransfer.effectAllowed = 'move';
                      setDraggedId(task.id);
                    }}
                    onDragEnd={clearDrag}
                    className={`cursor-grab space-y-2 rounded-md border border-light-outline-variant bg-white p-3 shadow-sm active:cursor-grabbing ${draggedId === task.id ? 'opacity-50' : ''}`}
                  >
                    <span className={`inline-flex rounded-full px-2 py-1 text-label-sm ${priorityColors[task.priority]}`}>{task.priority}</span>
                    <h3 className="break-words text-title-md">{task.title}</h3>
                    {task.description && <p className="line-clamp-3 break-words text-body-sm text-light-on-surface-variant">{task.description}</p>}
                    <p className="flex items-center gap-1 text-label-sm text-light-on-surface-variant">
                      <span className="material-symbols-outlined" aria-hidden="true">calendar_today</span>
                      {formatDate(task.dueDate)}
                    </p>
                    <select
                      aria-label={`Status for ${task.title}`}
                      value={task.status}
                      onChange={(event) => moveTask(task, event.target.value as TaskStatus)}
                      className={`${fieldClass} w-full cursor-pointer`}
                    >
                      {statuses.map((value) => <option key={value}>{value}</option>)}
                    </select>
                  </article>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}

