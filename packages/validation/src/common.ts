import { z } from 'zod';

export const uuidSchema = z.uuid('Expected a valid UUID');

export const slugSchema = z
  .string()
  .trim()
  .min(2)
  .max(120)
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Slug must be lowercase alphanumeric with hyphens');

export const paginationQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
});

export const healthQuerySchema = z.object({
  verbose: z
    .enum(['true', 'false'])
    .optional()
    .transform((value) => value === 'true'),
});

export type PaginationQuery = z.infer<typeof paginationQuerySchema>;
export type HealthQuery = z.infer<typeof healthQuerySchema>;
