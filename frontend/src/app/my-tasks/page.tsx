import WorkspaceLayout from '@/components/layout/WorkspaceLayout';

export default function MyTasksPage() {
  const tasks = [
    { id: 1, title: 'Update landing page design', status: 'In Progress', priority: 'High', dueDate: 'Jan 28, 2026' },
    { id: 2, title: 'Review pull requests', status: 'To Do', priority: 'Medium', dueDate: 'Jan 27, 2026' },
    { id: 3, title: 'Write documentation', status: 'In Progress', priority: 'Low', dueDate: 'Jan 30, 2026' },
    { id: 4, title: 'Fix authentication bug', status: 'To Do', priority: 'High', dueDate: 'Jan 26, 2026' },
  ];

  const getStatusBadge = (status: string) => {
    const statusClasses = {
      'To Do': 'bg-status-todo-bg text-on-status-todo-bg',
      'In Progress': 'bg-status-progress-bg text-on-status-progress-bg',
      'Completed': 'bg-status-completed-bg text-on-status-completed-bg',
      'Overdue': 'bg-status-overdue-bg text-on-status-overdue-bg',
    };
    return statusClasses[status as keyof typeof statusClasses] || statusClasses['To Do'];
  };

  return (
    <WorkspaceLayout>
      <div className="flex flex-col gap-gutter-lg">
        {/* Page Header */}
        <section className="flex flex-wrap items-center justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <h1 className="font-headline text-headline-lg text-light-on-surface">My Tasks</h1>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              Track and manage your personal task list
            </p>
          </div>
          <div className="flex items-center gap-gutter-sm">
            <button
              type="button"
              className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-md bg-light-background border border-light-outline-variant text-label-md text-light-on-surface"
            >
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                filter_list
              </span>
              <span>Filter</span>
            </button>
            <button
              type="button"
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-md bg-light-primary text-light-on-primary font-body text-label-lg shadow-sm"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                add
              </span>
              <span>New Task</span>
            </button>
          </div>
        </section>

        {/* Tasks Table */}
        <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg shadow-sm overflow-hidden">
          <table className="w-full">
            <thead className="bg-light-surface-container border-b border-light-outline-variant">
              <tr>
                <th className="px-gutter-md py-gutter-sm text-left font-body text-label-md text-light-on-surface-variant">
                  <input type="checkbox" className="rounded" />
                </th>
                <th className="px-gutter-md py-gutter-sm text-left font-body text-label-md text-light-on-surface-variant">
                  Task
                </th>
                <th className="px-gutter-md py-gutter-sm text-left font-body text-label-md text-light-on-surface-variant">
                  Status
                </th>
                <th className="px-gutter-md py-gutter-sm text-left font-body text-label-md text-light-on-surface-variant">
                  Priority
                </th>
                <th className="px-gutter-md py-gutter-sm text-left font-body text-label-md text-light-on-surface-variant">
                  Due Date
                </th>
                <th className="px-gutter-md py-gutter-sm text-left font-body text-label-md text-light-on-surface-variant">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {tasks.map((task) => (
                <tr key={task.id} className="border-b border-light-outline-variant hover:bg-light-surface-container-low transition-colors">
                  <td className="px-gutter-md py-gutter-md">
                    <input type="checkbox" className="rounded" />
                  </td>
                  <td className="px-gutter-md py-gutter-md font-body text-body-md text-light-on-surface">
                    {task.title}
                  </td>
                  <td className="px-gutter-md py-gutter-md">
                    <span className={`inline-flex px-gutter-sm py-gutter-xs rounded-full font-body text-label-sm ${getStatusBadge(task.status)}`}>
                      {task.status}
                    </span>
                  </td>
                  <td className="px-gutter-md py-gutter-md font-body text-body-md text-light-on-surface">
                    {task.priority}
                  </td>
                  <td className="px-gutter-md py-gutter-md font-body text-body-md text-light-on-surface-variant">
                    {task.dueDate}
                  </td>
                  <td className="px-gutter-md py-gutter-md">
                    <button
                      type="button"
                      className="inline-flex items-center justify-center w-8 h-8 rounded-md hover:bg-light-surface-container transition-colors"
                    >
                      <span className="material-symbols-outlined text-body-md text-light-on-surface-variant" aria-hidden="true">
                        more_vert
                      </span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </div>
    </WorkspaceLayout>
  );
}
