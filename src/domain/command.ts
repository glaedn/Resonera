export interface CommandProposal {
  commandType: string;
  targetId: string;
  summary: string;
  requiresConfirmation: boolean;
  changes: string[];
  idempotencyKey?: string;
}
