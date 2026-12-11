import { loadTasks } from '@/services/task.service';
import { requireProfile } from '@/services/session';
import WorkspaceLayout from '@/components/layout/WorkspaceLayout';
import { TaskStorage } from '@/components/tasks/TaskWorkspace';

export default async function Layout({ children }: { children: React.ReactNode }) {
  const profile = await requireProfile();
  return (
    <TaskStorage key={profile.id} initial={await loadTasks()}><WorkspaceLayout name={[profile.firstName, profile.lastName].filter(Boolean).join(" ") || profile.email}>{children}</WorkspaceLayout></TaskStorage>
  );
}
