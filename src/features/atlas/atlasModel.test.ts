import { describe, expect, it } from 'vitest';
import type { CanonicalTask } from '../../contracts/cerbanimo';
import { chunkNodes, projectCoverPoint, taskLoreLabel, taskSkillTags, taskToAtlasNode } from './atlasModel';

function task(overrides: Partial<CanonicalTask> = {}): CanonicalTask {
  return {
    id: 1,
    projectId: 64,
    title: 'Validate the API contract',
    objective: 'Run integration tests and review the response.',
    status: 'active',
    dependencies: [],
    skill: { name: 'Backend development' },
    allowedActions: { submitEvidence: true },
    ...overrides,
  };
}

describe('atlas view model', () => {
  it('turns real task intent into a concise lore landmark without hiding the task title', () => {
    expect(taskLoreLabel(task(), 0)).toBe('Council of Seals · Validate the API contract');
    expect(taskToAtlasNode(task(), 0)).toMatchObject({ kind: 'task', status: 'active', sourceId: 1 });
  });

  it('supports singular and future multi-skill task payloads without inventing skill progress', () => {
    const extended = task({ skill: { name: 'Backend development' } }) as CanonicalTask & {
      skills: Array<{ name: string }>;
    };
    extended.skills = [{ name: 'Testing' }, { name: 'Backend development' }];
    expect(taskSkillTags(extended)).toEqual(['Backend development', 'Testing']);
    expect(taskSkillTags(task({ skill: null }))).toEqual(['Unassigned craft']);
  });

  it('tiles arbitrarily long atlases into six-anchor chunks', () => {
    expect(chunkNodes(Array.from({ length: 14 }, (_, index) => index))).toEqual([
      [0, 1, 2, 3, 4, 5],
      [6, 7, 8, 9, 10, 11],
      [12, 13],
    ]);
  });

  it('projects source-image landmarks through the rendered cover crop', () => {
    const projected = projectCoverPoint({ x: 16, y: 80 }, 576, 430);
    expect(projected.x).toBeCloseTo(11.94, 1);
    expect(projected.y).toBeCloseTo(80, 1);
  });
});
