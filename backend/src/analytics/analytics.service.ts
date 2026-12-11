import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class AnalyticsService {
  constructor(private prisma: PrismaService) {}

  async getProductivityMetrics(userId: string) {
    const tasks = await this.prisma.task.findMany({
      where: { userId },
    });

    const completedTasks = tasks.filter(t => t.status === 'DONE').length;
    const totalTasks = tasks.length;
    const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

    // Calculate average completion time (in days)
    const completedWithDates = tasks.filter(t => t.status === 'DONE' && t.dueDate);
    const avgCompletionTime = completedWithDates.length > 0
      ? (completedWithDates.reduce((sum, t) => {
          const days = Math.abs(new Date(t.updatedAt).getTime() - new Date(t.dueDate).getTime()) / (1000 * 60 * 60 * 24);
          return sum + days;
        }, 0) / completedWithDates.length).toFixed(1)
      : '0';

    return {
      completionRate,
      tasksCompleted: completedTasks,
      totalTasks,
      avgCompletionTime,
      tasksByStatus: {
        todo: tasks.filter(t => t.status === 'TODO').length,
        inProgress: tasks.filter(t => t.status === 'IN_PROGRESS').length,
        review: tasks.filter(t => t.status === 'REVIEW').length,
        done: completedTasks,
      },
      tasksByPriority: {
        low: tasks.filter(t => t.priority === 'LOW').length,
        medium: tasks.filter(t => t.priority === 'MEDIUM').length,
        high: tasks.filter(t => t.priority === 'HIGH').length,
      },
    };
  }

  async getRecentActivity(userId: string, limit: number = 10) {
    const tasks = await this.prisma.task.findMany({
      where: { userId },
      orderBy: { updatedAt: 'desc' },
      take: limit,
    });

    return tasks.map(task => ({
      id: task.id,
      title: task.title,
      action: task.status === 'DONE' ? 'completed' : 'updated',
      status: task.status,
      timestamp: task.updatedAt,
    }));
  }
}
