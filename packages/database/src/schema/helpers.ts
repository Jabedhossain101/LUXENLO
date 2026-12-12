import { timestamp, uuid } from 'drizzle-orm/pg-core';

/**
 * Reusable UUID primary key column helper for tenant-aware domain tables.
 */
export const uuidPrimaryKey = () => uuid('id').defaultRandom().primaryKey();

/**
 * Standard UTC timestamp columns for all persistent entities.
 */
export const timestamps = {
  createdAt: timestamp('created_at', { withTimezone: true, mode: 'date' }).defaultNow().notNull(),
  updatedAt: timestamp('updated_at', { withTimezone: true, mode: 'date' })
    .defaultNow()
    .notNull()
    .$onUpdate(() => new Date()),
};
