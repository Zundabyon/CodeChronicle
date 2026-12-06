// Laravel（裏側） の言語パック（docs/architecture/language-packs.md）。
import type { Question } from '../../content';
import { tagPack, type ConceptId } from '../classify';
import genreMap from '../../../docs/architecture/question-genres/genres.json';
import { coreQuestions } from './coreQuestions';
import { beginnerQuestions } from './beginnerQuestions';
import { chapterTwoQuestions } from './chapterTwoQuestions';
import { resourceQuestions } from './resourceQuestions';
import { moreQuestions } from './moreQuestions';
import { fillQuestions } from './fillQuestions';
import { battleQuestionsBeginnerBasics } from './battleQuestionsBeginnerBasics';
import { battleQuestionsFill } from './battleQuestionsFill';
import { battleQuestionsMoreAdvanced } from './battleQuestionsMoreAdvanced';
import { battleQuestionsCore } from './battleQuestionsCore';
import { battleQuestionsMoreIntermediate } from './battleQuestionsMoreIntermediate';
import { battleQuestionsMoreBeginner } from './battleQuestionsMoreBeginner';
import { rangerBattleQuestions, rangerBattleSets } from './rangerBattleQuestions';
import { hedoroBattleQuestions } from './hedoroBattleQuestions';
import { clownBattleQuestions, clownBattleSet } from './clownBattleQuestions';
import { samuraiBattleQuestions, samuraiBattleSet } from './samuraiBattleQuestions';
import { battleQuestionsBeginnerBasicsReasons } from './battleQuestionsBeginnerBasics';
import { battleQuestionsCoreReasons } from './battleQuestionsCore';
import { battleQuestionsFillReasons } from './battleQuestionsFill';
import { battleQuestionsMoreAdvancedReasons } from './battleQuestionsMoreAdvanced';
import { battleQuestionsMoreBeginnerReasons } from './battleQuestionsMoreBeginner';
import { battleQuestionsMoreIntermediateReasons } from './battleQuestionsMoreIntermediate';
import { clownBattleReasons } from './clownBattleQuestions';
import { coreReasons } from './coreReasons';
import { hedoroBattleReasons } from './hedoroBattleQuestions';
import { rangerBattleReasons } from './rangerBattleQuestions';
import { samuraiBattleReasons } from './samuraiBattleQuestions';

const operation: Record<string, ConceptId> = { c: 'crud-create', r: 'crud-read', u: 'crud-update', d: 'crud-delete', create: 'crud-create', read: 'crud-read', update: 'crud-update', delete: 'crud-delete' };
/** Chapter two CRUD lessons teach one operation each; the ones without a single operation review CRUD as a whole. */
function lesson(id: string): ConceptId | undefined {
  if (!/^(basics-crud-|ledger-|resource-)/.test(id)) return undefined;
  const one = /^basics-crud-([crud])$/.exec(id) ?? /^(?:ledger|resource)-(create|read|update|delete)-/.exec(id);
  return one ? operation[one[1]] : 'crud';
}

export const questions: Question[] = tagPack('laravel', [
  ...coreQuestions,
  ...beginnerQuestions,
  ...chapterTwoQuestions,
  ...resourceQuestions,
  ...moreQuestions,
  ...fillQuestions,
  ...battleQuestionsBeginnerBasics,
  ...battleQuestionsFill,
  ...battleQuestionsMoreAdvanced,
  ...battleQuestionsCore,
  ...battleQuestionsMoreIntermediate,
  ...battleQuestionsMoreBeginner,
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
  lesson,
  genres: genreMap.assignments as Record<string, string>,
});

// Wrong-choice reasons, matched by exact option text.
export const reasons: Record<string, Record<string, string>> = {
  ...battleQuestionsBeginnerBasicsReasons,
  ...battleQuestionsCoreReasons,
  ...battleQuestionsFillReasons,
  ...battleQuestionsMoreAdvancedReasons,
  ...battleQuestionsMoreBeginnerReasons,
  ...battleQuestionsMoreIntermediateReasons,
  ...clownBattleReasons,
  ...coreReasons,
  ...hedoroBattleReasons,
  ...rangerBattleReasons,
  ...samuraiBattleReasons,
};
