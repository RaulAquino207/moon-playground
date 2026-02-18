import { NestFactory } from '@nestjs/core';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { AppModule } from './app.module';
import { Logger } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors({
    origin: ['http://localhost:4200'],
  });

  const config = new DocumentBuilder()
    .setTitle('SSE example')
    .setDescription('The SSE API description')
    .setVersion('1.0')
    .addTag('sse')
    .build();

  const documentFactory = () => SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('documentation', app, documentFactory);

  await app.listen(process.env.PORT ?? 3000);

  Logger.log(`Swagger documentation is available on: ${await app.getUrl()}/documentation`);
}
bootstrap();
