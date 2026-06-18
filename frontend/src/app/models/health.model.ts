export interface HealthStatus {
  readonly status: string;
  readonly service: string;
  readonly uptime: number;
}
