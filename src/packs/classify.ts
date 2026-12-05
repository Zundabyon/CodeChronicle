import type { Question } from '../content';
import { rangerBattleSets } from './laravel/rangerBattleQuestions';
import { clownBattleSet } from './laravel/clownBattleQuestions';
import { samuraiBattleSet } from './laravel/samuraiBattleQuestions';
import { hedoroBattleQuestions as hedoroLaravel } from './laravel/hedoroBattleQuestions';
import { hedoroBattleQuestions as hedoroReact } from './react/hedoroBattleQuestions';
import { hedoroBattleQuestions as hedoroVue } from './vue/hedoroBattleQuestions';

/** The sludge lord reviews chapters one and two, so its set spans the backend and both frontend packs. */
export const hedoroBattleSet: string[] = [...hedoroLaravel, ...hedoroReact, ...hedoroVue].map(({ id }) => id);

// Language packs (docs/architecture/language-packs.md). Every question belongs to exactly one pack.
export type PackId = 'laravel' | 'react' | 'vue' | 'laravel-inertia' | 'http-api';
// What the story asks for, independent of the framework that teaches it.
export type ConceptId = 'project-basics' | 'crud-read' | 'crud-create' | 'crud-update' | 'crud-delete' | 'crud' | 'crud-review' | 'relations-one-to-many' | 'n-plus-one' | 'http-authz';

export function packOf(q: Pick<Question, 'topic' | 'track' | 'inertia'>): PackId {
  if (q.topic === 'laravel') return 'laravel';
  if (q.topic === 'frontend') return q.track === 'vue' ? 'vue' : 'react';
  return q.inertia ? 'laravel-inertia' : 'http-api';
}

// Story boss sets: questions only these battles draw (kept out of ordinary draws).
const bossSets: [string[], ConceptId][] = [
  [rangerBattleSets.r, 'crud-read'], [rangerBattleSets.c, 'crud-create'], [rangerBattleSets.u, 'crud-update'], [rangerBattleSets.d, 'crud-delete'],
  [rangerBattleSets.graphius, 'crud'], [hedoroBattleSet, 'crud-review'], [clownBattleSet, 'n-plus-one'], [samuraiBattleSet, 'http-authz'],
];
const bossConcept = new Map(bossSets.flatMap(([ids, concept]) => ids.map(id => [id, concept] as const)));
const operation: Record<string, ConceptId> = { c: 'crud-create', r: 'crud-read', u: 'crud-update', d: 'crud-delete', create: 'crud-create', read: 'crud-read', update: 'crud-update', delete: 'crud-delete' };

/** The concept a question teaches, from the lesson it belongs to; undefined for general practice. */
export function conceptOf(q: Pick<Question, 'id' | 'topic'>): ConceptId | undefined {
  const boss = bossConcept.get(q.id);
  if (boss) return boss;
  if (!/^(basics-crud-|ledger-|resource-)/.test(q.id)) return undefined;
  const lesson = q.topic === 'laravel' && (/^basics-crud-([crud])$/.exec(q.id) ?? /^(?:ledger|resource)-(create|read|update|delete)-/.exec(q.id));
  // Chapter two CRUD lessons without a single operation review CRUD as a whole.
  return lesson ? operation[lesson[1]] : 'crud';
}

export const withPack = (q: Question): Question => {
  const concept = conceptOf(q);
  return { ...q, pack: packOf(q), ...(concept ? { concept } : {}), ...(bossConcept.has(q.id) ? { story: true } : {}) };
};
