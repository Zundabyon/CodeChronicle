import type { Difficulty, Question } from './content';
import { storyPack, storyPackBackend } from './packs/story';

// Each successful repair opens only its own guard. Weapon damage cannot skip repairs.
export const bossGuardHp = 3;
// The guardian asks for project-basics; the backend pack supplies the repairs (docs/architecture/language-packs.md).
export const bossStages = storyPack.guardianStages;

export function bossQuestion(stage: number, difficulty: Difficulty): Question {
  const data = bossStages[stage];
  return { id: `guardian-repair-${stage}-${difficulty}`, difficulty, topic: storyPackBackend, pack: storyPackBackend, kind: 'cli',
    prompt: data.prompt, code: data.code, reveal: data.reveal, accepted: [data.reveal], explanation: data.explanation };
}

export function bossQuestionById(id: string): Question | undefined {
  const match = /^guardian-repair-([0-2])-(beginner|intermediate|advanced)$/.exec(id);
  return match ? bossQuestion(Number(match[1]), match[2] as Difficulty) : undefined;
}

export function bossCommandResult(stage: number, input: string): { correct: boolean; reason: string } {
  return storyPack.gradeRepair(stage, input);
}

export function bossStrike(hp: number, stage: number, damage: number): number {
  return Math.max((bossStages.length - stage - 1) * bossGuardHp, hp - damage);
}

export function bossGuardBroken(hp: number, stage: number): boolean {
  return hp <= (bossStages.length - stage - 1) * bossGuardHp;
}
