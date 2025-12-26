import { Logger } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { SearchModule } from './search.module';
import { applyToMicroserviceLayer } from '@app/rpc';

async function bootstrap() {
  process.title = 'search';
  const logger = new Logger('SearchBootStrap');
  // const port = Number(process.env.SEARCH_TCP_PORT ?? 4012);
  const rmqUrl = process.env.RABBITMQ_URL ?? 'amqp://localhost:5672';
  const queue = process.env.SEARCH_QUEUE ?? 'search_queue';
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(
    SearchModule,
    {
      transport: Transport.RMQ,
      options: {
        urls: [rmqUrl],
        queue,
        queueOptions: {
          durable: false,
        },
      },
    },
  );
  applyToMicroserviceLayer(app);
  app.enableShutdownHooks();
  await app.listen();

  logger.log(`search rmq is listening ${queue} via ${rmqUrl}`);
}

bootstrap();
