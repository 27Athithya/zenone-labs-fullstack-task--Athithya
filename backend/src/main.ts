import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';

async function bootstrap() {
  try {
    const app = await NestFactory.create(AppModule);
    
    const allowedOrigins = process.env.CORS_ORIGINS?.split(',')
      .map(origin => origin.trim())
      .filter(Boolean);

    app.enableCors({
      origin: allowedOrigins ?? ['http://localhost:3000', 'http://localhost:3001'],
      credentials: true,
    });

    // Global validation pipe
    app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
        transform: true,
      }),
    );

    // API prefix
    app.setGlobalPrefix('api');

    const port = Number(process.env.PORT || 3001);
    await app.listen(port, '0.0.0.0');
    
    console.log(`🚀 Application is running on: http://localhost:${port}/api`);
  } catch (error) {
    console.error('Failed to start application:', error.message);
    console.error('Make sure PostgreSQL is running and DATABASE_URL is set correctly');
    process.exit(1);
  }
}
bootstrap();
