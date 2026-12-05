import {test,after} from 'node:test';import assert from 'node:assert/strict';import {createServer} from 'vite';
const server=await createServer({server:{middlewareMode:true,hmr:false,ws:false},optimizeDeps:{noDiscovery:true,include:[]},appType:'custom'});after(()=>server.close());
const {validateSave}=await server.ssrLoadModule('/src/saveValidation.ts');
const defaults={version:1,name:'旅人',level:1,track:'react',difficulty:'beginner',inertia:true,area:'home',pos:{x:5,y:7},hp:20,mp:3,xp:0,gold:100,inventory:{woodSword:1,travelerClothes:1,herb:1},equipment:{weapon:'woodSword',armor:'travelerClothes'},openedChests:[],readBooks:[],bookmarks:{},wrong:[],answered:[],defeated:[],seen:[],correct:0,total:0,steps:0,story:'breakfast',completed:false};
test('legacy saves migrate with valid possessions and learning progress intact',()=>{
 const value={...defaults,version:undefined,name:'勇者',gold:321,readBooks:['js-variables-01'],bookmarks:{'js-variables':'js-variables-02'}};const result=validateSave(value,defaults);assert.equal(result.save.version,4);assert.equal(result.save.gold,321);assert.deepEqual(result.save.readBooks,value.readBooks);assert.match(result.notice,/移行/);assert.equal(value.version,undefined);
});
test('corrupt numbers, arrays, items and equipment recover to safe values',()=>{
 const {save,notice}=validateSave({...defaults,gold:-10,level:0,hp:999,total:0,correct:5,wrong:'bad',answered:[null,'unknown'],defeated:{},inventory:{herb:-2,unknown:1},equipment:{weapon:'unknown',armor:'ironSword'},area:'missing',pos:null},defaults);
 assert.equal(save.gold,0);assert.equal(save.level,1);assert.equal(save.hp,20);assert.equal(save.total,5);assert.deepEqual(save.wrong,[]);assert.deepEqual(save.answered,[]);assert.deepEqual(save.equipment,defaults.equipment);assert.equal(save.area,'town');assert.match(notice,/補正/);assert.equal(save.inventory.unknown,undefined);
});
test('unsupported versions and non-save objects are rejected without mutation',()=>{
 for(const value of [null,[],{},42,{...defaults,version:99}])assert.equal(validateSave(value,defaults).save,null);
});
test('quest migration round-trips version 3 without resetting progress or replaying rewards',()=>{
 const latestDefaults={...defaults,version:3,quests:{}};
 const old={...defaults,version:1,completed:true,gold:321,scholarQuestAccepted:true,scholarQuestReady:true,chapterTwo:'restore',chapterTwoStep:2};
 const first=validateSave(old,latestDefaults);assert.equal(first.save.version,4);assert.equal(first.save.gold,321);
 // Saves from before the act order (R→C→U→D) restart only chapter two.
 assert.deepEqual(first.save.quests,{'library-signboard':{step:'report'},'village-ledger':{step:'visit-village'}});assert.match(first.notice,/第二章の進行を最初に戻しました/);
 assert.equal(Object.hasOwn(first.save,'scholarQuestAccepted'),false);assert.equal(Object.hasOwn(first.save,'chapterTwo'),false);
 const reversed={...first.save,quests:Object.fromEntries(Object.entries(first.save.quests).reverse())};
 const second=validateSave(reversed,latestDefaults);assert.equal(second.notice,'');assert.equal(second.save.gold,321);assert.deepEqual(second.save.quests,first.save.quests);
});
test('unfinished chapter two from version 2 restarts while level, items, chapter one and finished chapters remain',()=>{
 const latestDefaults={...defaults,version:3,quests:{}};
 const old={...defaults,version:2,completed:true,level:5,xp:50,gold:400,inventory:{...defaults.inventory,ether:2},quests:{'library-signboard':{step:'complete'},'village-ledger':{step:'ledger-update-scope',reviewStep:'read-records'}}};
 const {save,notice}=validateSave(old,latestDefaults);
 assert.deepEqual(save.quests,{'library-signboard':{step:'complete'},'village-ledger':{step:'visit-village'}});
 assert.equal(save.level,5);assert.equal(save.gold,400);assert.equal(save.inventory.ether,2);assert.equal(save.completed,true);assert.match(notice,/第二章/);
 const done=validateSave({...old,quests:{'village-ledger':{step:'complete'}}},latestDefaults);
 assert.deepEqual(done.save.quests,{'village-ledger':{step:'complete'}});assert.equal(done.notice,'');
 const current=validateSave({...old,version:3},latestDefaults);
 assert.equal(current.save.quests['village-ledger'].step,'ledger-update-scope');assert.equal(current.notice,'');
});
test('the daily reward date survives, old saves default to unclaimed, and junk is cleared',()=>{
 const d={...defaults,version:3,quests:{},dailyRewardDate:''};
 assert.equal(validateSave({...defaults},d).save.dailyRewardDate,'');
 assert.equal(validateSave({...d,dailyRewardDate:'2026-11-15'},d).save.dailyRewardDate,'2026-11-15');
 const bad=validateSave({...d,dailyRewardDate:'<x>'},d);assert.equal(bad.save.dailyRewardDate,'');assert.match(bad.notice,/デイリー報酬/);
});

test('language packs: a backend-only learner keeps that choice, and switching packs keeps other packs\' records',()=>{
  const latest={...defaults,version:4,quests:{}};
  const none=validateSave({...defaults,version:4,track:'none'},latest);
  assert.equal(none.save.track,'none');assert.equal(none.save.version,4);
  const fromThree=validateSave({...defaults,version:3,quests:{}},latest);
  assert.equal(fromThree.save.version,4);assert.equal(fromThree.notice,'','a version 3 save moves to 4 silently');
  // Records answered under Vue survive a save that now studies React.
  const vue=validateSave({...defaults,version:4,track:'react',answered:['bc2-v-b-1','bc2-r-b-1'],wrong:['bc2-v-b-2']},latest);
  assert.deepEqual(vue.save.answered,['bc2-v-b-1','bc2-r-b-1']);assert.deepEqual(vue.save.wrong,['bc2-v-b-2']);
});
