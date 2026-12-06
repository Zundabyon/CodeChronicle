import { storyPack } from '../packs/story';
const { roomNames } = storyPack;
import type { Area, Point } from '../content';
import type { TerrainId, PropId } from './catalog';
import { memoryDungeonLayouts } from './memoryDungeonLayouts';
export type MemoryDungeon = {
  key:'c'|'r'|'u'|'d'; operation:string; area:Area; name:string; region:string;
  gate:Point; color:string; floor:TerrainId; wall:TerrainId; deco:[PropId,PropId]; theme:PropId; summary:string;
  path:number[][]; trials:number[][]; doors:number[][]; roomNames:string[];
};
type MemoryDungeonInfo = Omit<MemoryDungeon,'path'|'trials'|'doors'>;
const info:MemoryDungeonInfo[] = [
  {key:'c',operation:'Create',area:'crudCreate',name:'創生の工房',region:'深緑の森',gate:{x:27,y:60},color:'#eebd71',floor:'forestFloor',wall:'forestWall',deco:['forestDecoA','forestDecoB'],theme:'crate',
    summary:'新しい命を名簿へ。入力を確かめ、記録を保存する。',
    roomNames:roomNames.c},
  {key:'r',operation:'Read',area:'crudRead',name:'読解の書庫',region:'鏡の湖',gate:{x:47,y:17},color:'#93c9ff',floor:'lakeFloor',wall:'lakeWall',deco:['lakeDecoA','lakeDecoB'],theme:'shelf',
    summary:'眠る記録を読み解く。条件と取得結果を照合する。',
    roomNames:roomNames.r},
  {key:'u',operation:'Update',area:'crudUpdate',name:'改変の回廊',region:'石鳴り山脈',gate:{x:86,y:41},color:'#95e3c7',floor:'mountainFloor',wall:'mountainWall',deco:['mountainDecoA','mountainDecoB'],theme:'books',
    summary:'書き換えの術を学ぶ。対象を絞り、変化を確かめる。',
    roomNames:roomNames.u},
  {key:'d',operation:'Delete',area:'crudDelete',name:'忘却の墓所',region:'陽炎の砂漠',gate:{x:109,y:62},color:'#c5a6ee',floor:'desertFloor',wall:'desertWall',deco:['desertDecoA','desertDecoB'],theme:'lantern',
    summary:'残すべき記憶を守る。不要な行だけを見極めて消す。',
    roomNames:roomNames.d},
];
// Route, seals and doors come from the v3 layout so every consumer shares one set of coordinates.
export const memoryDungeons:MemoryDungeon[] = info.map(d=>{
  const {path,trials,doors}=memoryDungeonLayouts[d.key];
  return {...d,path,trials,doors};
});
export const trialNpcId=(key:string,index:number)=>'memory-'+key+'-trial-'+index;
export const altarNpcId=(key:string)=>'memory-'+key+'-altar';
