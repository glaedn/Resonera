import type { AtlasCommunity, AtlasProject, CanonicalTask } from '../../contracts/cerbanimo';

export type AtlasNodeStatus = 'active' | 'available' | 'completed' | 'blocked' | 'adjacent' | 'planned';

export interface AtlasSceneNode {
  id: string;
  loreLabel: string;
  plainLabel: string;
  description: string;
  skillTags: string[];
  status: AtlasNodeStatus;
  kind: 'task' | 'project' | 'community' | 'venue';
  sourceId?: string | number;
  actionLabel?: string;
}

export interface AtlasPoint {
  x: number;
  y: number;
}

export function projectCoverPoint(
  point: AtlasPoint,
  containerWidth: number,
  containerHeight: number,
  sourceWidth = 1536,
  sourceHeight = 1024
): AtlasPoint {
  if (containerWidth <= 0 || containerHeight <= 0) return point;
  const scale = Math.max(containerWidth / sourceWidth, containerHeight / sourceHeight);
  const renderedWidth = sourceWidth * scale;
  const renderedHeight = sourceHeight * scale;
  const offsetX = (containerWidth - renderedWidth) / 2;
  const offsetY = (containerHeight - renderedHeight) / 2;
  return {
    x: ((offsetX + (point.x / 100) * renderedWidth) / containerWidth) * 100,
    y: ((offsetY + (point.y / 100) * renderedHeight) / containerHeight) * 100,
  };
}

const LORE_SIGNATURES = [
  { pattern: /research|analysis|data|insight|investigat/i, title: 'Scrying Archive' },
  { pattern: /design|ux|ui|visual|creative|story|write/i, title: 'Artificer’s Atelier' },
  { pattern: /review|approve|govern|policy|decision|feedback/i, title: 'Council of Seals' },
  { pattern: /test|verify|quality|audit|validate/i, title: 'Lantern of Trials' },
  { pattern: /deploy|release|launch|publish|deliver/i, title: 'Dawnward Gate' },
  { pattern: /plan|project|scope|strategy|coordinate/i, title: 'Wayfinder’s Spire' },
  { pattern: /interview|listen|community|user|partner|communicat/i, title: 'Listening Grove' },
  { pattern: /code|program|backend|frontend|database|api|build|automat/i, title: 'Rune Foundry' },
] as const;

const FALLBACK_LANDMARKS = [
  'Gate of First Light',
  'Whispering Workshop',
  'Moonroot Refuge',
  'Hall of Accord',
  'Crystal Observatory',
  'Keep Beyond the Mist',
] as const;

function compactLabel(value: string, maxLength = 38): string {
  const normalized = value.replace(/\s+/g, ' ').trim();
  return normalized.length > maxLength ? `${normalized.slice(0, maxLength - 1).trim()}…` : normalized;
}

function stringList(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value.flatMap((item) => {
    if (typeof item === 'string') return [item];
    if (item && typeof item === 'object' && typeof (item as { name?: unknown }).name === 'string')
      return [(item as { name: string }).name];
    return [];
  });
}

export function taskSkillTags(task: CanonicalTask): string[] {
  const extended = task as CanonicalTask & { skills?: unknown; skillTags?: unknown };
  const values = [task.skill?.name, ...stringList(extended.skills), ...stringList(extended.skillTags)]
    .filter((value): value is string => Boolean(value?.trim()))
    .map((value) => value.trim());
  return [...new Set(values)].slice(0, 3).length > 0 ? [...new Set(values)].slice(0, 3) : ['Unassigned craft'];
}

export function taskLoreLabel(task: CanonicalTask, index: number): string {
  const search = `${task.title} ${task.objective || ''} ${taskSkillTags(task).join(' ')}`;
  const signature =
    LORE_SIGNATURES.find((candidate) => candidate.pattern.test(search))?.title ||
    FALLBACK_LANDMARKS[index % FALLBACK_LANDMARKS.length];
  return `${signature} · ${compactLabel(task.title, 30)}`;
}

export function taskNodeStatus(task: CanonicalTask): AtlasNodeStatus {
  if (task.status === 'completed') return 'completed';
  if (task.status === 'blocked' || task.status === 'pending') return 'blocked';
  return task.allowedActions.submitEvidence ? 'active' : 'available';
}

