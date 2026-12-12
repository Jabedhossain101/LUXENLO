export type QueueName =
  'notifications' | 'media-processing' | 'analytics-aggregation' | 'audit-archival';

export interface QueueDefinition {
  name: QueueName;
  description: string;
  implemented: false;
  targetPhase: string;
}
