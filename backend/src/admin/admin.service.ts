import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class AdminService {
  constructor(private prisma: PrismaService) {}

  async getStats() {
    const users = await this.prisma.user.count();
    const tasks = await this.prisma.task.count();
    const completedTasks = await this.prisma.task.count({
      where: { status: 'DONE' },
    });

    return {
      totalUsers: users,
      totalTasks: tasks,
      completedTasks,
      completionRate: tasks > 0 ? Math.round((completedTasks / tasks) * 100) : 0,
    };
  }

  async getAllUsers() {
    return this.prisma.user.findMany({
      select: {
        id: true,
        email: true,
        firstName: true,
        lastName: true,
        role: true,
        createdAt: true,
      },
    });
  }
}
