import { IsString, IsEnum } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { SenderType } from '@prisma/client';

export class CreateMessageDto {
  @ApiProperty({ example: 'Hello, I need help with rings' })
  @IsString()
  text: string;

  @ApiProperty({ enum: SenderType })
  @IsEnum(SenderType)
  sender: SenderType;

  @ApiProperty({ example: 'session-123' })
  @IsString()
  sessionId: string;
}