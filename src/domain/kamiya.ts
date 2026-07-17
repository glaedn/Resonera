export interface WhisperChoice {
  id: string;
  label: string;
  action: string;
}

export interface WhisperMessage {
  id: string;
  sender: 'player' | 'kamiya' | 'system';
  role?: string;
  text: string;
  choices?: WhisperChoice[];
}
