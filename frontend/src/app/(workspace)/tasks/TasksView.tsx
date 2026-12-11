'use client';

import { useState } from 'react';

export default function TasksView({ initialStatus, initialQuery, initialPriority }: {
  initialStatus: string;
  initialQuery: string;
  initialPriority: string;
}) {
  const [status, setStatus] = useState(initialStatus);
  const [query, setQuery] = useState(initialQuery);
  const [priority, setPriority] = useState(initialPriority);

  function matches(taskStatus: string, taskPriority: string, text: string) {
    return (status === 'all' || status === taskStatus)
      && (priority === 'all' || priority === taskPriority)
      && text.toLowerCase().includes(query.trim().toLowerCase());
  }

  return (
    <div className="flex flex-col gap-gutter-lg mx-auto">
    {/* Page Header */}
    <section className="flex flex-wrap items-center justify-between gap-gutter-md">
      <div className="flex flex-col gap-gutter-xs">
        <h1 className="font-headline text-headline-lg text-light-on-surface">My Tasks</h1>
        <p className="font-body text-body-sm text-light-on-surface-variant">Filter, prioritize, and track your workspace tasks in one place.</p>
      </div>
      <button type="button" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-md bg-light-primary text-light-on-primary font-body text-label-lg shadow-sm transition-colors duration-state-change ease-state-change hover:opacity-95">
        <span className="material-symbols-outlined text-title-lg" aria-hidden="true">add</span>
        <span>Create Task</span>
      </button>
    </section>

    {/* Status Filter Tabs */}
    <div className="flex flex-wrap items-center gap-gutter-sm border-b border-light-outline-variant pb-gutter-sm" role="group" aria-label="Task status">
      {[
        { value: 'all', label: 'All Tasks', count: 7 },
        { value: 'In Progress', label: 'In Progress', count: 3 },
        { value: 'To Do', label: 'To Do', count: 2 },
        { value: 'Completed', label: 'Completed', count: 2 },
      ].map(({ value, label, count }) => (
        <button
          key={value}
          type="button"
          aria-pressed={status === value}
          onClick={() => setStatus(value)}
          className={`px-gutter-md py-gutter-xs rounded-full text-label-md tabular-nums ${
            status === value
              ? 'bg-light-primary text-light-on-primary'
              : 'bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface-variant hover:text-light-on-surface'
          }`}
        >
          {label} ({count})
        </button>
      ))}
    </div>

    {/* Full Tasks Table Card */}
    <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
      <div className="flex flex-wrap items-center justify-between gap-gutter-md">
        <div className="relative flex-1 min-w-[min(100%,14rem)] max-w-sm">
          <span className="material-symbols-outlined text-body-md text-light-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true">search</span>
          <input id="task-search" value={query} onChange={(event) => setQuery(event.target.value)} type="search" aria-label="Search tasks" placeholder="Search tasks by title or description..." className="w-full pl-9 pr-3 py-gutter-xs rounded-md bg-light-background border border-light-outline-variant text-body-sm text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-1 focus:ring-light-primary" />
        </div>

        <div className="flex flex-wrap items-center gap-gutter-sm">
          <select id="priority-filter" value={priority} onChange={(event) => setPriority(event.target.value)} aria-label="Filter by priority" className="py-gutter-xs pl-3 pr-8 rounded-md bg-light-background border border-light-outline-variant text-label-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary">
            <option value="all">Priority: All</option>
            <option value="High">Priority: High</option>
            <option value="Medium">Priority: Medium</option>
            <option value="Low">Priority: Low</option>
          </select>
          <button type="button" className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-md bg-light-background border border-light-outline-variant text-label-md text-light-on-surface hover:bg-light-surface-container-low">
            <span className="material-symbols-outlined text-body-md" aria-hidden="true">calendar_today</span>
            <span>Due Date</span>
          </button>
        </div>
      </div>

      <div className="w-full overflow-x-auto" role="region" aria-label="Task table" tabIndex={0}>
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-y border-light-outline-variant bg-light-background">
              <th scope="col" className="py-gutter-sm px-gutter-sm w-10"><input type="checkbox" aria-label="Select all tasks" className="rounded-sm border-light-outline text-light-primary focus:ring-light-primary" /></th>
              <th scope="col" className="py-gutter-sm px-gutter-sm text-light-on-surface-variant font-body text-label-md"><span>#</span></th>
              <th scope="col" className="py-gutter-sm px-gutter-sm text-light-on-surface-variant font-body text-label-md"><span>Task Title</span></th>
              <th scope="col" className="py-gutter-sm px-gutter-sm text-light-on-surface-variant font-body text-label-md"><span>Description</span></th>
              <th scope="col" className="py-gutter-sm px-gutter-sm text-light-on-surface-variant font-body text-label-md"><span>Status</span></th>
              <th scope="col" className="py-gutter-sm px-gutter-sm text-light-on-surface-variant font-body text-label-md"><span>Priority</span></th>
              <th scope="col" className="py-gutter-sm px-gutter-sm text-light-on-surface-variant font-body text-label-md"><span>Due Date</span></th>
              <th scope="col" className="py-gutter-sm px-gutter-sm text-right text-light-on-surface-variant font-body text-label-md"><span>Actions</span></th>
            </tr>
          </thead>
          <tbody id="task-table-body" className="divide-y divide-light-outline-variant">
            <tr hidden={!matches("In Progress", "High", "Design landing page Create a modern and responsive landing page for TaskFlow.")} className="hover:bg-light-background">
              <td className="py-gutter-sm px-gutter-sm"><input type="checkbox" aria-label="Select task 1" className="rounded-sm border-light-outline text-light-primary" /></td>
              <td className="py-gutter-sm px-gutter-sm text-body-sm text-light-on-surface-variant tabular-nums"><span>1</span></td>
              <td className="py-gutter-sm px-gutter-sm text-body-sm font-semibold text-light-on-surface"><span>Design landing page</span></td>
              <td className="py-gutter-sm px-gutter-sm text-body-sm text-light-on-surface-variant"><span>Create a modern and responsive landing page for TaskFlow.</span></td>
              <td className="py-gutter-sm px-gutter-sm"><span className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-status-progress-bg text-on-status-progress-bg text-label-sm"><span className="material-symbols-outlined text-label-md" aria-hidden="true">autorenew</span><span>In Progress</span></span></td>
              <td className="py-gutter-sm px-gutter-sm"><span className="inline-flex items-center px-gutter-sm py-gutter-xs rounded-full bg-status-overdue-bg text-on-status-overdue-bg text-label-sm"><span>High</span></span></td>
              <td className="py-gutter-sm px-gutter-sm text-body-sm text-light-on-surface tabular-nums"><span>Jan 28, 2026</span></td>
              <td className="py-gutter-sm px-gutter-sm text-right"><div className="inline-flex items-center gap-gutter-xs"><button type="button" aria-label="View" className="p-1 text-light-on-surface-variant hover:text-light-on-surface"><span className="material-symbols-outlined text-title-lg">visibility</span></button><button type="button" aria-label="Edit" className="p-1 text-light-on-surface-variant hover:text-light-primary"><span className="material-symbols-outlined text-title-lg">edit</span></button><button type="button" aria-label="Delete" className="p-1 text-light-error"><span className="material-symbols-outlined text-title-lg">delete</span></button></div></td>
            </tr>
            <tr hidden={!matches("To Do", "Medium", "API integration Integrate task APIs with backend and handle error states.")} className="hover:bg-light-background">
              <td className="py-gutter-sm px-gutter-sm"><input type="checkbox" aria-label="Select task 2" className="rounded-sm border-light-outline text-light-primary" /></td>
              <td className="py-gutter-sm px-gutter-sm text-body-sm text-light-on-surface-variant tabular-nums"><span>2</span></td>
              <td className="py-gutter-sm px-gutter-sm text-body-sm font-semibold text-light-on-surface"><span>API integration</span></td>
              <td className="py-gutter-sm px-gutter-sm text-body-sm text-light-on-surface-variant"><span>Integrate task APIs with backend and handle error states.</span></td>
              <td className="py-gutter-sm px-gutter-sm"><span className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-status-todo-bg text-on-status-todo-bg text-label-sm"><span className="material-symbols-outlined text-label-md" aria-hidden="true">radio_button_unchecked</span><span>To Do</span></span></td>
              <td className="py-gutter-sm px-gutter-sm"><span className="inline-flex items-center px-gutter-sm py-gutter-xs rounded-full bg-status-progress-bg text-on-status-progress-bg text-label-sm"><span>Medium</span></span></td>
              <td className="py-gutter-sm px-gutter-sm text-body-sm text-light-on-surface tabular-nums"><span>Jan 29, 2026</span></td>
              <td className="py-gutter-sm px-gutter-sm text-right"><div className="inline-flex items-center gap-gutter-xs"><button type="button" aria-label="View" className="p-1 text-light-on-surface-variant hover:text-light-on-surface"><span className="material-symbols-outlined text-title-lg">visibility</span></button><button type="button" aria-label="Edit" className="p-1 text-light-on-surface-variant hover:text-light-primary"><span className="material-symbols-outlined text-title-lg">edit</span></button><button type="button" aria-label="Delete" className="p-1 text-light-error"><span className="material-symbols-outlined text-title-lg">delete</span></button></div></td>
            </tr>
            <tr hidden={!matches("In Progress", "Medium", "Write documentation Prepare project documentation and setup guide.")} className="hover:bg-light-background">
              <td className="py-gutter-sm px-gutter-sm"><input type="checkbox" aria-label="Select task 3" className="rounded-sm border-light-outline text-light-primary" /></td>
              <td className="py-gutter-sm px-gutter-sm text-body-sm text-light-on-surface-variant tabular-nums"><span>3</span></td>
              <td className="py-gutter-sm px-gutter-sm text-body-sm font-semibold text-light-on-surface"><span>Write documentation</span></td>
              <td className="py-gutter-sm px-gutter-sm text-body-sm text-light-on-surface-variant"><span>Prepare project documentation and setup guide.</span></td>
              <td className="py-gutter-sm px-gutter-sm"><span className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-status-progress-bg text-on-status-progress-bg text-label-sm"><span className="material-symbols-outlined text-label-md" aria-hidden="true">autorenew</span><span>In Progress</span></span></td>
              <td className="py-gutter-sm px-gutter-sm"><span className="inline-flex items-center px-gutter-sm py-gutter-xs rounded-full bg-status-progress-bg text-on-status-progress-bg text-label-sm"><span>Medium</span></span></td>
              <td className="py-gutter-sm px-gutter-sm text-body-sm text-light-on-surface tabular-nums"><span>Jan 30, 2026</span></td>
              <td className="py-gutter-sm px-gutter-sm text-right"><div className="inline-flex items-center gap-gutter-xs"><button type="button" aria-label="View" className="p-1 text-light-on-surface-variant hover:text-light-on-surface"><span className="material-symbols-outlined text-title-lg">visibility</span></button><button type="button" aria-label="Edit" className="p-1 text-light-on-surface-variant hover:text-light-primary"><span className="material-symbols-outlined text-title-lg">edit</span></button><button type="button" aria-label="Delete" className="p-1 text-light-error"><span className="material-symbols-outlined text-title-lg">delete</span></button></div></td>
            </tr>
            <tr hidden={!matches("To Do", "High", "Deploy to production Deploy the application to Render and verify functionality.")} className="hover:bg-light-background">
              <td className="py-gutter-sm px-gutter-sm"><input type="checkbox" aria-label="Select task 4" className="rounded-sm border-light-outline text-light-primary" /></td>
              <td className="py-gutter-sm px-gutter-sm text-body-sm text-light-on-surface-variant tabular-nums"><span>4</span></td>
              <td className="py-gutter-sm px-gutter-sm text-body-sm font-semibold text-light-on-surface"><span>Deploy to production</span></td>
              <td className="py-gutter-sm px-gutter-sm text-body-sm text-light-on-surface-variant"><span>Deploy the application to Render and verify functionality.</span></td>
              <td className="py-gutter-sm px-gutter-sm"><span className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-status-todo-bg text-on-status-todo-bg text-label-sm"><span className="material-symbols-outlined text-label-md" aria-hidden="true">radio_button_unchecked</span><span>To Do</span></span></td>
              <td className="py-gutter-sm px-gutter-sm"><span className="inline-flex items-center px-gutter-sm py-gutter-xs rounded-full bg-status-overdue-bg text-on-status-overdue-bg text-label-sm"><span>High</span></span></td>
              <td className="py-gutter-sm px-gutter-sm text-body-sm text-light-on-surface tabular-nums"><span>Feb 02, 2026</span></td>
              <td className="py-gutter-sm px-gutter-sm text-right"><div className="inline-flex items-center gap-gutter-xs"><button type="button" aria-label="View" className="p-1 text-light-on-surface-variant hover:text-light-on-surface"><span className="material-symbols-outlined text-title-lg">visibility</span></button><button type="button" aria-label="Edit" className="p-1 text-light-on-surface-variant hover:text-light-primary"><span className="material-symbols-outlined text-title-lg">edit</span></button><button type="button" aria-label="Delete" className="p-1 text-light-error"><span className="material-symbols-outlined text-title-lg">delete</span></button></div></td>
            </tr>
            <tr hidden={!matches("Completed", "Low", "Fix login validation Resolve form validation issues in the authentication flow.")} className="hover:bg-light-background">
              <td className="py-gutter-sm px-gutter-sm"><input type="checkbox" aria-label="Select task 5" className="rounded-sm border-light-outline text-light-primary" /></td>
              <td className="py-gutter-sm px-gutter-sm text-body-sm text-light-on-surface-variant tabular-nums"><span>5</span></td>
              <td className="py-gutter-sm px-gutter-sm text-body-sm font-semibold text-light-on-surface"><span>Fix login validation</span></td>
              <td className="py-gutter-sm px-gutter-sm text-body-sm text-light-on-surface-variant"><span>Resolve form validation issues in the authentication flow.</span></td>
              <td className="py-gutter-sm px-gutter-sm"><span className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-status-completed-bg text-on-status-completed-bg text-label-sm"><span className="material-symbols-outlined text-label-md" aria-hidden="true">check</span><span>Completed</span></span></td>
              <td className="py-gutter-sm px-gutter-sm"><span className="inline-flex items-center px-gutter-sm py-gutter-xs rounded-full bg-status-completed-bg text-on-status-completed-bg text-label-sm"><span>Low</span></span></td>
              <td className="py-gutter-sm px-gutter-sm text-body-sm text-light-on-surface tabular-nums"><span>Jan 25, 2026</span></td>
              <td className="py-gutter-sm px-gutter-sm text-right"><div className="inline-flex items-center gap-gutter-xs"><button type="button" aria-label="View" className="p-1 text-light-on-surface-variant hover:text-light-on-surface"><span className="material-symbols-outlined text-title-lg">visibility</span></button><button type="button" aria-label="Edit" className="p-1 text-light-on-surface-variant hover:text-light-primary"><span className="material-symbols-outlined text-title-lg">edit</span></button><button type="button" aria-label="Delete" className="p-1 text-light-error"><span className="material-symbols-outlined text-title-lg">delete</span></button></div></td>
            </tr>
            <tr hidden={!matches("In Progress", "High", "Set up CI/CD pipeline Automate build, lint, and staging deploys on pull requests.")} className="hover:bg-light-background">
              <td className="py-gutter-sm px-gutter-sm"><input type="checkbox" aria-label="Select task 6" className="rounded-sm border-light-outline text-light-primary" /></td>
              <td className="py-gutter-sm px-gutter-sm text-body-sm text-light-on-surface-variant tabular-nums"><span>6</span></td>
              <td className="py-gutter-sm px-gutter-sm text-body-sm font-semibold text-light-on-surface"><span>Set up CI/CD pipeline</span></td>
              <td className="py-gutter-sm px-gutter-sm text-body-sm text-light-on-surface-variant"><span>Automate build, lint, and staging deploys on pull requests.</span></td>
              <td className="py-gutter-sm px-gutter-sm"><span className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-status-progress-bg text-on-status-progress-bg text-label-sm"><span className="material-symbols-outlined text-label-md" aria-hidden="true">autorenew</span><span>In Progress</span></span></td>
              <td className="py-gutter-sm px-gutter-sm"><span className="inline-flex items-center px-gutter-sm py-gutter-xs rounded-full bg-status-overdue-bg text-on-status-overdue-bg text-label-sm"><span>High</span></span></td>
              <td className="py-gutter-sm px-gutter-sm text-body-sm text-light-on-surface tabular-nums"><span>Feb 04, 2026</span></td>
              <td className="py-gutter-sm px-gutter-sm text-right"><div className="inline-flex items-center gap-gutter-xs"><button type="button" aria-label="View" className="p-1 text-light-on-surface-variant hover:text-light-on-surface"><span className="material-symbols-outlined text-title-lg">visibility</span></button><button type="button" aria-label="Edit" className="p-1 text-light-on-surface-variant hover:text-light-primary"><span className="material-symbols-outlined text-title-lg">edit</span></button><button type="button" aria-label="Delete" className="p-1 text-light-error"><span className="material-symbols-outlined text-title-lg">delete</span></button></div></td>
            </tr>
            <tr hidden={!matches("Completed", "Medium", "User testing interviews Synthesize usability findings from 6 customer sessions.")} className="hover:bg-light-background">
              <td className="py-gutter-sm px-gutter-sm"><input type="checkbox" aria-label="Select task 7" className="rounded-sm border-light-outline text-light-primary" /></td>
              <td className="py-gutter-sm px-gutter-sm text-body-sm text-light-on-surface-variant tabular-nums"><span>7</span></td>
              <td className="py-gutter-sm px-gutter-sm text-body-sm font-semibold text-light-on-surface"><span>User testing interviews</span></td>
              <td className="py-gutter-sm px-gutter-sm text-body-sm text-light-on-surface-variant"><span>Synthesize usability findings from 6 customer sessions.</span></td>
              <td className="py-gutter-sm px-gutter-sm"><span className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-status-completed-bg text-on-status-completed-bg text-label-sm"><span className="material-symbols-outlined text-label-md" aria-hidden="true">check</span><span>Completed</span></span></td>
              <td className="py-gutter-sm px-gutter-sm"><span className="inline-flex items-center px-gutter-sm py-gutter-xs rounded-full bg-status-progress-bg text-on-status-progress-bg text-label-sm"><span>Medium</span></span></td>
              <td className="py-gutter-sm px-gutter-sm text-body-sm text-light-on-surface tabular-nums"><span>Jan 23, 2026</span></td>
              <td className="py-gutter-sm px-gutter-sm text-right"><div className="inline-flex items-center gap-gutter-xs"><button type="button" aria-label="View" className="p-1 text-light-on-surface-variant hover:text-light-on-surface"><span className="material-symbols-outlined text-title-lg">visibility</span></button><button type="button" aria-label="Edit" className="p-1 text-light-on-surface-variant hover:text-light-primary"><span className="material-symbols-outlined text-title-lg">edit</span></button><button type="button" aria-label="Delete" className="p-1 text-light-error"><span className="material-symbols-outlined text-title-lg">delete</span></button></div></td>
            </tr>
          </tbody>
        </table>
      </div>


    </section>


    </div>
  );
}
