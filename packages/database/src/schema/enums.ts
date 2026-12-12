import { PLATFORM_ROLES, TENANT_ROLES, TENANT_STATUSES } from '@luxenlo/types';
import { pgEnum } from 'drizzle-orm/pg-core';

export const platformRoleEnum = pgEnum('platform_role', [...PLATFORM_ROLES]);
export const tenantRoleEnum = pgEnum('tenant_role', [...TENANT_ROLES]);
export const tenantStatusEnum = pgEnum('tenant_status', [...TENANT_STATUSES]);
