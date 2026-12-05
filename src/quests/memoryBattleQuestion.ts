import type { Difficulty, Question } from '../content';
import { selectQuestion } from '../questionSelection';
import { activePacks, type Backend, type ConceptId, type Frontend } from '../packs/classify';

type Learning={difficulty:Difficulty;backend?:Backend;track:Frontend;inertia:boolean;answered:string[]};
const operations:Record<string,ConceptId>={c:'crud-create',r:'crud-read',u:'crud-update',d:'crud-delete'};
// Theme questions take up to half of the draws; a small theme pool gives the general pool more turns.
const FULL_THEME_POOL=16;
// Each place reviews a concept; the questions come from the chosen packs (docs/architecture/language-packs.md).
function placeConcepts(enemyId:string):readonly ConceptId[]|undefined {
  // Weary townsfolk at the royal gate review one-to-many and N+1.
  if(enemyId.startsWith('royal-'))return ['n-plus-one'];
  // Undersea foes review the chapter two CRUD lessons.
  if(enemyId.startsWith('undersea-'))return ['crud','crud-create','crud-read','crud-update','crud-delete'];
  const key=/^memory-([crud])-enemy-/.exec(enemyId)?.[1];
  return key?[operations[key]]:undefined;
}
function themePool(questions:Question[],save:Learning,enemyId:string):Question[]|undefined {
  const concepts=placeConcepts(enemyId);
  if(!concepts)return undefined;
  const packs=activePacks(save),fits=(q:Question)=>q.kind!=='cli'&&(!q.pack||packs.includes(q.pack));
  // The royal gate reviews the clown's own questions; elsewhere story boss questions stay out.
  const royal=enemyId.startsWith('royal-');
  return questions.filter(q=>fits(q)&&!!q.concept&&concepts.includes(q.concept)&&(royal||!q.story));
}
// Ordinary foes mix their place's theme with the general pool that fits the learning settings.
// If the chosen difficulty is missing from the theme, use a real lesson and show its real level.
export function memoryBattleQuestion(questions:Question[],save:Learning,enemyId:string,random=Math.random):Question {
  const theme=themePool(questions,save,enemyId);
  if(!theme?.length)return selectQuestion(questions,save,random);
  const difficulty=theme.some(q=>q.difficulty===save.difficulty)?save.difficulty:theme[0].difficulty;
  const eligible=theme.filter(q=>q.difficulty===difficulty);
  return random()<.5*Math.min(1,eligible.length/FULL_THEME_POOL)?selectQuestion(theme,{...save,difficulty},random):selectQuestion(questions,save,random);
}
