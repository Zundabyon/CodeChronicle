import {test,after} from 'node:test';
import assert from 'node:assert/strict';
import {createServer} from 'vite';

// Language packs (docs/architecture/language-packs.md): every question in exactly one pack, concepts match the lessons they came from.
const server=await createServer({server:{middlewareMode:true,hmr:false,ws:false},optimizeDeps:{noDiscovery:true,include:[]},appType:'custom'});
after(()=>server.close());
const {questions}=await server.ssrLoadModule('/src/content.ts');
const packs=['laravel','rails','react','vue','laravel-inertia','http-api'];
const ids=list=>list.map(q=>q.id).sort();
const legacyQuestions=questions.filter(q=>q.pack!=='rails');

test('every question belongs to exactly one pack and ids never repeat across packs',()=>{
  assert.equal(new Set(questions.map(q=>q.id)).size,questions.length);
  for(const q of questions)assert.ok(packs.includes(q.pack),`${q.id}: ${q.pack}`);
  const count=Object.fromEntries(packs.map(p=>[p,questions.filter(q=>q.pack===p).length]));
  assert.deepEqual(count,{laravel:290,rails:417,react:63,vue:63,'laravel-inertia':54,'http-api':54});
});

test('the pack agrees with the legacy topic, track and inertia fields',()=>{
  for(const q of questions){
    const expected=q.topic==='laravel'?'laravel':q.topic==='rails'?'rails':q.topic==='frontend'?q.track:q.inertia?'laravel-inertia':'http-api';
    assert.equal(q.pack,expected,q.id);
  }
});

test('story boss questions are exactly the ones the id prefixes used to mark',()=>{
  assert.deepEqual(ids(legacyQuestions.filter(q=>q.story)),ids(legacyQuestions.filter(q=>/^(ranger|graphius|hedoro|clown|samurai)-/.test(q.id))));
});

test('place concepts pick the same questions as the old id prefixes',()=>{
  // Packs added after the migration (rails) have no legacy prefixes to compare with.
  const questions=legacyQuestions;
  const ops={c:'create',r:'read',u:'update',d:'delete'};
  for(const [key,name] of Object.entries(ops)){
    const old=questions.filter(q=>q.topic==='laravel'&&(q.id===`basics-crud-${key}`||q.id.startsWith(`ledger-${name}-`)||q.id.startsWith(`resource-${name}-`)));
    assert.deepEqual(ids(questions.filter(q=>q.concept===`crud-${name}`&&!q.story)),ids(old),name);
  }
  const undersea=questions.filter(q=>/^(basics-crud-|ledger-|resource-)/.test(q.id));
  assert.deepEqual(ids(questions.filter(q=>/^crud(-(create|read|update|delete))?$/.test(q.concept??'')&&!q.story)),ids(undersea),'undersea');
  assert.deepEqual(ids(questions.filter(q=>q.concept==='n-plus-one')),ids(questions.filter(q=>q.id.startsWith('clown-'))),'royal gate');
});

test('the sludge lord reviews the backend and only the chosen frontend',async()=>{
  const {rangerBattles,drawSet}=await server.ssrLoadModule('/src/quests/rangerBattles.ts');
  const byId=new Map(questions.map(q=>[q.id,q]));
  assert.equal(rangerBattles.hedoro.set.length,12);
  for(const track of ['react','vue'])for(let i=0;i<40;i++){
    const drawn=drawSet(rangerBattles.hedoro,track).map(id=>byId.get(id));
    assert.equal(drawn.length,7);
    assert.ok(drawn.every(q=>!q.track||q.track===track),track);
  }
  for(const [id,battle] of Object.entries(rangerBattles))assert.ok(battle.set.length>=battle.count&&battle.hint,id);
});

