import type { HealthCheckPayload } from '@luxenlo/types';
import { Controller, Get } from '@nestjs/common';
import { HealthService, type ReadinessPayload } from './health.service';

@Controller({ path: 'health', version: '1' })
export class HealthController {
  constructor(private readonly healthService: HealthService) {}

  @Get()
  getLiveness(): Promise<HealthCheckPayload> {
    return this.healthService.getLiveness();
  }

  @Get('ready')
  getReadiness(): Promise<ReadinessPayload> {
    return this.healthService.getReadiness();
  }
}
