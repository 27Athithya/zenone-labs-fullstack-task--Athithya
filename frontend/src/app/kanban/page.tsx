import WorkspaceLayout from '@/components/layout/WorkspaceLayout';

export default function KanbanPage() {
  const columns = [
    {
      id: 'todo',
      title: 'To Do',
      tasks: [
        { id: 1, title: 'Review pull requests', priority: 'Medium' },
        { id: 2, title: 'Fix authentication bug', priority: 'High' },
      ],
    },
    {
      id: 'inprogress',
      title: 'In Progress',
      tasks: [
        { id: 3, title: 'Update landing page design', priority: 'High' },
        { id: 4, title: 'Write documentation', priority: 'Low' },
      ],
    },
    {
      id: 'review',
      title: 'Review',
      tasks: [{ id: 5, title: 'Test new feature', priority: 'Medium' }],
    },
    {
      id: 'done',
      title: 'Done',
      tasks: [
        { id: 6, title: 'Setup CI/CD pipeline', priority: 'High' },
        { id: 7, title: 'Database migration', priority: 'Medium' },
      ],
    },
  ];

  return (
    <WorkspaceLayout>
      <div className="flex flex-col gap-gutter-lg">
        {/* Page Header */}
        <section className="flex flex-wrap items-center justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <h1 className="font-headline text-headline-lg text-light-on-surface">Kanban Board</h1>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              Visualize your workflow and track progress
            </p>
          </div>
          <button
            type="button"
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-md bg-light-primary text-light-on-primary font-body text-label-lg shadow-sm"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              add
            </span>
            <span>New Task</span>
          </button>
        </section>

        {/* Kanban Board */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
          {columns.map((column) => (
            <div key={column.id} className="flex flex-col gap-gutter-sm">
              {/* Column Header */}
              <div className="flex items-center justify-between p-gutter-md bg-light-surface-container-lowest border border-light-outline-variant rounded-lg">
                <h2 className="font-headline text-title-md text-light-on-surface">{column.title}</h2>
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-light-surface-container text-light-on-surface font-body text-label-sm">
                  {column.tasks.length}
                </span>
              </div>

              {/* Tasks */}
              <div className="flex flex-col gap-gutter-sm">
                {column.tasks.map((task) => (
                  <article
                    key={task.id}
                    className="p-gutter-md bg-light-surface-container-lowest border border-light-outline-variant rounded-lg shadow-sm hover:shadow-md transition-shadow cursor-pointer"
                  >
                    <h3 className="font-body text-body-md text-light-on-surface mb-gutter-sm">{task.title}</h3>
                    <div className="flex items-center justify-between">
                      <span
                        className={`inline-flex px-gutter-sm py-gutter-xs rounded-full font-body text-label-sm ${
                          task.priority === 'High'
                            ? 'bg-status-overdue-bg text-on-status-overdue-bg'
                            : task.priority === 'Medium'
                            ? 'bg-status-progress-bg text-on-status-progress-bg'
                            : 'bg-status-todo-bg text-on-status-todo-bg'
                        }`}
                      >
                        {task.priority}
                      </span>
                      <button
                        type="button"
                        className="inline-flex items-center justify-center w-6 h-6 rounded hover:bg-light-surface-container transition-colors"
                      >
                        <span className="material-symbols-outlined text-body-sm text-light-on-surface-variant" aria-hidden="true">
                          more_horiz
                        </span>
                      </button>
                    </div>
                  </article>
                ))}

                {/* Add Task Button */}
                <button
                  type="button"
                  className="p-gutter-md border-2 border-dashed border-light-outline-variant rounded-lg text-light-on-surface-variant hover:border-light-outline hover:text-light-on-surface transition-colors flex items-center justify-center gap-gutter-xs"
                >
                  <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                    add
                  </span>
                  <span className="font-body text-body-sm">Add task</span>
                </button>
              </div>
            </div>
          ))}
        </section>
      </div>
    </WorkspaceLayout>
  );
}
