import { Controller, Get, UseGuards, Request } from '@nestjs/common';
import { AnalyticsService } from './analytics.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('analytics')
@UseGuards(JwtAuthGuard)
export class AnalyticsController {
  constructor(private analyticsService: AnalyticsService) {}

  @Get('metrics')
  async getMetrics(@Request() req) {
    return this.analyticsService.getProductivityMetrics(req.user.id);
  }

  @Get('activity')
  async getActivity(@Request() req) {
    return this.analyticsService.getRecentActivity(req.user.id);
  }
}
