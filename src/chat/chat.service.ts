import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { ChatSession, Message, SenderType, SessionStatus } from '@prisma/client';
import { CreateMessageDto } from './dto/create-message.dto';
import { CreateChatSessionDto } from './dto/create-chat-session.dto';

@Injectable()
export class ChatService {
  constructor(private prisma: PrismaService) {}

  async createChatSession(createChatSessionDto: CreateChatSessionDto): Promise<ChatSession> {
    return this.prisma.chatSession.create({
      data: {
        clientId: createChatSessionDto.clientId,
        clientName: createChatSessionDto.clientName,
        status: SessionStatus.ACTIVE,
      },
    });
  }

  async getChatSessions(): Promise<ChatSession[]> {
    return this.prisma.chatSession.findMany({
      include: {
        messages: {
          orderBy: {
            createdAt: 'desc',
          },
          take: 1,
        },
      },
      orderBy: {
        updatedAt: 'desc',
      },
    });
  }

  async getChatSession(id: string): Promise<ChatSession | null> {
    return this.prisma.chatSession.findUnique({
      where: { id },
      include: {
        messages: {
          orderBy: {
            createdAt: 'asc',
          },
        },
      },
    });
  }

  async createMessage(createMessageDto: CreateMessageDto): Promise<Message> {
    // Сначала создаем сообщение
    const message = await this.prisma.message.create({
      data: {
        text: createMessageDto.text,
        sender: createMessageDto.sender,
        sessionId: createMessageDto.sessionId,
      },
    });

    // Обновляем время обновления сессии
    await this.prisma.chatSession.update({
      where: { id: createMessageDto.sessionId },
      data: { updatedAt: new Date() },
    });

    return message;
  }

  async getMessagesBySession(sessionId: string): Promise<Message[]> {
    return this.prisma.message.findMany({
      where: { sessionId },
      orderBy: {
        createdAt: 'asc',
      },
    });
  }

  async updateChatSessionStatus(
    id: string,
    status: SessionStatus,
  ): Promise<ChatSession> {
    return this.prisma.chatSession.update({
      where: { id },
      data: { status },
    });
  }

  async getActiveChatsCount(): Promise<number> {
    return this.prisma.chatSession.count({
      where: {
        status: SessionStatus.ACTIVE,
      },
    });
  }

  async getTotalUsersCount(): Promise<number> {
    return this.prisma.user.count();
  }

  async generateBotResponse(userMessage: string): Promise<string> {
    const lowerMessage = userMessage.toLowerCase();

    if (lowerMessage.includes('кольц') || lowerMessage.includes('помолв')) {
      return 'У нас есть прекрасная коллекция помолвочных и обручальных колец. Какой бюджет вы рассматриваете? Предпочитаете белое или желтое золото?';
    } else if (lowerMessage.includes('цена') || lowerMessage.includes('стоимость')) {
      return 'Наши цены варьируются в зависимости от материала и сложности работы. Изделия из золота 585 пробы начинаются от 30 000 руб. Могу предложить несколько вариантов в вашем бюджете!';
    } else if (lowerMessage.includes('размер')) {
      return 'Мы предлагаем бесплатную услугу определения размера в нашем салоне. Также можете воспользоваться нашей таблицей размеров на сайте. Хотите записаться на примерку?';
    } else if (lowerMessage.includes('доставка')) {
      return 'Мы осуществляем доставку по всей России. По Москве - бесплатно при заказе от 50 000 руб. Доставка курьером занимает 1-2 дня.';
    } else {
      return 'Спасибо за ваш вопрос! Наш специалист свяжется с вами для более детальной консультации. Можете оставить ваш номер телефона или email?';
    }
  }
}