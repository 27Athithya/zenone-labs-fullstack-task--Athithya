import WorkspaceLayout from '@/components/layout/WorkspaceLayout';
import { TaskStorage } from '@/components/tasks/TaskWorkspace';

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <WorkspaceLayout>
      <TaskStorage />
      {children}
    </WorkspaceLayout>
  );
}
