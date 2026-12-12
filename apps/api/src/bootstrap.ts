import { randomUUID } from 'node:crypto';
import type { IncomingMessage } from 'node:http';
import fastifyCors from '@fastify/cors';
import fastifyHelmet from '@fastify/helmet';
import type { ApiEnv } from '@luxenlo/validation';
import { VersioningType } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { FastifyAdapter, type NestFastifyApplication } from '@nestjs/platform-fastify';
import { AppModule } from './app.module';
import { REQUEST_ID_HEADER } from './common/constants/request.constants';
import { loadApiEnv } from './config/env';

function resolveRequestId(rawHeader: string | string[] | undefined): string {
  const candidate = Array.isArray(rawHeader) ? rawHeader[0] : rawHeader;
  if (typeof candidate === 'string' && /^[a-zA-Z0-9._-]{1,128}$/.test(candidate)) {
    return candidate;
  }
  return randomUUID();
}

function buildLoggerConfig(env: ApiEnv) {
  if (env.NODE_ENV === 'development') {
    return {
      level: env.API_LOG_LEVEL,
      transport: {
        target: 'pino-pretty',
        options: {
          colorize: true,
          translateTime: 'SYS:standard',
          ignore: 'pid,hostname',
        },
      },
    };
  }

  return {
    level: env.API_LOG_LEVEL,
  };
}

export async function createApp(
  envOverrides?: Record<string, string | undefined>,
): Promise<NestFastifyApplication> {
  const env = loadApiEnv(envOverrides);

  const fastifyAdapter = new FastifyAdapter({
    logger: env.NODE_ENV === 'test' ? false : buildLoggerConfig(env),
    genReqId: (req: IncomingMessage) => resolveRequestId(req.headers[REQUEST_ID_HEADER]),
  });

  const app = await NestFactory.create<NestFastifyApplication>(
    AppModule.forRoot(env),
    fastifyAdapter,
    {
      logger: env.NODE_ENV === 'test' ? false : ['error', 'warn', 'log'],
    },
  );

  const fastifyInstance = app.getHttpAdapter().getInstance();

  fastifyInstance.addHook('onSend', async (request, reply, payload) => {
    reply.header(REQUEST_ID_HEADER, request.id);
    return payload;
  });

  await app.register(fastifyHelmet, {
    contentSecurityPolicy: env.NODE_ENV === 'production' ? undefined : false,
  });

  const allowedOrigins = new Set(env.CORS_ORIGINS);
  await app.register(fastifyCors, {
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.has(origin)) {
        callback(null, true);
        return;
      }
      callback(null, false);
    },
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'X-Request-ID'],
    credentials: true,
  });

  app.setGlobalPrefix('api');
  app.enableVersioning({
    type: VersioningType.URI,
    defaultVersion: '1',
  });

  if (env.NODE_ENV !== 'test') {
    app.enableShutdownHooks();
  }

  await app.init();
  await fastifyInstance.ready();

  return app;
}
