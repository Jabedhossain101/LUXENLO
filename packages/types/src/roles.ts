export const PLATFORM_ROLES = ['customer', 'super_admin'] as const;
export type PlatformRole = (typeof PLATFORM_ROLES)[number];

export const TENANT_ROLES = ['agent', 'agency_admin'] as const;
export type TenantRole = (typeof TENANT_ROLES)[number];

export const TENANT_STATUSES = ['pending', 'active', 'suspended'] as const;
export type TenantStatus = (typeof TENANT_STATUSES)[number];

/**
 * Represents an authenticated request actor with separated platform-level
 * and tenant-level authorization attributes.
 */
export interface ActorContext {
  userId: string;
  platformRole: PlatformRole;
  tenantMembership?: {
    tenantId: string;
    tenantRole: TenantRole;
  };
}
