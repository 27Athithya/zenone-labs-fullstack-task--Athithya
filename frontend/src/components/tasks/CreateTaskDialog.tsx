'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import { priorities, statuses, useTasks, type Task, type TaskInput } from '@/hooks/useTasks';
import { useLocalToday, formatDate, primaryButton, fieldClass } from './TaskStyles';

type Props = { mode: 'create' | 'view' | 'edit' | 'delete'; initialDate?: string; task?: Task; onClose: () => void; onEdit: () => void };

export default function TaskDialog({ mode, task, initialDate, onClose, onEdit }: Props) {
  const today = useLocalToday();
  const dialog = useRef<HTMLDialogElement>(null);
  const save = useTasks((state) => state.save);
  const remove = useTasks((state) => state.remove);
  const [error, setError] = useState('');

  useEffect(() => {
    const element = dialog.current;
    element?.showModal();
    return () => element?.close();
  }, []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const title = String(fields.get('title')).trim();
    if (!title) {
      setError('Enter a task title.');
      return;
    }
    const saved = await save({
      title,
      description: String(fields.get('description')).trim(),
      priority: fields.get('priority') as TaskInput['priority'],
      status: fields.get('status') as TaskInput['status'],
      dueDate: String(fields.get('dueDate')) || (task?.dueDate && task.dueDate < today ? task.dueDate : ''),
    }, task?.id);
    if (saved) onClose();
  }

  const heading = { create: 'Create Task', view: 'Task Details', edit: 'Edit Task', delete: 'Delete Task' }[mode];

  return (
    <dialog
      ref={dialog}
      aria-labelledby="task-dialog-title"
      onCancel={(event) => { event.preventDefault(); onClose(); }}
      className="fixed inset-0 m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-lg overflow-y-auto rounded-lg border border-light-outline-variant bg-white p-gutter-lg text-light-on-surface shadow-xl backdrop:bg-sidebar/50 sm:p-gutter-xl"
    >
      <header className="mb-gutter-md flex items-center justify-between gap-gutter-md">
        <h2 id="task-dialog-title" className="font-headline text-headline-md">{heading}</h2>
        <button
          type="button"
          aria-label="Close dialog"
          onClick={onClose}
          className="grid size-11 shrink-0 place-items-center rounded-md text-light-on-surface-variant hover:bg-light-background hover:text-light-on-surface focus-visible:outline-light-primary"
        >
          <span className="material-symbols-outlined text-headline-md" aria-hidden="true">close</span>
        </button>
      </header>

      {mode === 'delete' && task && (
        <div className="space-y-4">
          <p className="break-words">Delete &ldquo;{task.title}&rdquo;?</p>
          <div className="flex flex-wrap justify-end gap-2">
            <button type="button" autoFocus onClick={onClose} className={fieldClass}>Cancel</button>
            <button type="button" className="rounded-md bg-light-error px-4 py-2 text-label-lg text-white" onClick={async () => { if (await remove(task.id)) onClose(); }}>Delete Task</button>
          </div>
        </div>
      )}

      {mode === 'view' && task && (
        <div className="space-y-4">
          <h3 className="break-words font-headline text-title-lg">{task.title}</h3>
          {task.description && <p className="whitespace-pre-wrap break-words text-body-md">{task.description}</p>}
          <dl className="grid grid-cols-2 gap-3 text-body-sm">
            <div><dt className="font-semibold">Status</dt><dd>{task.status}</dd></div>
            <div><dt className="font-semibold">Priority</dt><dd>{task.priority}</dd></div>
            <div><dt className="font-semibold">Due Date</dt><dd>{formatDate(task.dueDate)}</dd></div>
          </dl>
          <div className="flex justify-end"><button type="button" className={primaryButton} onClick={onEdit}>Edit Task</button></div>
        </div>
      )}

      {(mode === 'create' || mode === 'edit') && (
        <form onSubmit={submit} className="space-y-4">
          <label className="grid gap-1 text-label-lg">Title
            <input autoFocus required name="title" maxLength={120} defaultValue={task?.title} className={fieldClass} />
          </label>
          <label className="grid gap-1 text-label-lg">Description
            <textarea name="description" rows={3} maxLength={2000} defaultValue={task?.description} className={fieldClass} />
          </label>
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="grid gap-1 text-label-lg">Status
              <select name="status" defaultValue={task?.status ?? 'To Do'} className={fieldClass}>
                {statuses.map((status) => <option key={status}>{status}</option>)}
              </select>
            </label>
            <label className="grid gap-1 text-label-lg">Priority
              <select name="priority" defaultValue={task?.priority ?? 'Medium'} className={fieldClass}>
                {priorities.map((priority) => <option key={priority}>{priority}</option>)}
              </select>
            </label>
          </div>
          <label className="grid gap-1 text-label-lg">Due Date
            {task?.dueDate && task.dueDate < today && <small>Existing deadline: {formatDate(task.dueDate)}. Leave blank to keep it.</small>}
            <input type="date" name="dueDate" max="9999-12-31" min={today} defaultValue={task?.dueDate && task.dueDate < today ? "" : task?.dueDate || initialDate} className={fieldClass} />
          </label>
          {error && <p role="alert" className="text-body-sm text-light-error">{error}</p>}
          <div className="flex flex-wrap justify-end gap-2">
            <button type="button" onClick={onClose} className={fieldClass}>Cancel</button>
            <button type="submit" className={primaryButton}>{mode === 'create' ? 'Create Task' : 'Save Changes'}</button>
          </div>
        </form>
      )}
    </dialog>
  );
}
