import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';

async function bootstrap() {
  try {
    const app = await NestFactory.create(AppModule);
    
    // Enable CORS
    app.enableCors({
      origin: ['http://localhost:3000', 'http://localhost:3001'],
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

    const port = process.env.PORT || 3001;
    await app.listen(port);
    
    console.log(`🚀 Application is running on: http://localhost:${port}/api`);
  } catch (error) {
    console.error('Failed to start application:', error.message);
    console.error('Make sure PostgreSQL is running and DATABASE_URL is set correctly');
    process.exit(1);
  }
}
bootstrap();
