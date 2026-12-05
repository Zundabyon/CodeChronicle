import {test,after} from 'node:test';
import assert from 'node:assert/strict';
import {createServer} from 'vite';

// Language packs (docs/architecture/language-packs.md): every question in exactly one pack, concepts match the lessons they came from.
const server=await createServer({server:{middlewareMode:true,hmr:false,ws:false},optimizeDeps:{noDiscovery:true,include:[]},appType:'custom'});
after(()=>server.close());
const {questions}=await server.ssrLoadModule('/src/content.ts');
const packs=['laravel','react','vue','laravel-inertia','http-api'];
const ids=list=>list.map(q=>q.id).sort();

test('every question belongs to exactly one pack and ids never repeat across packs',()=>{
  assert.equal(new Set(questions.map(q=>q.id)).size,questions.length);
  for(const q of questions)assert.ok(packs.includes(q.pack),`${q.id}: ${q.pack}`);
  const count=Object.fromEntries(packs.map(p=>[p,questions.filter(q=>q.pack===p).length]));
  assert.deepEqual(count,{laravel:290,react:63,vue:63,'laravel-inertia':54,'http-api':54});
});

test('the pack agrees with the legacy topic, track and inertia fields',()=>{
  for(const q of questions){
    const expected=q.topic==='laravel'?'laravel':q.topic==='frontend'?q.track:q.inertia?'laravel-inertia':'http-api';
    assert.equal(q.pack,expected,q.id);
  }
});

test('story boss questions are exactly the ones the id prefixes used to mark',()=>{
  assert.deepEqual(ids(questions.filter(q=>q.story)),ids(questions.filter(q=>/^(ranger|graphius|hedoro|clown|samurai)-/.test(q.id))));
});

test('place concepts pick the same questions as the old id prefixes',()=>{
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
    assert.deepEqual(ids(questions.filter(q=>packs.includes(q.pack))),ids(questions.filter(legacy)),`${track}/${inertia}`);
  }
});

test('every tablet image lives under its pack and exists',async()=>{
  const fs=await import('node:fs');
  const {dungeonLessons,lessonImage}=await server.ssrLoadModule('/src/world/dungeonLessons.ts');
  const images=Object.keys(dungeonLessons).map(lessonImage).filter(Boolean);
  assert.equal(images.length,66);
  for(const image of images){assert.match(image,/^lessons\/laravel\//);assert.ok(fs.existsSync('public/'+image),image);}
});
