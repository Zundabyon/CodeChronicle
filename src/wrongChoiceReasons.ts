import type { Question } from './content';
import { packReasons } from './packs';
// Match exact option text, so changing or reordering options cannot attach a different explanation.
const reasons=packReasons;
export function wrongChoiceReason(question:Question,selected:unknown):string|null {
  if(typeof selected!=='number'||selected===question.answer)return null;
  const option=question.options?.[selected];return option?reasons[question.id]?.[option]??null:null;
}
