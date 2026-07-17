export interface ThreadStep {
  id: string;
  label: string;
  completed: boolean;
}

export interface Thread {
  id: string;
  narrativeTitle: string;
  plainObjective: string;
  whyItMatters: string;
  nextStep: string;
  steps: ThreadStep[];
  completed: boolean;
}

export interface DailyThread {
  id: string;
  title: string;
  objective: string;
  completed: boolean;
}