test('a backend-only learner meets only backend questions, and each setting keeps its old question pool',async()=>{
  const {selectQuestion}=await server.ssrLoadModule('/src/questionSelection.ts');
  for(let i=0;i<200;i++){
    const q=selectQuestion(questions,{difficulty:['beginner','intermediate','advanced'][i%3],track:'none',inertia:i%2===0,answered:[]},()=>((i*7919)%1000)/1000);
    assert.equal(q.pack,'laravel');
  }
  // Same pools as the legacy track/inertia filter for the four old settings.
  for(const track of ['react','vue'])for(const inertia of [true,false]){
    const legacy=q=>(!q.track||q.track===track)&&(q.inertia===undefined||q.inertia===inertia);
    const {activePacks}=await server.ssrLoadModule('/src/packs/classify.ts');
    const packs=activePacks({track,inertia});
    assert.deepEqual(ids(questions.filter(q=>packs.includes(q.pack))),ids(legacyQuestions.filter(legacy)),`${track}/${inertia}`);
  }
});

test('every tablet image lives under its pack and exists',async()=>{
  const fs=await import('node:fs');
  const {dungeonLessons,lessonImage}=await server.ssrLoadModule('/src/world/dungeonLessons.ts');
  const images=Object.keys(dungeonLessons).map(lessonImage).filter(Boolean);
  assert.equal(images.length,66);
  for(const image of images){assert.match(image,/^lessons\/laravel\//);assert.ok(fs.existsSync('public/'+image),image);}
});

test('rails, the first extra backend: ordinary battles draw Rails, bosses stay complete with the story pack loaded with the game',async()=>{
  const {selectQuestion}=await server.ssrLoadModule('/src/questionSelection.ts');
  const {rangerBattles,drawSet}=await server.ssrLoadModule('/src/quests/rangerBattles.ts');
  const {memoryBattleQuestion}=await server.ssrLoadModule('/src/quests/memoryBattleQuestion.ts');
  const byId=new Map(questions.map(q=>[q.id,q]));
  for(const difficulty of ['beginner','intermediate','advanced'])for(const track of ['react','vue','none'])for(const inertia of [true,false])for(let i=0;i<30;i++){
    const learning={backend:'rails',difficulty,track,inertia,answered:[]};
    const q=selectQuestion(questions,learning,()=>((i*7919)%1000)/1000);
    assert.ok(['rails',track,'http-api'].includes(q.pack),`${q.id} ${q.pack}`);
    for(const enemy of ['memory-c-enemy-1','undersea-1','royal-1','f1'])assert.notEqual(memoryBattleQuestion(questions,learning,enemy,()=>((i*31)%100)/100).pack,'laravel');
  }
  for(const [id,battle] of Object.entries(rangerBattles)){
    const drawn=drawSet(battle,{backend:'rails',track:'vue',inertia:false}).map(id=>byId.get(id));
    assert.equal(drawn.length,battle.count,id);
    assert.ok(drawn.every(q=>['laravel','vue'].includes(q.pack)),id);
  }
  // Every Rails question carries a reason for each wrong option.
  const {wrongChoiceReason}=await server.ssrLoadModule('/src/wrongChoiceReasons.ts');
  for(const q of questions.filter(q=>q.pack==='rails'&&q.options))for(let i=0;i<4;i++)if(i!==q.answer)assert.ok(wrongChoiceReason(q,i),q.id);
});

test('the rails pack has enough boss questions for every story concept',async()=>{
  const {rangerBattles}=await server.ssrLoadModule('/src/quests/rangerBattles.ts');
  const concept={'ranger-read':'crud-read','ranger-create':'crud-create','ranger-update':'crud-update','ranger-delete':'crud-delete',graphius:'crud',hedoro:'crud-review',clown:'n-plus-one',samurai:'http-authz'};
  for(const [boss,c] of Object.entries(concept))
    assert.ok(questions.filter(q=>q.pack==='rails'&&q.story&&q.concept===c).length>=rangerBattles[boss].count,boss);
});

test('the rails guardian grades bin/rails commands and their equivalents, never running them',async()=>{
  const {gradeRepair}=await server.ssrLoadModule('/src/packs/rails/guardianStages.ts');
  for(const input of ['bin/rails generate controller Notes','rails g controller notes','./bin/rails generate controller Notes'])assert.ok(gradeRepair(0,input).correct,input);
  for(const input of ['bin/rails generate controller NotesController','php artisan make:controller NoteController','bin/rails generate model Note'])assert.ok(!gradeRepair(0,input).correct,input);
  assert.ok(gradeRepair(1,'bin/rails db:migrate').correct);assert.ok(!gradeRepair(1,'bin/rails db:migrate:status').correct);
  assert.ok(gradeRepair(2,'bin/rails restart').correct);assert.ok(!gradeRepair(2,'bin/rails tmp:clear').correct);
});

test('the rails story pack mirrors laravel: same tablets, same chapter two steps asking Rails questions',async()=>{
  const laravel=await server.ssrLoadModule('/src/packs/laravel/story.ts');
  const rails=await server.ssrLoadModule('/src/packs/rails/story.ts');
  assert.deepEqual(Object.keys(rails.tablets).sort(),Object.keys(laravel.tablets).sort());
  assert.deepEqual(rails.chapterTwoLessons.map(s=>s.id),laravel.chapterTwoLessons.map(s=>s.id),'step ids stay, so saves keep their progress');
  const byId=new Map(questions.map(q=>[q.id,q]));
  for(const step of rails.chapterTwoLessons.filter(s=>s.trigger.type==='question-answered'))assert.equal(byId.get(step.trigger.questionId)?.pack,'rails',step.id);
  assert.equal(rails.guardianStages.length,laravel.guardianStages.length);
  for(const key of Object.keys(laravel.guideLines))assert.ok(rails.guideLines[key],key);
  for(const key of ['c','r','u','d'])assert.equal(rails.roomNames[key].length,laravel.roomNames[key].length);
});

test('the rails pack has a diagram for every tablet the laravel pack illustrates',async()=>{
  const fs=await import('node:fs');
  const laravel=fs.readdirSync('public/lessons/laravel').filter(f=>f.endsWith('.png')).sort();
  assert.deepEqual(fs.readdirSync('public/lessons/rails').filter(f=>f.endsWith('.png')).sort(),laravel);
  const rails=await server.ssrLoadModule('/src/packs/rails/story.ts');assert.equal(rails.tabletImages,true);
});

test('beginners never type an answer in ordinary battles; typed fill-ins start at intermediate',async()=>{
  const {memoryBattleQuestion}=await server.ssrLoadModule('/src/quests/memoryBattleQuestion.ts');
  for(const backend of ['laravel','rails'])for(const enemy of ['f1','memory-c-enemy-1','undersea-1','royal-1'])for(let i=0;i<300;i++){
    const q=memoryBattleQuestion(questions,{backend,difficulty:'beginner',track:'react',inertia:true,answered:[]},enemy,()=>((i*7919+13)%1000)/1000);
    assert.ok(q.kind==='choice'||q.kind==='fill-choice',`${backend} ${enemy} ${q.id} ${q.kind}`);
  }
  const kinds=new Set();for(let i=0;i<500;i++)kinds.add(memoryBattleQuestion(questions,{backend:'rails',difficulty:'intermediate',track:'react',inertia:true,answered:[]},'f1').kind);
  assert.ok(kinds.has('fill-input'),'intermediate still types');
});

test('every question carries a genre from the genre maps',async()=>{
  const fs=await import('node:fs');
  const ids=new Set(['genres.json','frontend-genres.json'].flatMap(f=>JSON.parse(fs.readFileSync('docs/architecture/question-genres/'+f,'utf8')).genres.map(g=>g.id)));
  const missing=questions.filter(q=>!q.genre).map(q=>q.id),unknown=questions.filter(q=>q.genre&&!ids.has(q.genre)).map(q=>q.id+':'+q.genre);
  assert.deepEqual(missing,[]);assert.deepEqual(unknown,[]);
});
