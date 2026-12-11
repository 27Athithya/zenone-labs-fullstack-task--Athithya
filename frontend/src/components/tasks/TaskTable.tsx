'use client';

import { useState } from 'react';
import { useTasks, type Task } from '@/hooks/useTasks';
import TaskDialog from './CreateTaskDialog';
import { formatDate, useLocalToday } from './TaskStyles';

const statusColors = {
  'To Do': 'bg-status-todo-bg text-on-status-todo-bg',
  'In Progress': 'bg-status-progress-bg text-on-status-progress-bg',
  'In Review': 'bg-light-surface-container-high text-light-primary',
  Completed: 'bg-status-completed-bg text-on-status-completed-bg',
};

const priorityColors = {
  Low: statusColors.Completed,
  Medium: statusColors['In Progress'],
  High: 'bg-status-overdue-bg text-on-status-overdue-bg',
};

const actions = [
  { mode: 'view', icon: 'visibility', label: 'View task' },
  { mode: 'edit', icon: 'edit', label: 'Edit task' },
  { mode: 'delete', icon: 'delete', label: 'Delete task' },
] as const;

export default function TaskTable({ tasks, emptyMessage = 'No tasks yet.' }: { tasks: Task[]; emptyMessage?: string }) {
  const [selection, setSelection] = useState<{ id: string; mode: typeof actions[number]['mode'] } | null>(null);
  const save = useTasks((state) => state.save);
  const selected = tasks.find((task) => task.id === selection?.id);
  const today = useLocalToday();

  return (
    <>
      {tasks.length === 0 ? (
        <p className="rounded-md bg-light-background p-4 text-body-md text-light-on-surface-variant">{emptyMessage}</p>
      ) : (
        <div className="w-full overflow-x-auto" role="region" aria-label="Task table" tabIndex={0}>
          <table className="w-full min-w-[38rem] text-left text-body-sm">
            <thead className="bg-light-background text-label-md text-light-on-surface-variant">
              <tr>
                <th scope="col" className="p-2">Done</th>
                <th scope="col" className="p-2">Task</th>
                <th scope="col" className="p-2">Status</th>
                <th scope="col" className="p-2">Priority</th>
                <th scope="col" className="p-2">Due Date</th>
                <th scope="col" className="p-2 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-light-outline-variant">
              {tasks.map((task) => {
                const done = task.status === 'Completed';
                const overdue = !done && task.dueDate && task.dueDate < today;
                return (
                  <tr key={task.id} className="hover:bg-light-background">
                    <td className="p-2">
                      <input type="checkbox" checked={done} aria-label={`${done ? 'Reopen' : 'Complete'} ${task.title}`}
                        onChange={() => save({ ...task, status: done ? 'To Do' : 'Completed' }, task.id)}
                        className="size-4 accent-light-primary" />
                    </td>
                    <td className="max-w-xs break-words p-2">
                      <button type="button" onClick={() => setSelection({ id: task.id, mode: 'view' })} className="text-left font-semibold hover:text-light-primary hover:underline">{task.title}</button>
                      {task.description && <p className="line-clamp-2 text-light-on-surface-variant">{task.description}</p>}
                    </td>
                    <td className="p-2"><span className={`whitespace-nowrap rounded-full px-2 py-1 text-label-sm ${statusColors[task.status]}`}>{task.status}</span></td>
                    <td className="p-2"><span className={`rounded-full px-2 py-1 text-label-sm ${priorityColors[task.priority]}`}>{task.priority}</span></td>
                    <td className={`whitespace-nowrap p-2 ${overdue ? 'text-light-error' : 'text-light-on-surface-variant'}`}>{formatDate(task.dueDate)}</td>
                    <td className="p-2">
                      <div className="flex justify-end gap-1">
                        {actions.map(({ mode, icon, label }) => (
                          <button key={mode} type="button" aria-label={`${label}: ${task.title}`} title={label}
                            onClick={() => setSelection({ id: task.id, mode })}
                            className={`rounded p-1 hover:bg-light-surface-container-low ${mode === 'delete' ? 'text-light-error' : 'text-light-on-surface-variant'}`}>
                            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">{icon}</span>
                          </button>
                        ))}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
      {selected && selection && (
        <TaskDialog key={selection.mode} mode={selection.mode} task={selected}
          onEdit={() => setSelection({ id: selected.id, mode: 'edit' })}
          onClose={() => setSelection(null)} />
      )}
    </>
  );
}
