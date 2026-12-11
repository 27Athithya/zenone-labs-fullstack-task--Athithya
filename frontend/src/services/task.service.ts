'use server';

import { cookies } from 'next/headers';
import { api, sessionCookie } from './session';
import type { TaskInput, Task } from '@/hooks/useTasks';

const labels = { TODO: 'To Do', IN_PROGRESS: 'In Progress', REVIEW: 'In Review', DONE: 'Completed' } as const;
const codes = { 'To Do': 'TODO', 'In Progress': 'IN_PROGRESS', 'In Review': 'REVIEW', Completed: 'DONE' };

async function request(path: string, method: string, body?: object) {
  const token = (await cookies()).get(sessionCookie)?.value;
  if (!token) throw new Error('Sign in to access your tasks.');
  const response = await fetch(api + '/tasks' + path, { method, cache: 'no-store',
    headers: { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined });
  if (!response.ok) throw new Error('Task request failed.');
  return response.json();
}

export async function loadTasks(): Promise<Task[]> {
  const rows = await request('', 'GET') as Array<{id:string; title:string; description:string|null; status:keyof typeof labels; priority:string; dueDate:string|null; createdAt:string; updatedAt:string; completedAt:string|null}>;
  return rows.map(row => ({ ...row, status: labels[row.status], priority: ({ LOW:'Low', MEDIUM:'Medium', HIGH:'High' } as const)[row.priority as 'LOW'|'MEDIUM'|'HIGH'],
    description: row.description || '', dueDate: row.dueDate?.slice(0,10) || '', completedAt: row.completedAt || undefined }));
}

export async function saveTask(input: TaskInput, id?: string) {
  await request(id ? '/' + encodeURIComponent(id) : '', id ? 'PUT' : 'POST', {
    title:input.title, description:input.description, priority: input.priority.toUpperCase(), status: codes[input.status], dueDate:input.dueDate || null,
  });
  return loadTasks();
}

export async function deleteTask(id: string) {
  await request('/' + encodeURIComponent(id), 'DELETE');
  return loadTasks();
}