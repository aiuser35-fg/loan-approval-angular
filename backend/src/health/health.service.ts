import { Injectable, Logger } from '@nestjs/common';

export interface HealthStatus {
  readonly status: string;
  readonly service: string;
  readonly uptime: number;
}

@Injectable()
export class HealthService {
  private readonly logger = new Logger(HealthService.name);

  /**
   * Returns the health status of the application.
   * @returns HealthStatus object with status, service name, and uptime
   */
  getHealth(): HealthStatus {
    this.logger.log('Health check requested');
    return {
      status: 'ok',
      service: 'loan-approval-angular',
      uptime: Math.floor(process.uptime()),
    };
  }
}
