'use client';

import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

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
export type Task = TaskInput & { id: string; updatedAt?: string; completedAt?: string };

const initialTasks: Task[] = [
  { id: 'design', title: 'Design landing page', description: 'Create a modern and responsive landing page for TaskFlow.', status: 'In Progress', priority: 'High', dueDate: '2026-01-28' },
  { id: 'api', title: 'API integration', description: 'Integrate task APIs with backend and handle error states.', status: 'To Do', priority: 'Medium', dueDate: '2026-01-29' },
  { id: 'docs', title: 'Write documentation', description: 'Prepare project documentation and setup guide.', status: 'In Progress', priority: 'Medium', dueDate: '2026-01-30' },
  { id: 'deploy', title: 'Deploy to production', description: 'Deploy the application to Render and verify functionality.', status: 'To Do', priority: 'High', dueDate: '2026-02-02' },
  { id: 'login', title: 'Fix login validation', description: 'Resolve form validation issues in the authentication flow.', status: 'Completed', priority: 'Low', dueDate: '2026-01-25' },
  { id: 'ci', title: 'Set up CI/CD pipeline', description: 'Automate build, lint, and staging deploys on pull requests.', status: 'In Progress', priority: 'High', dueDate: '2026-01-31' },
  { id: 'interviews', title: 'User testing interviews', description: 'Synthesize findings from six customer sessions.', status: 'Completed', priority: 'Medium', dueDate: '2026-01-23' },
];

type TaskStore = {
  tasks: Task[];
  save: (input: TaskInput, id?: string) => void;
  remove: (id: string) => void;
};

export const useTasks = create<TaskStore>()(persist(
  (set) => ({
    tasks: initialTasks,
    save: (input, id) => set(({ tasks }) => {
      const updatedAt = new Date().toISOString();
      const previous = tasks.find((task) => task.id === id);
      const completedAt = input.status === 'Completed' ? previous?.completedAt ?? updatedAt : undefined;
      const task = { ...input, id: id ?? crypto.randomUUID(), updatedAt, completedAt };
      return { tasks: id ? tasks.map((item) => item.id === id ? task : item) : [task, ...tasks] };
    }),
    remove: (id) => set(({ tasks }) => ({ tasks: tasks.filter((task) => task.id !== id) })),
  }),
  { name: 'taskflow-workspace-tasks', storage: createJSONStorage(() => localStorage), skipHydration: true },
));
