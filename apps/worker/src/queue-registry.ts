import type { QueueDefinition } from '@luxenlo/types';

/**
 * Planned BullMQ queue topologies.
 * None of these processors are active in Phase 01; they are registered here
 * to document the worker boundary cleanly without claiming premature completion.
 */
export const PLANNED_QUEUES: readonly QueueDefinition[] = [
  {
    name: 'notifications',
    description: 'Transactional email (Resend) and in-app notification dispatch',
    implemented: false,
    targetPhase: 'Phase 06',
  },
  {
    name: 'media-processing',
    description: 'Property photography optimization and S3 derivative generation',
    implemented: false,
    targetPhase: 'Phase 04',
  },
  {
    name: 'analytics-aggregation',
    description: 'Scheduled tenant engagement and pipeline rollups',
    implemented: false,
    targetPhase: 'Phase 08',
  },
  {
    name: 'audit-archival',
    description: 'Periodic archival of immutable audit trail records',
    implemented: false,
    targetPhase: 'Phase 09',
  },
];
