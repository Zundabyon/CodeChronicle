// Laravel（裏側） の言語パック（docs/architecture/language-packs.md）。
import type { Question } from '../../content';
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
import { rangerBattleQuestions } from './rangerBattleQuestions';
import { hedoroBattleQuestions } from './hedoroBattleQuestions';
import { clownBattleQuestions } from './clownBattleQuestions';
import { samuraiBattleQuestions } from './samuraiBattleQuestions';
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

export const questions: Question[] = [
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
];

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
