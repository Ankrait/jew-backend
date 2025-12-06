import { IsOptional, IsNumber, Min, Max } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class RecordAnalyticsDto {
  @ApiPropertyOptional({ example: 247 })
  @IsOptional()
  @IsNumber()
  totalChats?: number;

  @ApiPropertyOptional({ example: 89 })
  @IsOptional()
  @IsNumber()
  activeChats?: number;

  @ApiPropertyOptional({ example: 1423 })
  @IsOptional()
  @IsNumber()
  totalUsers?: number;

  @ApiPropertyOptional({ example: 0.89 })
  @IsOptional()
  @IsNumber()
  @Min(0)
  @Max(1)
  conversionRate?: number;
}