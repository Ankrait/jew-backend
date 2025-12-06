import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Валидация
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,
    transform: true,
    forbidNonWhitelisted: true,
  }));

  // CORS
  app.enableCors({
    origin: 'http://localhost:5173', // Адрес фронтенда
    credentials: true,
  });

  // Swagger документация
  const config = new DocumentBuilder()
    .setTitle('JewelBot API')
    .setDescription('API для珠宝 бота консультанта')
    .setVersion('1.0')
    .addTag('auth')
    .addTag('chats')
    .addTag('messages')
    .addTag('analytics')
    .addBearerAuth()
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);

  await app.listen(3000);
  console.log('Application is running on: http://localhost:3000');
}
bootstrap();