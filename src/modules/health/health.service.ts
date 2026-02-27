import type { HealthResponse } from './health.schema.js';

export const getHealthStatus = (): HealthResponse => {
  return {
    status: 'ok',
    uptime: process.uptime(),
    timestamp: new Date().toISOString()
  };
};
