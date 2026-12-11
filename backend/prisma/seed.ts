import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const db = new PrismaClient();
async function seed() {
  const email = 'demo@taskflow.example';
  const password = await bcrypt.hash('TaskFlowDemo29!', 10);
  await db.$transaction(async tx => {
    const user = await tx.user.upsert({ where: { email }, update: {}, create: { email, password, firstName: 'Alex', lastName: 'Morgan' } });
    const entries = [
      ['Publish release notes', 'DONE', 'MEDIUM', -1],
      ['Audit onboarding copy', 'DONE', 'LOW', 0],
      ['Archive research notes', 'DONE', 'LOW', -7],
      ['Resolve checkout feedback', 'IN_PROGRESS', 'HIGH', -2],
      ['Test mobile navigation', 'IN_PROGRESS', 'MEDIUM', 2],
      ['Review accessibility report', 'REVIEW', 'HIGH', 1],
      ['Plan the next sprint', 'TODO', 'MEDIUM', 4],
    ] as const;
    for (const [title, status, priority, offset] of entries) {
      const dueDate = new Date();
      dueDate.setUTCDate(dueDate.getUTCDate() + offset);
      const id = user.id + '-' + title.toLowerCase().replace(/ /g, '-');
      await tx.task.upsert({ where: { id }, update: {}, create: {
        id, userId: user.id, title, status, priority, dueDate,
        completedAt: status === 'DONE' ? dueDate : null,
      } });
    }
  });
}
seed().catch(error => { console.error(error); process.exitCode = 1; }).finally(() => db.$disconnect());