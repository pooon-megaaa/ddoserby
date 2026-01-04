import { z } from 'zod';
import { insertLogSchema, networkLogs } from './schema';

export const errorSchemas = {
  validation: z.object({
    message: z.string(),
    field: z.string().optional(),
  }),
  notFound: z.object({
    message: z.string(),
  }),
  internal: z.object({
    message: z.string(),
  }),
};

export const api = {
  vpn: {
    status: {
      method: 'GET' as const,
      path: '/api/vpn/status',
      responses: {
        200: z.object({
          connected: z.boolean(),
          ip: z.string(),
          location: z.string(),
          encrypted: z.boolean(),
        }),
      },
    },
    toggle: {
      method: 'POST' as const,
      path: '/api/vpn/toggle',
      input: z.object({
        location: z.string(),
      }),
      responses: {
        200: z.object({
          connected: z.boolean(),
          ip: z.string(),
          location: z.string(),
          encrypted: z.boolean(),
        }),
      },
    },
  },
  wifi: {
    stats: {
      method: 'GET' as const,
      path: '/api/wifi/stats',
      responses: {
        200: z.object({
          ssid: z.string(),
          signalStrength: z.number(),
          channel: z.number(),
          noise: z.number(),
          isOptimized: z.boolean(),
        }),
      },
    },
    optimize: {
      method: 'POST' as const,
      path: '/api/wifi/optimize',
      input: z.object({}),
      responses: {
        200: z.object({
          success: z.boolean(),
          message: z.string(),
          newChannel: z.number(),
        }),
      },
    },
  },
  stresser: {
    status: {
      method: 'GET' as const,
      path: '/api/stresser/status',
      responses: {
        200: z.object({
          active: z.boolean(),
          target: z.string(),
          packetsSent: z.number(),
          bandwidth: z.number(),
        }),
      },
    },
    toggle: {
      method: 'POST' as const,
      path: '/api/stresser/toggle',
      input: z.object({
        target: z.string(),
        method: z.enum(['TCP', 'UDP', 'HTTP', 'L7-BYPASS', 'DNS-AMP']),
        intensity: z.number().min(1).max(100).default(50),
      }),
      responses: {
        200: z.object({
          active: z.boolean(),
          target: z.string(),
          message: z.string(),
        }),
      },
    },
  },
  logs: {
    list: {
      method: 'GET' as const,
      path: '/api/logs',
      responses: {
        200: z.array(z.custom<typeof networkLogs.$inferSelect>()),
      },
    },
  },
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}
