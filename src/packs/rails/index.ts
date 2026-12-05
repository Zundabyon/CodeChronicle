// Ruby on Rails（裏側）の言語パック・最小版（docs/architecture/language-packs.md）。
// 物語のボス戦が求める概念はまだそろっていないので、通常の戦闘と復習だけで使う（storyReady=false）。
import type { Question } from '../../content';
import { tagPack, type ConceptId } from '../classify';
import { coreQuestions, coreReasons } from './coreQuestions';

const lessons: Record<string, ConceptId> = {
  'rails-b-3': 'crud-read', 'rails-i-1': 'crud-create', 'rails-i-3': 'crud-update', 'rails-a-3': 'crud-delete',
  'rails-i-2': 'relations-one-to-many', 'rails-a-1': 'n-plus-one', 'rails-a-4': 'http-authz', 'rails-b-1': 'project-basics', 'rails-b-4': 'project-basics',
};
export const questions: Question[] = tagPack('rails', coreQuestions, { lesson: id => lessons[id] });
export const reasons: Record<string, Record<string, string>> = { ...coreReasons };
