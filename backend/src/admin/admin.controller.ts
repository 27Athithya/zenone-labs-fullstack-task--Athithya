import { Controller, Get, UseGuards, Request } from '@nestjs/common';
import { AdminService } from './admin.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('admin')
@UseGuards(JwtAuthGuard)
export class AdminController {
  constructor(private adminService: AdminService) {}

  @Get('stats')
  async getStats(@Request() req) {
    return this.adminService.getStats();
  }

  @Get('users')
  async getAllUsers(@Request() req) {
    return this.adminService.getAllUsers();
  }
}
