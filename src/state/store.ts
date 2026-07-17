import { create } from 'zustand';
import { DomainEvent } from '../domain/event';

export interface ChronicleEntry {
  id: string;
  title: string;
  text: string;
  timestamp: string;
  tone: string;
}

export interface ThreadStep {
  id: string;
  label: string;
  completed: boolean;
}

export interface MapNode {
  id: string;
  name: string;
  type: 'sanctuary' | 'gateway' | 'node' | 'resource';
  status: 'locked' | 'unlocked' | 'completed';
  x: number;
  y: number;
  description: string;
}

export interface WhisperMessage {
  id: string;
  sender: 'player' | 'kamiya' | 'system';
  role?: string;
  text: string;
  choices?: { id: string; label: string; action: string }[];
}

export interface AppState {
  player: {
    name: string;
    title: string;
    role: string;
    avatar: string;
    attributes: {
      wisdom: number;
      empathy: number;
      courage: number;
      focus: number;
      ingenuity: number;
      voice: number;
      insight: number;
      roots: number;
      heart: number;
    };
  };
  resources: {
    harmonics: number;
    insight: number;
    essence: number;
    resonance: number;
  };
  activeThread: {
    id: string;
    narrativeTitle: string;
    plainObjective: string;
    whyItMatters: string;
    nextStep: string;
    steps: ThreadStep[];
    completed: boolean;
    status: 'active' | 'under_review' | 'completed';
  };
  todayThreads: {
    id: string;
    title: string;
    objective: string;
    completed: boolean;
  }[];
  mapNodes: MapNode[];
  chronicle: ChronicleEntry[];
  whisperHistory: WhisperMessage[];
  showPlainGraph: boolean;
  quietHome: boolean;
  // Mutations
  togglePlainGraph: () => void;
  toggleQuietHome: () => void;
  completeActiveThreadStep: (stepId: string) => void;
  attuneThread: (notes: string, link: string) => void;
  applyDomainEvent: (event: DomainEvent) => void;
  sendWhisper: (text: string) => void;
  selectChoice: (choiceId: string, action: string) => void;
  resetAll: () => void;
}

const initialAppState = {
  player: {
    name: 'Cami',
    title: 'Silver Attuner',
    role: 'Weaver of Shared Intentions',
    avatar: '✨',
    attributes: {
      wisdom: 14,
      empathy: 18,
      courage: 12,
      focus: 16,
      ingenuity: 15,
      voice: 11,
      insight: 13,
      roots: 10,
      heart: 17,
    },
  },
  resources: {
    harmonics: 320,
    insight: 45,
    essence: 120,
    resonance: 75,
  },
  activeThread: {
    id: 'thread_001',
    narrativeTitle: 'Aligning the Luminous Whispers',
    plainObjective: 'Synthesize research from stakeholder interviews and invite team members',
    whyItMatters: 'Establishes our core roadmap in full alignment with civic and technical goals.',
    nextStep: 'Compile the synthesis document and submit proof to Kamiya.',
    steps: [
      { id: 'step_1', label: 'Gather interview recordings', completed: true },
      { id: 'step_2', label: 'Outline common developer pain points', completed: true },
      { id: 'step_3', label: 'Upload final markdown summary and share link', completed: false },
    ],
    completed: false,
    status: 'active' as const,
  },
  todayThreads: [
    { id: 'today_1', title: 'Attune Workspace', objective: 'Organize files and clean desktop', completed: false },
    { id: 'today_2', title: 'Anchor Daily Intentions', objective: 'Write down 3 focus areas in the journal', completed: true },
  ],
  mapNodes: [
    { id: 'node_1', name: 'Valley of Intention', type: 'sanctuary' as const, status: 'completed' as const, x: 20, y: 70, description: 'Where goals take structured shape.' },
    { id: 'node_2', name: 'Echo Gateway', type: 'gateway' as const, status: 'unlocked' as const, x: 45, y: 50, description: 'Prerequisite checkpoint for collective coordination.' },
    { id: 'node_3', name: 'Whispering Sanctum', type: 'sanctuary' as const, status: 'locked' as const, x: 75, y: 35, description: 'The core locus of Kamiya wisdom.' },
    { id: 'node_4', name: 'Essence Well', type: 'resource' as const, status: 'unlocked' as const, x: 30, y: 30, description: 'A node abundant in raw creative spark.' },
  ],
  chronicle: [
    { id: 'chr_1', title: 'Valley of Intention Attuned', text: 'Cami successfully anchored the first endeavor roadmap, aligning technical architecture with local civic values.', timestamp: 'Yesterday', tone: 'growth' },
    { id: 'chr_2', title: 'Essence Well Cleared', text: 'Gathered core botanical sigil parameters, fueling the Design System draft.', timestamp: '3 days ago', tone: 'essence' },
  ],
  whisperHistory: [
    {
      id: 'w_1',
      sender: 'kamiya' as const,
      role: 'Lorekeeper',
      text: 'Greetings, Cami. I have synthesized the current dependency graph. The Echo Gateway is currently silent, awaiting your interview summary before it can resonate.',
      choices: [
        { id: 'c_1', label: 'How can I clear the Echo Gateway?', action: 'ask_gate' },
        { id: 'c_2', label: 'Can we reframe this quest?', action: 'ask_reframe' },
      ],
    },
  ],
  showPlainGraph: false,
  quietHome: false,
};

