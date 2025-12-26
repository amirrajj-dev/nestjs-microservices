import { Logger } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { MediaModule } from './media.module';
import { applyToMicroserviceLayer } from '@app/rpc';

async function bootstrap() {
  const logger = new Logger('MediaBootStrap');
  process.title = 'media';
  // const port = Number(process.env.MEDIA_TCP_PORT ?? 4013);
  const rmqUrl = process.env.RABBITMQ_URL ?? 'amqp://localhost:5672';
  const queue = process.env.MEDIA_QUEUE ?? 'media_queue';
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(
    MediaModule,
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

  logger.log(`media rmq listening on queue ${queue} via ${rmqUrl}`);
}

bootstrap();
