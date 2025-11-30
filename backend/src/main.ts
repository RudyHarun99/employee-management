import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import cookieParser from 'cookie-parser';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.use(cookieParser());

  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,
    forbidNonWhitelisted: true,
  }));

  app.enableCors({
    origin: 'http://localhost:3001', // alamat frontend
    credentials: true,               // wajib untuk cookie
  });

  await app.listen(process.env.PORT || 3000);
  console.log('Server running on http://localhost:3000');
}
bootstrap();
