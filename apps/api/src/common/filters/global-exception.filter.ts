import type { ApiErrorDetail, ApiErrorResponse } from '@luxenlo/types';
import {
  type ArgumentsHost,
  Catch,
  type ExceptionFilter,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import type { FastifyReply, FastifyRequest } from 'fastify';
import { ZodError } from 'zod';

interface StructuredHttpErrorBody {
  code?: string;
  message?: string | string[];
  details?: ApiErrorDetail[];
}

function mapStatusToErrorCode(statusCode: number): string {
  switch (statusCode) {
    case HttpStatus.BAD_REQUEST:
      return 'BAD_REQUEST';
    case HttpStatus.UNAUTHORIZED:
      return 'UNAUTHORIZED';
    case HttpStatus.FORBIDDEN:
      return 'FORBIDDEN';
    case HttpStatus.NOT_FOUND:
      return 'NOT_FOUND';
    case HttpStatus.CONFLICT:
      return 'CONFLICT';
    case HttpStatus.UNPROCESSABLE_ENTITY:
      return 'UNPROCESSABLE_ENTITY';
    case HttpStatus.TOO_MANY_REQUESTS:
      return 'RATE_LIMIT_EXCEEDED';
    case HttpStatus.SERVICE_UNAVAILABLE:
      return 'SERVICE_UNAVAILABLE';
    default:
      return statusCode >= 500 ? 'INTERNAL_SERVER_ERROR' : 'HTTP_ERROR';
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

@Catch()
export class GlobalExceptionFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const ctx = host.switchToHttp();
    const request = ctx.getRequest<FastifyRequest>();
    const reply = ctx.getResponse<FastifyReply>();

    const requestId = request.id;
    const timestamp = new Date().toISOString();
    const path = request.url;

    let statusCode = HttpStatus.INTERNAL_SERVER_ERROR;
    let code = 'INTERNAL_SERVER_ERROR';
    let message = 'An unexpected error occurred';
    let details: ApiErrorDetail[] | undefined;

    if (exception instanceof ZodError) {
      statusCode = HttpStatus.BAD_REQUEST;
      code = 'VALIDATION_ERROR';
      message = 'Request validation failed';
      details = exception.issues.map((issue) => ({
        field: issue.path.length > 0 ? issue.path.join('.') : undefined,
        message: issue.message,
        code: issue.code,
      }));
    } else if (exception instanceof HttpException) {
      statusCode = exception.getStatus();
      const response = exception.getResponse();

      if (typeof response === 'string') {
        code = mapStatusToErrorCode(statusCode);
        message = response;
      } else if (isRecord(response)) {
        const body = response as StructuredHttpErrorBody;
        code = typeof body.code === 'string' ? body.code : mapStatusToErrorCode(statusCode);

        if (Array.isArray(body.message)) {
          message = 'Request validation failed';
          details = body.message.map((entry) => ({ message: entry }));
        } else if (typeof body.message === 'string') {
          message = body.message;
        } else {
          message = exception.message;
        }

        if (Array.isArray(body.details)) {
          details = body.details;
        }
      } else {
        code = mapStatusToErrorCode(statusCode);
        message = exception.message;
      }
    } else {
      request.log.error(
        {
          err: exception,
          requestId,
          method: request.method,
          path,
        },
        'Unhandled exception while processing request',
      );
    }

    if (statusCode >= 500 && exception instanceof HttpException) {
      request.log.warn(
        {
          statusCode,
          code,
          requestId,
          method: request.method,
          path,
        },
        message,
      );
    }

    const errorResponse: ApiErrorResponse = {
      error: {
        code,
        message,
        ...(details ? { details } : {}),
      },
      meta: {
        requestId,
        timestamp,
        path,
      },
    };

    void reply.status(statusCode).send(errorResponse);
  }
}
