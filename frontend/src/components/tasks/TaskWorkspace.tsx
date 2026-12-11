'use client';

import { useState } from 'react';
import { TaskContext, type Task } from '@/hooks/useTasks';
import TaskDialog from './CreateTaskDialog';
import { primaryButton } from './TaskStyles';

import { saveTask, deleteTask } from '@/services/task.service';

export function TaskStorage({initial, children}: {initial: Task[]; children: React.ReactNode}) {
  const [tasks, setTasks] = useState(initial);
  const [error, setError] = useState('');
  async function apply(operation: Promise<Task[]>) {
    try { setTasks(await operation); setError(''); return true; }
    catch { setError('Unable to save your change. Please try again.'); return false; }
  }
  return <TaskContext.Provider value={{ tasks, save: (input,id) => apply(saveTask(input,id)), remove: id => apply(deleteTask(id)) }}>
    {error && <p role="alert">{error}</p>}{children}
  </TaskContext.Provider>;
}
export function CreateTaskButton() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className={primaryButton}>
        <span aria-hidden="true" className="material-symbols-outlined text-title-lg">add</span>
        Create Task
      </button>
      {open && <TaskDialog mode="create" onClose={() => setOpen(false)} onEdit={() => {}} />}
    </>
  );
}
