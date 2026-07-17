export interface DomainEvent {
  id: string;
  eventType: string;
  targetId: string;
  payload: Record<string, any>;
  timestamp: string;
}
