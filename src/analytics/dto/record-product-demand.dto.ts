import { IsString, IsEnum, IsNumber, Min, Max, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { DemandType } from '@prisma/client';

export class RecordProductDemandDto {
  @ApiProperty({ example: 'Кольца с опалом' })
  @IsString()
  productName: string;

  @ApiProperty({ enum: DemandType })
  @IsEnum(DemandType)
  demand: DemandType;

  @ApiProperty({ example: 0.85 })
  @IsNumber()
  @Min(0)
  @Max(1)
  percentage: number;

  @ApiProperty({ example: 127 })
  @IsNumber()
  trend: number;

  @ApiProperty({ example: 'Ювелирные изделия', required: false })
  @IsOptional()
  @IsString()
  category?: string;
}