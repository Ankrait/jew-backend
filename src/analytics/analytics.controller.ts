import { Controller, Get, Post, Body, UseGuards } from '@nestjs/common';
import { AnalyticsService } from './analytics.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { RecordAnalyticsDto } from './dto/record-analytics.dto';
import { RecordProductDemandDto } from './dto/record-product-demand.dto';

@ApiTags('analytics')
@Controller('analytics')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class AnalyticsController {
  constructor(private readonly analyticsService: AnalyticsService) {}

  @Get('dashboard')
  @ApiOperation({ summary: 'Get dashboard statistics' })
  @ApiResponse({ status: 200, description: 'Dashboard stats retrieved successfully' })
  getDashboardStats() {
    return this.analyticsService.getDashboardStats();
  }

  @Get('channels')
  @ApiOperation({ summary: 'Get channel statistics' })
  @ApiResponse({ status: 200, description: 'Channel stats retrieved successfully' })
  getChannelStats() {
    return this.analyticsService.getChannelStats();
  }

  @Get('popular-queries')
  @ApiOperation({ summary: 'Get popular queries' })
  @ApiResponse({ status: 200, description: 'Popular queries retrieved successfully' })
  getPopularQueries() {
    return this.analyticsService.getPopularQueries();
  }

  @Get('low-demand-products')
  @ApiOperation({ summary: 'Get products with low demand' })
  @ApiResponse({ status: 200, description: 'Low demand products retrieved successfully' })
  getLowDemandProducts() {
    return this.analyticsService.getLowDemandProducts();
  }

  @Get('high-demand-products')
  @ApiOperation({ summary: 'Get products with high demand' })
  @ApiResponse({ status: 200, description: 'High demand products retrieved successfully' })
  getHighDemandProducts() {
    return this.analyticsService.getHighDemandProducts();
  }

  @Post('record')
  @ApiOperation({ summary: 'Record analytics data' })
  @ApiResponse({ status: 201, description: 'Analytics recorded successfully' })
  recordAnalytics(@Body() recordAnalyticsDto: RecordAnalyticsDto) {
    return this.analyticsService.recordAnalytics(recordAnalyticsDto);
  }

  @Post('record-query')
  @ApiOperation({ summary: 'Record popular query' })
  @ApiResponse({ status: 201, description: 'Query recorded successfully' })
  recordPopularQuery(@Body() body: { query: string; category?: string }) {
    return this.analyticsService.recordPopularQuery(body.query, body.category);
  }

  @Post('record-demand')
  @ApiOperation({ summary: 'Record product demand' })
  @ApiResponse({ status: 201, description: 'Product demand recorded successfully' })
  recordProductDemand(@Body() recordProductDemandDto: RecordProductDemandDto) {
    return this.analyticsService.recordProductDemand(
      recordProductDemandDto.productName,
      recordProductDemandDto.demand,
      recordProductDemandDto.percentage,
      recordProductDemandDto.trend,
      recordProductDemandDto.category,
    );
  }
}