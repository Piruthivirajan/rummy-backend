import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  console.log("test");
  app.enableCors({
    origin: ['*'],
    credentials: true,
  });
  await app.listen(80, '0.0.0.0');
}
bootstrap();
