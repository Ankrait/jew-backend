import {
	WebSocketGateway,
	SubscribeMessage,
	WebSocketServer,
	OnGatewayInit,
	OnGatewayConnection,
	OnGatewayDisconnect,
} from '@nestjs/websockets';
import { Logger } from '@nestjs/common';
import { Server, Socket } from 'socket.io';
import { ChatService } from './chat.service';
import { CreateMessageDto } from './dto/create-message.dto';
import { SenderType } from '@prisma/client';

@WebSocketGateway({
	cors: {
		origin: 'http://localhost:5173',
		methods: ['GET', 'POST'],
		credentials: true,
	},
})
export class ChatGateway
	implements OnGatewayInit, OnGatewayConnection, OnGatewayDisconnect
{
	@WebSocketServer() server: Server;
	private logger: Logger = new Logger('ChatGateway');

	constructor(private chatService: ChatService) {}

	afterInit(server: Server) {
		this.logger.log('WebSocket Gateway initialized');
	}

	handleConnection(client: Socket, ...args: any[]) {
		this.logger.log(`Client connected: ${client.id}`);
	}

	handleDisconnect(client: Socket) {
		this.logger.log(`Client disconnected: ${client.id}`);
	}

	@SubscribeMessage('joinChat')
	handleJoinChat(client: Socket, sessionId: string) {
		client.join(sessionId);
		client.emit('joinedChat', sessionId);
	}

	@SubscribeMessage('leaveChat')
	handleLeaveChat(client: Socket, sessionId: string) {
		client.leave(sessionId);
		client.emit('leftChat', sessionId);
	}

	@SubscribeMessage('sendMessage')
	async handleMessage(client: Socket, payload: CreateMessageDto) {
		try {
			// Сохраняем сообщение пользователя
			const userMessage = await this.chatService.createMessage(payload);

			// Отправляем сообщение всем в комнате
			this.server.to(payload.sessionId).emit('newMessage', userMessage);

			// Если сообщение от пользователя, генерируем ответ бота
			if (payload.sender === SenderType.USER) {
				setTimeout(async () => {
					const botResponseText = await this.chatService.generateBotResponse(
						payload.text
					);
					const botMessage = await this.chatService.createMessage({
						text: botResponseText,
						sender: SenderType.BOT,
						sessionId: payload.sessionId,
					});

					this.server.to(payload.sessionId).emit('newMessage', botMessage);
				}, 1000);
			}
		} catch (error) {
			this.logger.error(`Error handling message: ${error.message}`);
			client.emit('error', { message: 'Failed to send message' });
		}
	}

	@SubscribeMessage('typing')
	handleTyping(client: Socket, payload: { sessionId: string; isTyping: boolean }) {
		client.broadcast.to(payload.sessionId).emit('userTyping', {
			userId: client.id,
			isTyping: payload.isTyping,
		});
	}
}
