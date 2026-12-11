import { BadRequestException, Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

function checkDeadline(date?: Date, previous?: Date) {
  if (!date || date.getTime() === previous?.getTime()) return;
  const now = new Date();
  const today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  if (date.getTime() < today) throw new BadRequestException('Choose today or a future due date.');
}
@Injectable()
export class TasksService {
  constructor(private prisma: PrismaService) {}

  async create(userId: string, data: {
    title: string;
    description?: string;
    status?: string;
    priority?: string;
    dueDate?: Date;
  }) {
    checkDeadline(data.dueDate);
    return this.prisma.task.create({
      data: {
        ...data,
        completedAt: data.status === 'DONE' ? new Date() : null,
        userId,
      },
    });
  }

  async findAll(userId: string, filters?: { status?: string; priority?: string }) {
    return this.prisma.task.findMany({
      where: {
        userId,
        ...(filters?.status && { status: filters.status }),
        ...(filters?.priority && { priority: filters.priority }),
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: string, userId: string) {
    return this.prisma.task.findFirst({
      where: { id, userId },
    });
  }

  async update(userId: string, id: string, data: {
    title?: string;
    description?: string;
    status?: string;
    priority?: string;
    dueDate?: Date;
  }) {
    const prior = await this.findOne(id, userId);
    checkDeadline(data.dueDate, prior?.dueDate);
    return this.prisma.task.updateMany({
      where: { id, userId },
      data: { ...data, completedAt: data.status === undefined ? undefined : data.status === 'DONE' ? prior?.completedAt ?? new Date() : null },
    });
  }

  async remove(id: string, userId: string) {
    return this.prisma.task.deleteMany({
      where: { id, userId },
    });
  }

  async getStats(userId: string) {
    const tasks = await this.prisma.task.findMany({
      where: { userId },
    });

    return {
      total: tasks.length,
      todo: tasks.filter(t => t.status === 'TODO').length,
      inProgress: tasks.filter(t => t.status === 'IN_PROGRESS').length,
      review: tasks.filter(t => t.status === 'REVIEW').length,
      done: tasks.filter(t => t.status === 'DONE').length,
      overdue: tasks.filter(t => t.dueDate && new Date(t.dueDate) < new Date() && t.status !== 'DONE').length,
    };
  }
}
