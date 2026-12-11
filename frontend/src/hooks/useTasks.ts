'use client';

import { createContext, useContext } from 'react';


import type { TaskStatus } from '@/constants/status';

export { statuses } from '@/constants/status';
export const priorities = ['Low', 'Medium', 'High'] as const;
export type TaskInput = {
  title: string;
  description: string;
  status: TaskStatus;
  priority: typeof priorities[number];
  dueDate: string;
};
export type Task = TaskInput & { id: string; createdAt?: string; updatedAt?: string; completedAt?: string };

type TaskStore = {
  tasks: Task[];
  save(input: TaskInput, id?: string): Promise<boolean>;
  remove(id: string): Promise<boolean>;
};
export const TaskContext = createContext<TaskStore | null>(null);
export function useTasks<T>(select: (store: TaskStore) => T) {
  const store = useContext(TaskContext);
  if (!store) throw new Error('Missing task provider');
  return select(store);
}