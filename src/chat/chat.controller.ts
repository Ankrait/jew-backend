import { Controller, Get, Post, Body, Param, Put, UseGuards } from '@nestjs/common';
import { ChatService } from './chat.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { CreateMessageDto } from './dto/create-message.dto';
import { CreateChatSessionDto } from './dto/create-chat-session.dto';
import { UpdateChatSessionDto } from './dto/update-chat-session.dto';

@ApiTags('chats')
@Controller('chats')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class ChatController {
  constructor(private readonly chatService: ChatService) {}

  @Post('sessions')
  @ApiOperation({ summary: 'Create new chat session' })
  @ApiResponse({ status: 201, description: 'Chat session created successfully' })
  createChatSession(@Body() createChatSessionDto: CreateChatSessionDto) {
    return this.chatService.createChatSession(createChatSessionDto);
  }

  @Get('sessions')
  @ApiOperation({ summary: 'Get all chat sessions' })
  @ApiResponse({ status: 200, description: 'Chat sessions retrieved successfully' })
  getChatSessions() {
    return this.chatService.getChatSessions();
  }

  @Get('sessions/:id')
  @ApiOperation({ summary: 'Get chat session by ID' })
  @ApiResponse({ status: 200, description: 'Chat session retrieved successfully' })
  getChatSession(@Param('id') id: string) {
    return this.chatService.getChatSession(id);
  }

  @Post('messages')
  @ApiOperation({ summary: 'Create new message' })
  @ApiResponse({ status: 201, description: 'Message created successfully' })
  createMessage(@Body() createMessageDto: CreateMessageDto) {
    return this.chatService.createMessage(createMessageDto);
  }

  @Get('sessions/:id/messages')
  @ApiOperation({ summary: 'Get messages by session ID' })
  @ApiResponse({ status: 200, description: 'Messages retrieved successfully' })
  getMessagesBySession(@Param('id') sessionId: string) {
    return this.chatService.getMessagesBySession(sessionId);
  }

  @Put('sessions/:id')
  @ApiOperation({ summary: 'Update chat session status' })
  @ApiResponse({ status: 200, description: 'Chat session updated successfully' })
  updateChatSession(
    @Param('id') id: string,
    @Body() updateChatSessionDto: UpdateChatSessionDto,
  ) {
    return this.chatService.updateChatSessionStatus(id, updateChatSessionDto.status);
  }

  @Get('stats')
  @ApiOperation({ summary: 'Get chat statistics' })
  @ApiResponse({ status: 200, description: 'Statistics retrieved successfully' })
  async getStats() {
    const activeChats = await this.chatService.getActiveChatsCount();
    const totalUsers = await this.chatService.getTotalUsersCount();

    return {
      activeChats,
      totalUsers,
      conversionRate: 0.89, // Mock data
      totalChats: 247, // Mock data
    };
  }
}