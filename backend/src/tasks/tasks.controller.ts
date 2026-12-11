import { Controller, Get, Post, Put, Delete, Body, Param, Query, UseGuards, Request } from '@nestjs/common';
import { TasksService } from './tasks.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { TaskStatus, Priority } from '@prisma/client';

@Controller('tasks')
@UseGuards(JwtAuthGuard)
export class TasksController {
  constructor(private tasksService: TasksService) {}

  @Post()
  async create(
    @Request() req,
    @Body() body: {
      title: string;
      description?: string;
      status?: TaskStatus;
      priority?: Priority;
      dueDate?: string;
    },
  ) {
    return this.tasksService.create(req.user.id, {
      ...body,
      dueDate: body.dueDate ? new Date(body.dueDate) : undefined,
    });
  }

  @Get()
  async findAll(
    @Request() req,
    @Query('status') status?: TaskStatus,
    @Query('priority') priority?: Priority,
  ) {
    return this.tasksService.findAll(req.user.id, { status, priority });
  }

  @Get('stats')
  async getStats(@Request() req) {
    return this.tasksService.getStats(req.user.id);
  }

  @Get(':id')
  async findOne(@Request() req, @Param('id') id: string) {
    return this.tasksService.findOne(id, req.user.id);
  }

  @Put(':id')
  async update(
    @Request() req,
    @Param('id') id: string,
    @Body() body: {
      title?: string;
      description?: string;
      status?: TaskStatus;
      priority?: Priority;
      dueDate?: string;
    },
  ) {
    return this.tasksService.update(req.user.id, id, {
      ...body,
      dueDate: body.dueDate ? new Date(body.dueDate) : undefined,
    });
  }

  @Delete(':id')
  async remove(@Request() req, @Param('id') id: string) {
    return this.tasksService.remove(id, req.user.id);
  }
}
