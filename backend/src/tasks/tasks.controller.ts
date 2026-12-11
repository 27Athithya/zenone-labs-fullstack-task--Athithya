import { Controller, Get, Post, Put, Delete, Body, Param, Query, UseGuards, Request } from '@nestjs/common';
import { TasksService } from './tasks.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

import { IsIn, IsISO8601, IsOptional, IsString, MaxLength, Matches } from 'class-validator';

class TaskFields {
  @IsOptional() @IsString() @MaxLength(2000) description?: string;
  @IsOptional() @IsIn(['TODO','IN_PROGRESS','REVIEW','DONE']) status?: string;
  @IsOptional() @IsIn(['LOW','MEDIUM','HIGH']) priority?: string;
  @IsOptional() @IsISO8601({ strict: true }) dueDate?: string;
}
class CreateTask extends TaskFields {
  @IsString() @Matches(/\S/) @MaxLength(120) title: string;
}
class UpdateTask extends TaskFields {
  @IsOptional() @IsString() @Matches(/\S/) @MaxLength(120) title?: string;
}
@Controller('tasks')
@UseGuards(JwtAuthGuard)
export class TasksController {
  constructor(private tasksService: TasksService) {}

  @Post()
  async create(
    @Request() req,
    @Body() body: CreateTask,
  ) {
    return this.tasksService.create(req.user.id, {
      title: body.title, description: body.description, status: body.status, priority: body.priority,
      dueDate: body.dueDate ? new Date(body.dueDate) : body.dueDate === null ? null : undefined,
    });
  }

  @Get()
  async findAll(
    @Request() req,
    @Query('status') status?: string,
    @Query('priority') priority?: string,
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
    @Body() body: UpdateTask,
  ) {
    return this.tasksService.update(req.user.id, id, {
      title: body.title, description: body.description, status: body.status, priority: body.priority,
      dueDate: body.dueDate ? new Date(body.dueDate) : body.dueDate === null ? null : undefined,
    });
  }

  @Delete(':id')
  async remove(@Request() req, @Param('id') id: string) {
    return this.tasksService.remove(id, req.user.id);
  }
}
