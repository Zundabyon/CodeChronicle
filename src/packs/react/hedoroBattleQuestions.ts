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
  // 第一章の基礎（フロント）
  battle('hedoro-10', 'frontend',
    'ボタンを押しても数字が増えない React のコード。直し方は？',
    'count++ ではなく setCount(count + 1) で更新する',
    [
      ['useState をやめて let count = 0 にする', '普通の変数は変えても再描画されません。画面に反映するには state とその setter が必要です。'],
      ['count を props で受け取る', 'props は親から渡される読み取り専用の値で、子が書き換えるものではありません。'],
      ['onClick を onclick に書き換える', 'JSX のイベントは onClick と書きます。問題はイベント名ではなく、state の更新方法です。'],
    ],
    'state を直接 count++ で書き換えても React は再描画しない。setter の setCount で新しい値を渡す。',
    'const [count,setCount]=useState(0)\nreturn <button onClick={()=>{count++}}>{count}</button>',
    'ヘドロの主戦 / React', { track: 'react' }),
];

export const hedoroBattleReasons: Record<string, Record<string, string>> = reasons;
