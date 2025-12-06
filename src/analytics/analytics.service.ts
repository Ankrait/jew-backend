import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Analytics, PopularQuery, ProductDemand, DemandType } from '@prisma/client';

@Injectable()
export class AnalyticsService {
  constructor(private prisma: PrismaService) {}

  async getDashboardStats() {
    // Mock data for demonstration
    return {
      totalChats: 247,
      totalUsers: 1423,
      conversionRate: 0.89,
      botAccuracy: 0.95,
    };
  }

  async getChannelStats() {
    // Mock data for demonstration
    return [
      {
        channel: 'Веб-сайт',
        activeSessions: 824,
        conversionRate: 0.87,
        color: 'blue',
      },
      {
        channel: 'Telegram',
        activeSessions: 412,
        conversionRate: 0.92,
        color: 'cyan',
      },
      {
        channel: 'Партнерские сайты',
        activeSessions: 187,
        conversionRate: 0.78,
        color: 'purple',
      },
    ];
  }

  async getPopularQueries() {
    // Mock data for demonstration
    return [
      { query: 'Обручальные кольца', count: 342, percentage: 85 },
      { query: 'Стоимость и цены', count: 289, percentage: 72 },
      { query: 'Размеры украшений', count: 234, percentage: 58 },
      { query: 'Доставка', count: 181, percentage: 45 },
    ];
  }

  async getLowDemandProducts() {
    // Mock data for demonstration
    return [
      {
        productName: 'Браслеты из серебра',
        monthlyRequests: 45,
        trend: -34,
        percentage: 15,
      },
      {
        productName: 'Украшения в стиле минимализм',
        monthlyRequests: 67,
        trend: -28,
        percentage: 22,
      },
      {
        productName: 'Перстни с гравировкой',
        monthlyRequests: 32,
        trend: -41,
        percentage: 11,
      },
      {
        productName: 'Броши винтажные',
        monthlyRequests: 18,
        trend: -52,
        percentage: 8,
      },
    ];
  }

  async getHighDemandProducts() {
    // Mock data for demonstration
    return [
      {
        productName: 'Кольца с опалом',
        predictedRequests: 450,
        trend: 127,
        percentage: 85,
        trendText: 'молодежь и экологичные материалы',
      },
      {
        productName: 'Украшения из золота 585 пробы',
        predictedRequests: 380,
        trend: 89,
        percentage: 72,
        trendText: 'популярная цена и качество',
      },
      {
        productName: 'Серьги-люстры',
        predictedRequests: 290,
        trend: 156,
        percentage: 95,
        trendText: 'вечерний стиль и праздничные события',
      },
      {
        productName: 'Кольца с морганитом',
        predictedRequests: 210,
        trend: 143,
        percentage: 78,
        trendText: 'розовое золото и нежные камни',
      },
    ];
  }

  async recordAnalytics(data: {
    totalChats?: number;
    activeChats?: number;
    totalUsers?: number;
    conversionRate?: number;
  }): Promise<Analytics> {
    return this.prisma.analytics.create({
      data: {
        ...data,
        date: new Date(),
      },
    });
  }

  async recordPopularQuery(query: string, category?: string): Promise<PopularQuery> {
    const existing = await this.prisma.popularQuery.findFirst({
      where: { query },
    });

    if (existing) {
      return this.prisma.popularQuery.update({
        where: { id: existing.id },
        data: { count: existing.count + 1 },
      });
    }

    return this.prisma.popularQuery.create({
      data: {
        query,
        count: 1,
        category,
      },
    });
  }

  async recordProductDemand(
    productName: string,
    demand: DemandType,
    percentage: number,
    trend: number,
    category?: string,
  ): Promise<ProductDemand> {
    const existing = await this.prisma.productDemand.findFirst({
      where: { productName },
    });

    if (existing) {
      return this.prisma.productDemand.update({
        where: { id: existing.id },
        data: { demand, percentage, trend, category },
      });
    }

    return this.prisma.productDemand.create({
      data: {
        productName,
        demand,
        percentage,
        trend,
        category,
      },
    });
  }
}