import type { Difficulty, Question } from './content';
import { guardianStages } from './packs/laravel/guardianStages';

// Each successful repair opens only its own guard. Weapon damage cannot skip repairs.
export const bossGuardHp = 3;
// The guardian asks for project-basics; the backend pack supplies the repairs (docs/architecture/language-packs.md).
export const bossStages = guardianStages;

export function bossQuestion(stage: number, difficulty: Difficulty): Question {
  const data = bossStages[stage];
  return { id: `guardian-repair-${stage}-${difficulty}`, difficulty, topic: 'laravel', kind: 'cli',
    prompt: data.prompt, code: data.code, reveal: data.reveal, accepted: [data.reveal], explanation: data.explanation };
}

export function bossQuestionById(id: string): Question | undefined {
  const match = /^guardian-repair-([0-2])-(beginner|intermediate|advanced)$/.exec(id);
  return match ? bossQuestion(Number(match[1]), match[2] as Difficulty) : undefined;
}

export function bossCommandResult(stage: number, input: string): { correct: boolean; reason: string } {
  // Recognize explicit equivalent forms; this never runs shell commands.
  const tokens = input.trim().split(/\s+/).map(token => token.replace(/^(['"])(.*)\1$/, '$2'));
  if (tokens[0] === 'php') tokens.shift();
  if (tokens[0] === './artisan') tokens[0] = 'artisan';
  if (tokens.shift() !== 'artisan') return { correct: false, reason: 'Artisanで操作します。php artisan に続けてコマンドを入力しよう。' };
  const args = tokens.filter(token => token !== '--no-interaction' && token !== '-n');
  const valid = stage === 0 ? args.length === 2 && args[0] === 'make:controller' && args[1] === 'NoteController'
    : stage === 1 ? args[0] === 'migrate' && args.slice(1).every(token => token === '--step')
    : args.length === 1 && args[0] === 'config:clear';
  if (valid) return { correct: true, reason: bossStages[stage].restored };
  const reason = stage === 0 ? '今回はNoteControllerの標準の雛形が必要です。名前・大文字小文字・生成方法を確認しよう。'
    : stage === 1 ? '必要なのは未実行のマイグレーションの適用です。確認だけの操作や、テーブルを作り直す操作とは違います。'
    : '設定キャッシュだけが対象です。データキャッシュの削除や、他のキャッシュも消す操作とは区別しよう。';
  return { correct: false, reason };
}

export function bossStrike(hp: number, stage: number, damage: number): number {
  return Math.max((bossStages.length - stage - 1) * bossGuardHp, hp - damage);
}

export function bossGuardBroken(hp: number, stage: number): boolean {
  return hp <= (bossStages.length - stage - 1) * bossGuardHp;
}
