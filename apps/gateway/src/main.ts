import { NestFactory } from '@nestjs/core';
import { GatewayModule } from './gateway.module';
import { Logger } from '@nestjs/common';

async function bootstrap() {
  process.title = 'gateway';
  const logger = new Logger('GatewayBootStrap');
  const app = await NestFactory.create(GatewayModule);
  app.enableShutdownHooks(); // Graceful Shutdown
  const PORT = Number(process.env.GATEWAY_PORT ?? 4000);
  await app.listen(PORT);
  logger.log(`gateway running on port ${PORT}`);
}

bootstrap();
