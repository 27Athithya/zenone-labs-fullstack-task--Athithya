export const statuses = ['To Do', 'In Progress', 'In Review', 'Completed'] as const;

export type TaskStatus = typeof statuses[number];