export const useStore = create<AppState>()((set, get) => ({
  ...initialAppState,
  togglePlainGraph: () => set((state: AppState) => ({ showPlainGraph: !state.showPlainGraph })),
  toggleQuietHome: () => set((state: AppState) => ({ quietHome: !state.quietHome })),
  completeActiveThreadStep: (stepId: string) => {
    set((state: AppState) => {
      const updatedSteps = state.activeThread.steps.map((step: ThreadStep) =>
        step.id === stepId ? { ...step, completed: true } : step
      );
      const allDone = updatedSteps.every((s: ThreadStep) => s.completed);
      return {
        activeThread: {
          ...state.activeThread,
          steps: updatedSteps,
          completed: allDone,
        },
      };
    });
  },
  attuneThread: (notes: string, link: string) => {
    // This is the direct mutation fallback (called if command/event spine is bypassed)
    const { activeThread } = get();
    if (activeThread.completed) return;

    set((state: AppState) => {
      const newChronicle: ChronicleEntry = {
        id: `chr_${Date.now()}`,
        title: `${state.activeThread.narrativeTitle} Harmonized`,
        text: `Notes: "${notes}". Proof submitted: "${link}". The luminous thread now resonates perfectly.`,
        timestamp: 'Just now',
        tone: 'resonance',
      };

      const updatedNodes = state.mapNodes.map((node: MapNode) => {
        if (node.id === 'node_3') return { ...node, status: 'unlocked' as const };
        if (node.id === 'node_2') return { ...node, status: 'completed' as const };
        return node;
      });

      const newResources = {
        harmonics: state.resources.harmonics + 150,
        insight: state.resources.insight + 25,
        essence: state.resources.essence + 10,
        resonance: Math.min(100, state.resources.resonance + 15),
      };

      const newPlayer = {
        ...state.player,
        attributes: {
          ...state.player.attributes,
          focus: state.player.attributes.focus + 1,
          insight: state.player.attributes.insight + 1,
        },
      };

      const newWhisperMessage: WhisperMessage = {
        id: `w_${Date.now()}`,
        sender: 'kamiya',
        role: 'Guide',
        text: 'Magnificent work, Attuner! The synthesis has harmonized the Echo Gateway. I can feel the Whispering Sanctum glowing open. Your focus and insight have reached higher alignments.',
        choices: [
          { id: 'c_post_1', label: 'Let’s explore the Whispering Sanctum.', action: 'explore_sanctum' },
          { id: 'c_post_2', label: 'Review my attunement progress.', action: 'review_progress' },
        ],
      };

      return {
        resources: newResources,
        player: newPlayer,
        activeThread: {
          ...state.activeThread,
          steps: state.activeThread.steps.map((s: ThreadStep) => ({ ...s, completed: true })),
          completed: true,
          status: 'completed',
        },
        mapNodes: updatedNodes,
        chronicle: [newChronicle, ...state.chronicle],
        whisperHistory: [...state.whisperHistory, newWhisperMessage],
      };
    });
  },
  applyDomainEvent: (event: DomainEvent) => {
    set((state: AppState) => {
      const { eventType, payload } = event;
      let { resources, player, activeThread, mapNodes, chronicle, whisperHistory } = state;

      switch (eventType) {
        case 'proof.submitted': {
          activeThread = {
            ...activeThread,
            status: 'under_review',
          };
          const submitEntry: ChronicleEntry = {
            id: `chr_ev_${event.id}`,
            title: `Proof Submitted`,
            text: `Echo notes and source link submitted for thread "${activeThread.narrativeTitle}". Notes: "${payload.notes}". Link: "${payload.link}". Currently under review by Kamiya.`,
            timestamp: 'Just now',
            tone: 'growth',
          };
          chronicle = [submitEntry, ...chronicle];
          break;
        }

        case 'proof.approved': {
          const approvedEntry: ChronicleEntry = {
            id: `chr_ev_${event.id}`,
            title: `Proof Approved`,
            text: `Kamiya reviewed and approved the submitted proof for "${activeThread.narrativeTitle}".`,
            timestamp: 'Just now',
            tone: 'growth',
          };
          chronicle = [approvedEntry, ...chronicle];
          break;
        }

        case 'thread.harmonized': {
          activeThread = {
            ...activeThread,
            completed: true,
            status: 'completed',
            steps: activeThread.steps.map((s) => ({ ...s, completed: true })),
          };
          const harmonizedEntry: ChronicleEntry = {
            id: `chr_ev_${event.id}`,
            title: `${activeThread.narrativeTitle} Harmonized`,
            text: `The luminous thread now resonates perfectly. Notes: "${payload.notes}". Link: "${payload.link}".`,
            timestamp: 'Just now',
            tone: 'resonance',
          };
          chronicle = [harmonizedEntry, ...chronicle];

          // Auto-inject guide response
          const guideMsg: WhisperMessage = {
            id: `w_ev_guide_${event.id}`,
            sender: 'kamiya',
            role: 'Guide',
            text: 'Magnificent work, Attuner! The synthesis has harmonized the Echo Gateway. I can feel the Whispering Sanctum glowing open. Your focus and insight have reached higher alignments.',
            choices: [
              { id: 'c_post_1', label: 'Let’s explore the Whispering Sanctum.', action: 'explore_sanctum' },
              { id: 'c_post_2', label: 'Review my attunement progress.', action: 'review_progress' },
            ],
          };
          whisperHistory = [...whisperHistory, guideMsg];
          break;
        }

        case 'attunement.increased': {
          resources = {
            harmonics: resources.harmonics + (payload.harmonics ?? 150),
            insight: resources.insight + (payload.insight ?? 25),
            essence: resources.essence + (payload.essence ?? 10),
            resonance: Math.min(100, resources.resonance + (payload.resonance ?? 15)),
          };
          player = {
            ...player,
            attributes: {
              ...player.attributes,
              focus: player.attributes.focus + (payload.focus ?? 1),
              insight: player.attributes.insight + (payload.insight ?? 1),
            },
          };
          break;
        }

        case 'region.unlocked': {
          mapNodes = mapNodes.map((node: MapNode) => {
            if (node.id === 'node_3') return { ...node, status: 'unlocked' as const };
            if (node.id === 'node_2') return { ...node, status: 'completed' as const };
            return node;
          });
          break;
        }

        case 'chronicle.entry_created': {
          const customEntry: ChronicleEntry = {
            id: `chr_ev_${event.id}`,
            title: payload.title ?? 'Trace Event',
            text: payload.text ?? '',
            timestamp: 'Just now',
            tone: payload.tone ?? 'resonance',
          };
          chronicle = [customEntry, ...chronicle];
          break;
        }
      }

      return {
        resources,
        player,
        activeThread,
        mapNodes,
        chronicle,
        whisperHistory,
      };
    });
  },
  sendWhisper: (text: string) => {
    if (!text.trim()) return;

    const userMsg: WhisperMessage = {
      id: `w_user_${Date.now()}`,
      sender: 'player',
      text: text,
    };

    set((state: AppState) => ({
      whisperHistory: [...state.whisperHistory, userMsg],
    }));

    // Simulate Kamiya's intelligent companion response
    setTimeout(() => {
      let replyText = `I hear you, Attuner. Your path currently leads to the Echo Gateway. Let me know if you need guidelines on structuring developer feedback or setting up peer review.`;
      let replyChoices = [
        { id: `c_rep_1`, label: 'Explain the Echo Gateway block', action: 'ask_gate' },
        { id: `c_rep_2`, label: 'Show me my next small steps', action: 'show_steps' },
      ];

      const textLower = text.toLowerCase();
      if (textLower.includes('gate') || textLower.includes('block')) {
        replyText = `The Echo Gateway blocks our path to the Whispering Sanctum because it requires unified feedback from collaborators. Peer approval ensures the architecture fits everyone's requirements.`;
        replyChoices = [
          { id: `c_rep_gate_1`, label: 'Invite an ally to review', action: 'invite_ally' },
          { id: `c_rep_gate_2`, label: 'Reframe to a self-attested step', action: 'ask_reframe' },
        ];
      } else if (textLower.includes('reframe') || textLower.includes('alternative')) {
        replyText = `If collaboration is delayed, we can reframe this to a self-attested 'Local Discovery' thread. This keeps your momentum while preserving the shared gates for later.`;
        replyChoices = [
          { id: `c_rep_ref_1`, label: 'Proceed with Reframing', action: 'do_reframe' },
          { id: `c_rep_ref_2`, label: 'Keep original gateway requirements', action: 'cancel_reframe' },
        ];
      }

      const kamiyaMsg: WhisperMessage = {
        id: `w_kamiya_${Date.now()}`,
        sender: 'kamiya',
        role: 'Guide',
        text: replyText,
        choices: replyChoices,
      };

      set((state: AppState) => ({
        whisperHistory: [...state.whisperHistory, kamiyaMsg],
      }));
    }, 1000);
  },
  selectChoice: (choiceId: string, action: string) => {
    const { whisperHistory } = get();
    const clickedMsg = whisperHistory.find((m: WhisperMessage) => m.choices?.some((c: any) => c.id === choiceId));
    const choiceObj = clickedMsg?.choices?.find((c: any) => c.id === choiceId);

    if (!choiceObj) return;

    const userMsg: WhisperMessage = {
      id: `w_user_choice_${Date.now()}`,
      sender: 'player',
      text: choiceObj.label,
    };

    set((state: AppState) => ({
      whisperHistory: [...state.whisperHistory, userMsg],
    }));

    // Trigger specific simulation reactions based on actions
    setTimeout(() => {
      let responseText = '';
      let responseChoices: { id: string; label: string; action: string }[] = [];

      switch (action) {
        case 'ask_gate':
          responseText = `The Echo Gateway represents a synchronization milestone. To open it, you must harmonize the active Thread 'Aligning the Luminous Whispers' by submitting the final Markdown summary of your developer research.`;
          responseChoices = [
            { id: 'c_act_1', label: 'Go to active thread completion', action: 'go_completion' },
            { id: 'c_act_2', label: 'What rewards does this offer?', action: 'ask_rewards' },
          ];
          break;
        case 'ask_reframe':
          responseText = `Reframing adapts the narrative. I can adjust our tone from 'Coordinated Campaign' to 'Solitary Trailblazer', which lowers the gate thresholds but slightly reduces overall Harmonics yields.`;
          responseChoices = [
            { id: 'c_act_3', label: 'Apply Solitary Trailblazer theme', action: 'apply_theme' },
            { id: 'c_act_4', label: 'Keep standard settings', action: 'cancel' },
          ];
          break;
        case 'explore_sanctum':
          responseText = `The Whispering Sanctum is open! It holds deep archives on design patterns and local community guidelines. Your next journey starts here.`;
          break;
        case 'review_progress':
          responseText = `Your resonance currently flows smoothly at ${get().resources.resonance}/100. Your attribute alignment is highest in Empathy (18) and lowest in Roots (10). Let's continue attuning to build missing alignments.`;
          break;
        default:
          responseText = `An interesting perspective. Together we navigate these intentions. What is your preferred next action?`;
          responseChoices = [
            { id: 'c_def_1', label: 'Check the world map', action: 'go_map' },
            { id: 'c_def_2', label: 'Focus on active thread', action: 'go_thread' },
          ];
      }

      const kamiyaMsg: WhisperMessage = {
        id: `w_kamiya_act_${Date.now()}`,
        sender: 'kamiya',
        role: 'Guide',
        text: responseText,
        choices: responseChoices.length > 0 ? responseChoices : undefined,
      };

      set((state) => ({
        whisperHistory: [...state.whisperHistory, kamiyaMsg],
      }));
    }, 1000);
  },
  resetAll: () => set(initialAppState),
}));
