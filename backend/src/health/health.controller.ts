import { Controller, Get } from '@nestjs/common';
import type { HealthStatus } from './health.service';
import { HealthService } from './health.service';

@Controller('api/health')
export class HealthController {
  constructor(private readonly healthService: HealthService) {}

  /**
   * Returns the health status of the service.
   * @returns HealthStatus object with status, service name, and uptime
   */
  @Get()
  getHealth(): HealthStatus {
    return this.healthService.getHealth();
  }
}
