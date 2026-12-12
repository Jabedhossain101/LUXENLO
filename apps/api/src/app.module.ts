import type { ApiEnv } from '@luxenlo/validation';
import { type DynamicModule, Global, Module } from '@nestjs/common';
import { APP_FILTER, APP_INTERCEPTOR } from '@nestjs/core';
import { GlobalExceptionFilter } from './common/filters/global-exception.filter';
import { ResponseEnvelopeInterceptor } from './common/interceptors/response-envelope.interceptor';
import { API_ENV } from './config/env';
import { HealthModule } from './modules/health/health.module';

@Global()
@Module({})
export class AppModule {
  static forRoot(env: ApiEnv): DynamicModule {
    return {
      module: AppModule,
      imports: [HealthModule],
      providers: [
        {
          provide: API_ENV,
          useValue: env,
        },
        {
          provide: APP_FILTER,
          useClass: GlobalExceptionFilter,
        },
        {
          provide: APP_INTERCEPTOR,
          useClass: ResponseEnvelopeInterceptor,
        },
      ],
      exports: [API_ENV],
    };
  }
}
