import type { Question } from '../content';

// Language packs (docs/architecture/language-packs.md). Every question belongs to exactly one pack.
export type PackId = 'laravel' | 'react' | 'vue' | 'laravel-inertia' | 'http-api';
// What the story asks for, independent of the framework that teaches it.
export type ConceptId = 'project-basics' | 'crud-read' | 'crud-create' | 'crud-update' | 'crud-delete' | 'crud' | 'crud-review' | 'relations-one-to-many' | 'n-plus-one' | 'http-authz';

/** The pack the legacy topic/track/inertia fields imply; kept to check the packs agree with them. */
export function packOf(q: Pick<Question, 'topic' | 'track' | 'inertia'>): PackId {
  if (q.topic === 'laravel') return 'laravel';
  if (q.topic === 'frontend') return q.track === 'vue' ? 'vue' : 'react';
  return q.inertia ? 'laravel-inertia' : 'http-api';
}

/** How a pack marks its questions: story boss sets by concept, and the concept of its other lessons. */
export type PackTags = { story?: [ids: string[], concept: ConceptId][]; lesson?: (id: string) => ConceptId | undefined };
export function tagPack(pack: PackId, questions: Question[], { story = [], lesson }: PackTags = {}): Question[] {
  const boss = new Map(story.flatMap(([ids, concept]) => ids.map(id => [id, concept] as const)));
  return questions.map(q => {
    const concept = boss.get(q.id) ?? lesson?.(q.id);
    return { ...q, pack, ...(concept ? { concept } : {}), ...(boss.has(q.id) ? { story: true } : {}) };
  });
}

/** The learner's frontend choice; 'none' studies the backend only. */
export type Frontend = 'react' | 'vue' | 'none';
/** Packs a learner's settings draw from: the backend, the chosen frontend, and the way they connect (docs/architecture/language-packs.md). */
export function activePacks({ track, inertia }: { track: Frontend; inertia: boolean }): PackId[] {
  // shortcut: laravel is the only backend; add a backend setting when a second backend pack arrives.
  return track === 'none' ? ['laravel'] : ['laravel', track, inertia ? 'laravel-inertia' : 'http-api'];
}
/** Names shown in learning records and the review room; they keep the subject names the game used before packs. */
export const packLabels: Record<PackId, string> = { laravel: 'Laravel', react: 'React', vue: 'Vue', 'laravel-inertia': '画面とサーバの連携', 'http-api': '画面とサーバの連携' };
