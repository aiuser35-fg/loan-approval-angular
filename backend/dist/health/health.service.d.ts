export interface HealthStatus {
    readonly status: string;
    readonly service: string;
    readonly uptime: number;
}
export declare class HealthService {
    private readonly logger;
    getHealth(): HealthStatus;
}
