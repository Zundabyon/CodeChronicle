import type { Enemy, Question } from '../content';
import { activePacks, type Backend, type ConceptId, type Frontend } from '../packs/classify';
import { storyPack, storyPackBackend } from '../packs/story';
const { bossHints } = storyPack;
import { questions } from '../content';

// Required story battles: each attempt draws `count` questions at random from the set; one correct answer is one point of damage.
// A boss asks for a concept; the backend pack supplies the questions and the hint (docs/architecture/language-packs.md).
// Enemy ids double as sprite names (public/sprites/<id>-right.png).
type RangerBattle = { enemy: Enemy; set: string[]; count: number; hint: string };
const foe = (id: string, name: string, attackName: string): Enemy => ({ id, name, attackName, x: 0, y: 0, icon: '✦' });
// The story's backend supplies the boss questions; frontend packs add theirs (the sludge lord's review).
const story = (concept: ConceptId) => questions.filter(q => q.story && q.concept === concept && (q.pack === storyPackBackend || q.topic === 'frontend')).map(q => q.id);
const boss = (id: string, name: string, attackName: string, concept: ConceptId, count: number): RangerBattle =>
  ({ enemy: foe(id, name, attackName), set: story(concept), count, hint: bossHints[concept] ?? '' });
export const rangerBattles: Record<string, RangerBattle> = {
  'ranger-read': boss('ranger-read', 'ノゾミ・ブルー', 'あっちの記録だよ♪', 'crud-read', 5),
  'ranger-create': boss('ranger-create', 'ツクネ・アンバー', 'お友達いっぱい', 'crud-create', 5),
  'ranger-update': boss('ranger-update', 'ヌリエ・ジェイド', 'ぜんぶ塗りかえ', 'crud-update', 5),
  'ranger-delete': boss('ranger-delete', 'ケシ・パープル', 'しずかにする', 'crud-delete', 5),
  graphius: boss('graphius', '記録卿グラフィウス', '羽ペンの裁定', 'crud', 7),
  // Optional side boss: three hard backend questions; its bite takes almost half the hero's HP.
  'mimic-book': { enemy: foe('mimic-book', '人喰い図鑑ミミック', 'ページばさみ'), count: 3,
    set: questions.filter(q => q.difficulty === 'advanced' && q.pack === storyPackBackend && q.options).map(q => q.id), hint: bossHints.advanced ?? '' },
  clown: boss('clown', '道化師エヌコイールイーチ', 'お一人様ずつご案内', 'n-plus-one', 7),
  samurai: boss('samurai', '機巧侍ステータス', '火縄砲・五〇〇', 'http-authz', 7),
  // The sludge lord reviews chapters one and two, frontend included: it draws from the backend and the chosen frontend.
  hedoro: boss('hedoro', 'ヘドロの主・スパゲッティ', 'ねばねばスパゲッティ', 'crud-review', 7),
};
const byId = new Map<string, Question>(questions.map(q => [q.id, q]));
/** Questions for one attempt: a Fisher-Yates shuffle of the set, cut to the battle's count. Only the learner's packs are drawn. */
export const drawSet = ({ set, count }: RangerBattle, learning?: { backend?: Backend; track: Frontend; inertia: boolean }) => {
  // Bosses draw from the story's backend, so a backend that is not story-ready still meets complete boss battles.
  // The boss sets were built from the story pack loaded with the game, so draw against that backend.
  const packs = learning && activePacks({ ...learning, backend: storyPackBackend }, { story: true });
  const order = set.filter(id => { const pack = byId.get(id)?.pack; return !packs || !pack || packs.includes(pack); });
  for (let i = order.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
  return order.slice(0, count);
};
