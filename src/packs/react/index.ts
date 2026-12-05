// React（画面側） の言語パック（docs/architecture/language-packs.md）。
import type { Question } from '../../content';
import { coreQuestions } from './coreQuestions';
import { moreQuestions } from './moreQuestions';
import { fillQuestions } from './fillQuestions';
import { battleQuestionsFill } from './battleQuestionsFill';
import { battleQuestionsMoreAdvanced } from './battleQuestionsMoreAdvanced';
import { battleQuestionsCore } from './battleQuestionsCore';
import { battleQuestionsMoreIntermediate } from './battleQuestionsMoreIntermediate';
import { battleQuestionsMoreBeginner } from './battleQuestionsMoreBeginner';
import { hedoroBattleQuestions } from './hedoroBattleQuestions';
import { battleQuestionsCoreReasons } from './battleQuestionsCore';
import { battleQuestionsFillReasons } from './battleQuestionsFill';
import { battleQuestionsMoreAdvancedReasons } from './battleQuestionsMoreAdvanced';
import { battleQuestionsMoreBeginnerReasons } from './battleQuestionsMoreBeginner';
import { battleQuestionsMoreIntermediateReasons } from './battleQuestionsMoreIntermediate';
import { coreReasons } from './coreReasons';
import { hedoroBattleReasons } from './hedoroBattleQuestions';

export const questions: Question[] = [
  ...coreQuestions,
  ...moreQuestions,
  ...fillQuestions,
  ...battleQuestionsFill,
  ...battleQuestionsMoreAdvanced,
  ...battleQuestionsCore,
  ...battleQuestionsMoreIntermediate,
  ...battleQuestionsMoreBeginner,
  ...hedoroBattleQuestions,
];

// Wrong-choice reasons, matched by exact option text.
export const reasons: Record<string, Record<string, string>> = {
  ...battleQuestionsCoreReasons,
  ...battleQuestionsFillReasons,
  ...battleQuestionsMoreAdvancedReasons,
  ...battleQuestionsMoreBeginnerReasons,
  ...battleQuestionsMoreIntermediateReasons,
  ...coreReasons,
  ...hedoroBattleReasons,
};
