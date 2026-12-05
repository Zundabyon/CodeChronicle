import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

// The story never names a framework or its API; that text lives in the language packs (docs/architecture/language-packs.md).
// HTTP status codes, CRUD and N+1 are shared words the story may use. The library and the backstage episodes are exceptions.
const banned=/Laravel|Eloquent|Route::|artisan|Policy|authorize|->with\(|::with\(|hasMany|belongsTo|Inertia|React|Vue\b|Blade|useState|defineProps|\.php\b|\b(index|show|create|store|edit|update|destroy)\b/;
const storyFiles=['src/story.ts','src/quests/chapterScenes.ts','src/quests/definitions.ts','src/quests/heroReplies.ts','src/battleBanter.ts','src/enemyAbilities.ts','src/quests/rangerBattles.ts',
  ...fs.readdirSync('src/world').filter(f=>f.endsWith('.ts')).map(f=>'src/world/'+f)];
// String literals only: identifiers, imports and comments may name the pack they read from.
const strings=text=>[...text.replace(/^\s*\/\/.*$/gm,'').replace(/^import .*$/gm,'').matchAll(/'(?:[^'\\\n]|\\.)*'|`(?:[^`\\]|\\.)*`/g)].map(m=>m[0]);

test('story and world text names no framework or framework API',()=>{
  for(const file of storyFiles){
    const hits=strings(fs.readFileSync(file,'utf8')).filter(s=>banned.test(s)&&!/^'[\w.\/-]+'$/.test(s));
    assert.deepEqual(hits,[],file);
  }
});
