import { PlayerProfile } from '../../domain/player';
import { Thread, DailyThread } from '../../domain/thread';
import { WorldNode } from '../../domain/map';
import { ChronicleEntry } from '../../domain/chronicle';
import { WhisperMessage } from '../../domain/kamiya';

export interface ResoneraRepository {
  getPlayerProfile(): PlayerProfile;
  getActiveThread(): Thread;
  getDailyThreads(): DailyThread[];
  getWorldNodes(): WorldNode[];
  getChronicleStream(): ChronicleEntry[];
  getWhisperHistory(): WhisperMessage[];

  completeActiveThreadStep(stepId: string): void;
  attuneThread(notes: string, link: string): void;
  sendWhisper(text: string): void;
  selectChoice(choiceId: string, action: string): void;
  resetAll(): void;
}