export function taskToAtlasNode(task: CanonicalTask, index: number): AtlasSceneNode {
  return {
    id: `task:${task.id}`,
    loreLabel: taskLoreLabel(task, index),
    plainLabel: task.title,
    description: task.objective || 'Open this waypoint to read the authoritative Cerbanimo task.',
    skillTags: taskSkillTags(task),
    status: taskNodeStatus(task),
    kind: 'task',
    sourceId: task.id,
    actionLabel: task.allowedActions.submitEvidence ? 'Enter encounter' : 'Inspect thread',
  };
}

export function projectToAtlasNode(project: AtlasProject): AtlasSceneNode {
  const complete = project.taskCount > 0 && project.completedTaskCount >= project.taskCount;
  return {
    id: `project:${project.id}`,
    loreLabel: `${complete ? 'Harmonized Chronicle' : 'Living Expedition'} · ${compactLabel(project.name, 30)}`,
    plainLabel: project.name,
    description: project.description || `${project.completedTaskCount} of ${project.taskCount} tasks harmonized.`,
    skillTags: [`${project.completedTaskCount}/${project.taskCount} threads`, project.status],
    status: complete ? 'completed' : 'active',
    kind: 'project',
    sourceId: project.id,
    actionLabel: 'Enter project atlas',
  };
}

export function communityToAtlasNode(community: AtlasCommunity): AtlasSceneNode {
  const location = community.location.city || community.location.state || community.location.country;
  const proximity = community.distanceKm == null ? null : `${Math.round(community.distanceKm)} km`;
  return {
    id: `community:${community.id}`,
    loreLabel: `${community.relationship === 'member' ? 'Hearth of' : 'Neighboring Light'} · ${compactLabel(community.name, 31)}`,
    plainLabel: community.name,
    description:
      community.description ||
      (community.relationship === 'member'
        ? 'An active community in your Cerbanimo atlas.'
        : 'A nearby or federated community you may explore.'),
    skillTags: [
      community.relationship === 'member' ? 'Active community' : 'Adjacent community',
      proximity || location || 'Federation route',
    ].filter(Boolean) as string[],
    status: community.relationship === 'member' ? 'active' : 'adjacent',
    kind: 'community',
    sourceId: community.id,
    actionLabel: 'Enter community atlas',
  };
}

export function chunkNodes<T>(nodes: T[], size = 6): T[][] {
  const chunks: T[][] = [];
  for (let index = 0; index < nodes.length; index += size) chunks.push(nodes.slice(index, index + size));
  return chunks;
}

export const COMMUNITY_VENUES: AtlasSceneNode[] = [
  {
    id: 'venue:welcome',
    loreLabel: 'The Wayfarer’s Gate',
    plainLabel: 'Welcome Center',
    description: 'Community information, orientation, residents, and shared purpose begin at this gate.',
    skillTags: ['Community guide'],
    status: 'available',
    kind: 'venue',
  },
  {
    id: 'venue:market',
    loreLabel: 'The Moonlit Market',
    plainLabel: 'Community Market',
    description: 'Member goods and services. Economy remains sealed until its authoritative contract is enabled.',
    skillTags: ['Community Coin'],
    status: 'planned',
    kind: 'venue',
  },
  {
    id: 'venue:dungeons',
    loreLabel: 'The Rootbound Dungeon Grove',
    plainLabel: 'Active project dungeons',
    description: 'Continuously chained project plans branch from the dark tree into active expeditions.',
    skillTags: ['Project expeditions'],
    status: 'active',
    kind: 'venue',
  },
  {
    id: 'venue:town-hall',
    loreLabel: 'The Dome of Accord',
    plainLabel: 'Town Hall',
    description: 'Governance rules, proposals, delegations, and community consent gather beneath the dome.',
    skillTags: ['Governance'],
    status: 'planned',
    kind: 'venue',
  },
  {
    id: 'venue:federation',
    loreLabel: 'The Community Commons',
    plainLabel: 'Federation HQ',
    description: 'Cross-community coordination, party logistics, and regional signals live in the high castle.',
    skillTags: ['Coordination'],
    status: 'planned',
    kind: 'venue',
  },
  {
    id: 'venue:library',
    loreLabel: 'The Starlit Library',
    plainLabel: 'Library',
    description: 'Quest history, chronicles, decisions, and remembered lessons are preserved in the lower observatory.',
    skillTags: ['Quest history'],
    status: 'available',
    kind: 'venue',
  },
];
