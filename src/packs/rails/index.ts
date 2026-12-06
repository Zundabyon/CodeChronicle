// Ruby on Rails（裏側）の言語パック（docs/architecture/language-packs.md）。問題のジャンルは docs/architecture/question-genres.md。
import type { Question } from '../../content';
import { tagPack, type ConceptId } from '../classify';
import { coreQuestions, coreReasons } from './coreQuestions';
import { basicsQuestions, basicsReasons, basicsGenres } from './basicsQuestions';
import { dataQuestions, dataReasons, dataGenres } from './dataQuestions';
import { beginnerMoreQuestions, beginnerMoreReasons, beginnerMoreGenres } from './beginnerMoreQuestions';
import { fillMoreQuestions, fillMoreReasons, fillMoreGenres } from './fillMoreQuestions';
import { rangerBattleQuestions, rangerBattleReasons, rangerBattleSets } from './rangerBattleQuestions';
import { hedoroBattleQuestions, hedoroBattleReasons } from './hedoroBattleQuestions';
import { clownBattleQuestions, clownBattleReasons, clownBattleSet } from './clownBattleQuestions';
import { samuraiBattleQuestions, samuraiBattleReasons, samuraiBattleSet } from './samuraiBattleQuestions';
import { chapterTwoQuestions, chapterTwoReasons, chapterTwoGenres } from './chapterTwoLessons';

// Ordinary questions review a place's concept by their genre (the CRUD dungeons, the undersea road, the royal gate).
const genreConcept: Record<string, ConceptId> = {
  'data-read': 'crud-read', 'data-create': 'crud-create', 'data-update': 'crud-update', 'data-delete': 'crud-delete',
  'crud-concepts': 'crud', 'resource-actions': 'crud', 'relations': 'relations-one-to-many', 'query-efficiency': 'n-plus-one',
  'authz': 'http-authz', 'project-cli': 'project-basics',
};
const firstQuestions: Record<string, ConceptId> = {
  'rails-b-3': 'crud-read', 'rails-i-1': 'crud-create', 'rails-i-3': 'crud-update', 'rails-a-3': 'crud-delete',
  'rails-i-2': 'relations-one-to-many', 'rails-a-1': 'n-plus-one', 'rails-a-4': 'http-authz', 'rails-b-1': 'project-basics', 'rails-b-4': 'project-basics',
};
const genres: Record<string, string> = { ...basicsGenres, ...dataGenres, ...chapterTwoGenres, ...beginnerMoreGenres, ...fillMoreGenres };

export const questions: Question[] = tagPack('rails', [
  ...coreQuestions,
  ...basicsQuestions,
  ...dataQuestions,
  ...beginnerMoreQuestions,
  ...fillMoreQuestions,
  ...chapterTwoQuestions,
  ...rangerBattleQuestions,
  ...hedoroBattleQuestions,
  ...clownBattleQuestions,
  ...samuraiBattleQuestions,
], {
  story: [
    [rangerBattleSets.r, 'crud-read'], [rangerBattleSets.c, 'crud-create'], [rangerBattleSets.u, 'crud-update'], [rangerBattleSets.d, 'crud-delete'],
    [rangerBattleSets.graphius, 'crud'], [hedoroBattleQuestions.map(q => q.id), 'crud-review'],
    [clownBattleSet, 'n-plus-one'], [samuraiBattleSet, 'http-authz'],
  ],
  lesson: id => firstQuestions[id] ?? genreConcept[genres[id]],
});

export const reasons: Record<string, Record<string, string>> = {
  ...coreReasons, ...basicsReasons, ...dataReasons, ...chapterTwoReasons, ...beginnerMoreReasons, ...fillMoreReasons, ...rangerBattleReasons, ...hedoroBattleReasons, ...clownBattleReasons, ...samuraiBattleReasons,
};
