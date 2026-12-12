import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const db = new PrismaClient();
const now = new Date();
const today = new Date(now);
today.setUTCHours(0, 0, 0, 0);
const monday = -((today.getUTCDay() + 6) % 7);

function dateAt(offset: number, hour = 0) {
  const date = new Date(today);
  date.setUTCDate(date.getUTCDate() + offset);
  date.setUTCHours(hour);
  return hour ? new Date(Math.min(date.getTime(), now.getTime())) : date;
}

const tasks = [
  { title: 'Publish release notes', status: 'DONE', priority: 'MEDIUM', created: monday - 5, due: 0, completed: monday,
    description: 'Summarize the dashboard, calendar, and task filtering improvements.' },
  { title: 'Audit onboarding copy', status: 'DONE', priority: 'LOW', created: -6, due: -2, completed: 0,
    description: 'Review first-run messages and simplify the empty-state instructions.' },
  { title: 'Archive research notes', status: 'DONE', priority: 'LOW', created: monday - 17, due: monday - 4, completed: monday - 5,
    description: 'Group interview notes by theme and archive the source material.' },
  { title: 'Resolve checkout feedback', status: 'IN_PROGRESS', priority: 'HIGH', created: -9, due: -2, updated: 0,
    description: 'Clarify the payment error message and verify that a failed checkout can be retried.' },
  { title: 'Test mobile navigation', status: 'IN_PROGRESS', priority: 'MEDIUM', created: -5, due: 2, updated: -1,
    description: 'Check the workspace navigation at narrow widths and with keyboard controls.' },
  { title: 'Review accessibility report', status: 'REVIEW', priority: 'HIGH', created: -7, due: 1, updated: 0,
    description: 'Confirm contrast, focus order, and meaningful labels before release.' },
  { title: 'Plan the next sprint', status: 'TODO', priority: 'MEDIUM', created: -3, due: 4,
    description: 'Prioritize the backlog and pick a small set of deliverables for the next sprint.' },
  { title: 'Reconcile invoice totals', status: 'TODO', priority: 'HIGH', created: -12, due: -4,
    description: 'Compare the monthly billing export against the finance ledger.' },
  { title: 'Check notification settings', status: 'TODO', priority: 'LOW', created: -2, due: 0,
    description: 'Review which reminders appear when a task is due today.' },
  { title: 'Collect ideas for onboarding', status: 'TODO', priority: 'LOW', created: -1,
    description: 'Keep this backlog item unscheduled while collecting ideas.' },
  { title: 'Prepare next month roadmap', status: 'TODO', priority: 'HIGH', created: -18, due: 32,
    description: 'Draft milestones for the next planning cycle and identify dependencies.' },
  { title: 'Organize the design library', status: 'IN_PROGRESS', priority: 'LOW', created: -8, due: 7,
    description: 'Consolidate duplicate components and update naming where needed.' },
  { title: 'Validate calendar reminders', status: 'IN_PROGRESS', priority: 'HIGH', created: -6, due: 0, updated: 0,
    description: 'Exercise reminders with multiple tasks due on the same day.' },
  { title: 'Review product screenshots', status: 'REVIEW', priority: 'LOW', created: -8, due: 3,
    description: 'Check the screenshots against the latest interface and flag outdated examples.' },
  { title: 'Approve billing FAQ', status: 'REVIEW', priority: 'MEDIUM', created: -15, due: -1,
    description: 'Confirm answers about invoices, payment methods, and refunds.' },
  { title: 'Review support handoff', status: 'REVIEW', priority: 'HIGH', created: -4, due: 10,
    description: 'Verify the escalation checklist before publishing it to the support workspace.' },
  { title: 'Verify keyboard shortcuts', status: 'DONE', priority: 'HIGH', created: monday - 3, due: monday, completed: monday,
    description: 'Check shortcut behavior from the task list and the task details drawer.' },
  { title: 'Ship welcome email updates', status: 'DONE', priority: 'MEDIUM', created: monday - 14, due: monday - 6, completed: monday - 3,
    description: 'Publish the revised welcome email and verify the links.' },
  { title: 'Clean up expired invitations', status: 'DONE', priority: 'LOW', created: monday - 11, completed: monday - 2 },
  { title: 'Document the reporting workflow', status: 'DONE', priority: 'MEDIUM', created: -27, due: -19, completed: -21,
    description: 'Document how to export analytics and interpret completion metrics.' },
  { title: 'Deliver the pilot recap', status: 'DONE', priority: 'HIGH', created: -49, due: -42, completed: -40,
    description: 'Summarize feedback, outcomes, and follow-up items from the pilot.' },
  { title: 'Review launch acceptance criteria', status: 'DONE', priority: 'HIGH', created: -75, due: -65, completed: -67,
    description: 'Verify the release checklist against the agreed acceptance criteria.' },
  { title: 'Complete the workspace audit', status: 'DONE', priority: 'MEDIUM', created: -132, due: -118, completed: -120,
    description: 'Record findings from the workspace audit for year-to-date reporting.' },
  { title: 'Schedule a backup review', status: 'TODO', priority: 'MEDIUM', created: -4, due: 17 },
] satisfies Array<{
  title: string;
  status: string;
  priority: string;
  description?: string;
  created: number;
  due?: number;
  completed?: number;
  updated?: number;
}>;

async function seed() {
  const email = 'demo@taskflow.example';
  const password = await bcrypt.hash('TaskFlowDemo29!', 10);

  await db.$transaction(async tx => {
    const user = await tx.user.upsert({
      where: { email },
      update: {},
      create: { email, password, firstName: 'Alex', lastName: 'Morgan' },
    });

    for (const task of tasks) {
      const id = user.id + '-' + task.title.toLowerCase().replace(/ /g, '-');
      const completedAt = task.completed === undefined ? null : dateAt(task.completed, 9);
      const data = {
        title: task.title,
        description: task.description ?? null,
        status: task.status,
        priority: task.priority,
        dueDate: task.due === undefined ? null : dateAt(task.due),
        completedAt,
        createdAt: dateAt(task.created, 7),
        updatedAt: completedAt ?? dateAt(task.updated ?? task.created, 8),
      };
      await tx.task.upsert({
        where: { id, userId: user.id },
        update: data,
        create: { ...data, id, userId: user.id },
      });
    }
  }, { timeout: 30_000 });
}

seed()
  .catch(error => { console.error(error); process.exitCode = 1; })
  .finally(() => db.$disconnect());
