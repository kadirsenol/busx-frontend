export interface HealthCheckItem {
    status: string;
    message: string;
    databaseConnected: boolean;
    serverTime: string;
    environment: string;
    machineName: string;
}