'use client';

import { useEffect, useState } from 'react';
import { useTasks } from '@/hooks/useTasks';
import TaskDialog from './CreateTaskDialog';
import { primaryButton } from './TaskStyles';

export function TaskStorage() {
  useEffect(() => {
    void useTasks.persist?.rehydrate();
    function sync(event: StorageEvent) {
      if (event.key === 'taskflow-workspace-tasks') void useTasks.persist?.rehydrate();
    }
    window.addEventListener('storage', sync);
    return () => window.removeEventListener('storage', sync);
  }, []);
  return null;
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
