import { statuses, type TaskStatus } from '@/constants/status';
import TasksView from './TasksView';

export default async function TasksPage({ searchParams }: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { q, status, priority } = await searchParams;
  const initialQuery = typeof q === 'string' ? q : '';
  const initialStatus = typeof status === 'string' && statuses.includes(status as TaskStatus) ? status : 'all';
  const initialPriority = typeof priority === 'string' && ['High', 'Medium', 'Low'].includes(priority) ? priority : 'all';

  return (
    <TasksView
      key={JSON.stringify([initialQuery, initialStatus, initialPriority])}
      initialQuery={initialQuery}
      initialStatus={initialStatus}
      initialPriority={initialPriority}
    />
  );
}
