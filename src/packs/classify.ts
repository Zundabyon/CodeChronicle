import type { Question } from '../content';

// Language packs (docs/architecture/language-packs.md). Every question belongs to exactly one pack.
export type PackId = 'laravel' | 'rails' | 'react' | 'vue' | 'laravel-inertia' | 'http-api';
// What the story asks for, independent of the framework that teaches it.
export type ConceptId = 'project-basics' | 'crud-read' | 'crud-create' | 'crud-update' | 'crud-delete' | 'crud' | 'crud-review' | 'relations-one-to-many' | 'n-plus-one' | 'http-authz';

/** How a pack marks its questions: story boss sets by concept, and the concept of its other lessons. */
/** genres: question id → genre id (docs/architecture/question-genres.md). */
export type PackTags = { story?: [ids: string[], concept: ConceptId][]; lesson?: (id: string) => ConceptId | undefined; genres?: Record<string, string> };
export function tagPack(pack: PackId, questions: Question[], { story = [], lesson, genres = {} }: PackTags = {}): Question[] {
  const boss = new Map(story.flatMap(([ids, concept]) => ids.map(id => [id, concept] as const)));
  return questions.map(q => {
    const concept = boss.get(q.id) ?? lesson?.(q.id);
    const genre = genres[q.id];
    return { ...q, pack, ...(genre ? { genre } : {}), ...(concept ? { concept } : {}), ...(boss.has(q.id) ? { story: true } : {}) };
  });
}

/** The learner's frontend choice; 'none' studies the backend only. */
export type Frontend = 'react' | 'vue' | 'none';
/** Backend packs a learner can pick. */
export type Backend = 'laravel' | 'rails';
/** Backends whose questions cover every concept the story asks for. The others serve ordinary battles and review only. */
export const storyReadyBackends: readonly Backend[] = ['laravel', 'rails'];
/** The backend the story's bosses, tablets and lessons use: the chosen one if it is story-ready, else laravel. */
export const storyBackend = (backend: Backend = 'laravel'): Backend => storyReadyBackends.includes(backend) ? backend : 'laravel';
/** Inertia connects laravel to a frontend here; other backends connect through the shared HTTP API pack. */
export const hasInertia = (backend: Backend = 'laravel') => backend === 'laravel';
type Learning = { backend?: Backend; track: Frontend; inertia: boolean };
/** Packs a learner's settings draw from: the backend, the chosen frontend, and the way they connect (docs/architecture/language-packs.md).
 *  With `story`, the backend is the one the story uses, so boss battles stay complete when the chosen backend is not story-ready. */
export function activePacks({ backend = 'laravel', track, inertia }: Learning, { story = false } = {}): PackId[] {
  const back = story ? storyBackend(backend) : backend;
  if (track === 'none') return [back];
  return [back, track, inertia && hasInertia(back) ? 'laravel-inertia' : 'http-api'];
}
