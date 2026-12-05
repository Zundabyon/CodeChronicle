import type { Question } from '../../content';

// 序幕「海底の古道」ボス、ヘドロの主・スパゲッティ戦。汚いコードを読み解く第一章・第二章の総復習。
// Snippets are not executed. Format follows rangerBattleQuestions.ts (wrong option paired with its reason).
type Wrong = [option: string, reason: string];
const reasons: Record<string, Record<string, string>> = {};
const battle = (
  id: string, topic: Question['topic'], prompt: string, correct: string, wrongs: [Wrong, Wrong, Wrong],
  explanation: string, code: string, filename = 'ヘドロの主戦 / Laravel', extra: Partial<Question> = {},
): Question => {
  const options = [correct, ...wrongs.map(([option]) => option)];
  // The answer slot follows the question number, so splitting the set across packs keeps every slot.
  const answer = (Number(id.slice(id.lastIndexOf('-') + 1)) - 1) % 4;
  options.splice(answer, 0, options.shift()!);
  reasons[id] = Object.fromEntries(wrongs);
  return {
    id, difficulty: 'intermediate', topic, kind: 'choice', prompt,
    options: options as [string, string, string, string], answer, reveal: correct, explanation,
    code, filename, ...extra,
  };
};
export const hedoroBattleQuestions: Question[] = [
  battle('hedoro-11', 'frontend',
    '子コンポーネントが、親から受け取った title を書き換えようとしている。Vue で正しい考え方は？',
    'props は読み取り専用なので、親に変更を伝えて親の値を変える',
    [
      ['props.title に直接代入すれば親の値も変わる', 'props は子から書き換えないものです。Vue は警告を出し、親の値も変わりません。'],
      ['props を使わず子で title を ref で作り直せば親も変わる', '子で作った ref は子だけの値です。親の title とはつながりません。'],
      ['defineProps を2回書けば書き換えられる', 'defineProps を何回書いても props は読み取り専用のままです。'],
    ],
    'props は親から子への一方向。子は emit で親に伝え、親が自分の state を変える。',
    "<script setup>\nconst props=defineProps(['title'])\nfunction fix(){ props.title='直した' } // ???\n</script>",
    'ヘドロの主戦 / Vue', { track: 'vue' }),
];

export const hedoroBattleReasons: Record<string, Record<string, string>> = reasons;
