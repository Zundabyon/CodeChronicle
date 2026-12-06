import * as laravel from './laravel/story';
import { storyBackend, type Backend } from './classify';

// The story's content comes from one story-ready backend pack (docs/architecture/language-packs.md).
export type StoryPack = typeof laravel;
const storyPacks: Record<Backend, StoryPack | undefined> = { laravel, rails: undefined };
/** The backend saved on this device, read once when the game loads. */
function savedBackend(): Backend {
  try {
    const backend = JSON.parse(globalThis.localStorage?.getItem('code-chronicle-save-v1') ?? 'null')?.backend;
    return backend === 'rails' ? 'rails' : 'laravel';
  } catch { return 'laravel'; }
}
// shortcut: maps and quests are built when the game loads, so the story pack is fixed then and switching
// to a backend with a different story reloads the page (App.tsx changePacks); make the story content reactive if reloads get in the way.
export const storyPackBackend: Backend = storyBackend(savedBackend());
export const storyPack: StoryPack = storyPacks[storyPackBackend] ?? laravel;
