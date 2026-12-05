import type { CharacterName } from '../WorldCharacter';
import type { SpriteName } from '../PixelSprite';
import type { Point } from '../content';
import { PROP_ATLAS, PROP_ART_FRAMES, type PropArtName } from './propArt';
import { memoryPropVisual } from './memoryPropArt';

export const terrainSets = {
  grassland: '草原', river: '川・湖', sea: '海', cave: '洞窟', mountain: '山',
  desert: '砂漠', snow: '雪', abyss: '奈落', space: '宇宙', otherworld: '別世界',
  hell: '地獄', underworld: '冥界', ruins: '遺跡', interior: '室内',
} as const;
export type TerrainSet = keyof typeof terrainSets;

// Sizes and anchors are measured in map cells, independently of image pixels.
export type Visual = {
  width: number; height: number; anchor: Point;
} & (
  | { renderer: 'image'; src: string }
  | { renderer: 'atlas'; src:string; sourceWidth:number; sourceHeight:number; frame:readonly [number,number,number,number] }
  | { renderer: 'person'; name: CharacterName }
  | { renderer: 'sprite'; name: SpriteName }
  | { renderer: 'text'; text: string }
);
export type TerrainDefinition = {
  category: 'terrain'; label: string; set: TerrainSet;
  color: string; image?: string; fallbackImage?: string; minimap: string;
  walkable: boolean; enemyAllowed: boolean;
  connection?: 'road' | 'sand' | 'water'; overlay?: Visual; transparentOnBackdrop?:boolean;
};
export type ObjectDefinition = {
  category: 'prop' | 'building' | 'character'; label: string; visual: Visual;
  blockedCells: Point[]; layer: 'ground' | 'depth' | 'overhead';
  minimap?: string;
};
const image = (src: string, width = 1, height = 1, anchor: Point = {x: .5, y: 1}): Visual =>
  ({renderer: 'image', src: `maps/${src}`, width, height, anchor});
const propArt=(name:PropArtName,width=1,height=1,anchor:Point={x:.5,y:1}):Visual=>({
  renderer:'atlas',src:PROP_ATLAS.src,sourceWidth:PROP_ATLAS.width,sourceHeight:PROP_ATLAS.height,
  frame:PROP_ART_FRAMES[name],width,height,anchor,
});
const terrain = (label: string, set: TerrainSet, color: string, minimap: string,
  options: Partial<Omit<TerrainDefinition, 'category' | 'label' | 'set' | 'color' | 'minimap'>> = {},
): TerrainDefinition => ({category: 'terrain', label, set, color, minimap, walkable: true, enemyAllowed: true, ...options});
const prop = (label: string, visual: Visual, blocks = true, layer: ObjectDefinition['layer'] = 'depth', minimap?: string): ObjectDefinition =>
  ({category: 'prop', label, visual, blockedCells: blocks ? [{x:0,y:0}] : [], layer, minimap});

export const terrainChips = {
  grass: terrain('草地', 'grassland', '#459149', '#79a65a', {image:'maps/grass-64.png'}),
  meadow: terrain('花の草地', 'grassland', '#86a84b', '#a2b767', {image:'maps/grass-64.png'}),
  road: terrain('土の道', 'grassland', '#b78a50', '#c8ad83', {image:'maps/path-64.png',connection:'road'}),
  sand: terrain('砂地', 'desert', '#d8b26c', '#dab56d', {image:'maps/desert-sand-64.png',connection:'sand'}),
  river: terrain('川・湖の水面', 'river', '#1262b4', '#347cb5', {image:'maps/water-64.png',connection:'water',walkable:false,enemyAllowed:false}),
  sea: terrain('海の水面', 'sea', '#1262b4', '#347cb5', {image:'maps/water-64.png',connection:'water',walkable:false,enemyAllowed:false}),
  mountain: terrain('山地', 'mountain', '#606968', '#777985', {walkable:false,enemyAllowed:false,overlay:image('mountain-64.png',1.1,1.1)}),
  fieldBoundary: terrain('世界の外縁', 'mountain', '#365453', '#223849', {walkable:false,enemyAllowed:false,overlay:image('mountain-64.png',1.1,1.1)}),
  // Theme tiles may not exist yet; the colour (floors) or stone wall (walls) shows until they load.
  forestFloor: terrain('森の床','ruins','#725237','#a98250',{image:'maps/dungeon-forest-floor-64.png'}),
  lakeFloor: terrain('湖の床','ruins','#344f72','#6388bc',{image:'maps/dungeon-lake-floor-64.png'}),
  mountainFloor: terrain('山の床','ruins','#345d55','#5f9c8b',{image:'maps/dungeon-mountain-floor-64.png'}),
  desertFloor: terrain('砂漠の床','ruins','#503e63','#9276ac',{image:'maps/dungeon-desert-floor-64.png'}),
  forestWall: terrain('森の壁','ruins','#282530d4','#3a3741',{image:'maps/dungeon-forest-wall-64.png',fallbackImage:'maps/props/stone-wall.svg',walkable:false,enemyAllowed:false}),
  lakeWall: terrain('湖の壁','ruins','#282530d4','#3a3741',{image:'maps/dungeon-lake-wall-64.png',fallbackImage:'maps/props/stone-wall.svg',walkable:false,enemyAllowed:false}),
  mountainWall: terrain('山の壁','ruins','#282530d4','#3a3741',{image:'maps/dungeon-mountain-wall-64.png',fallbackImage:'maps/props/stone-wall.svg',walkable:false,enemyAllowed:false}),
  desertWall: terrain('砂漠の壁','ruins','#282530d4','#3a3741',{image:'maps/dungeon-desert-wall-64.png',fallbackImage:'maps/props/stone-wall.svg',walkable:false,enemyAllowed:false}),
  underseaFloor: terrain('海底の床','ruins','#2f5866','#4f8c9c',{image:'maps/undersea-floor-64.png'}),
  underseaWall: terrain('海底の壁','ruins','#1c2c3cd4','#22384a',{image:'maps/undersea-wall-64.png',fallbackImage:'maps/props/stone-wall.svg',walkable:false,enemyAllowed:false}),
  cityCobble: terrain('王都の石畳','ruins','#6b6a6e','#8a8580',{image:'maps/city-cobble-64.png',fallbackImage:'maps/props/stone-floor.svg'}),
  cityWall: terrain('王都の街壁','ruins','#2b2a30d4','#3d3a40',{image:'maps/city-wall-64.png',fallbackImage:'maps/props/stone-wall.svg',walkable:false,enemyAllowed:false}),
  stoneFloor: terrain('遺跡の床', 'ruins', '#706d79', '#706d79', {image:'maps/props/stone-floor.svg'}),
  stoneWall: terrain('遺跡の壁', 'ruins', '#282530d4', '#3a3741', {image:'maps/props/stone-wall.svg',walkable:false,enemyAllowed:false}),
  woodFloor: terrain('板張りの床', 'interior', '#805a3a', '#805a3a', {image:'maps/wood-floor-64.png'}),
} satisfies Record<string,TerrainDefinition>;
export type TerrainId = keyof typeof terrainChips;

export const propChips = {
  memoryDoor: prop('記憶の封印扉',memoryPropVisual('door',1,1.45),false,'depth','#ddbb74'),
  memoryDoorOpen: prop('開いた記憶の扉',memoryPropVisual('doorOpen',1,1.45),false,'depth','#87c8ac'),
  memorySpring: prop('記憶の回復泉',memoryPropVisual('spring',1.6,1.4),true,'depth','#7bddf0'),
  libraryHall: prop('図書館の渡り廊下',image('props/library-hall.svg',1.8,1.1),false,'overhead'),
  stairs: prop('図書館の階段',image('props/stairs.svg'),false,'ground'),
  diningTable: {...prop('食卓',propArt('table',2,1.2,{x:0,y:1})),blockedCells:[{x:0,y:0},{x:1,y:0}]},
  chair: prop('木の椅子',propArt('chair',.8,.9)),
  rug: prop('織物の敷物',propArt('rug',3,2,{x:0,y:1}),false,'ground'),
  plant: prop('鉢植え',propArt('plant',.85,1.1)),
  barrel: prop('樽',propArt('barrel',.9,1)),
  crate: prop('木箱',propArt('crate',.95,.95)),
  flowers: prop('花壇',propArt('flowers',1.2,.85),false,'ground'),
  bench: {...prop('ベンチ',propArt('bench',2,1,{x:0,y:1})),blockedCells:[{x:0,y:0},{x:1,y:0}]},
  well: {...prop('石造りの井戸',propArt('well',2,2,{x:0,y:1})),blockedCells:[{x:0,y:0},{x:1,y:0},{x:0,y:-1},{x:1,y:-1}]},
  stove: prop('かまど',propArt('stove',1,1.3)),
  books: prop('積まれた本',propArt('books',.85,.8)),
  potions: prop('薬瓶の棚',propArt('potions',1,1.2)),
  tree: prop('木',image('tree-64.png',1.55,1.55),true,'depth','#2d6a3d'),
  cactus: prop('サボテン',image('cactus-64.png',1.15,1.3),true,'depth','#799054'),
  lessonTablet: prop('解説の石板',image('lesson-tablet-64.png',.92,.92)),
  signboard: prop('立て看板',image('signboard-64.png',.95,.95)),
  signboardNotice: prop('張り紙の掲示板',image('signboard-notice-64.png',.95,.95)),
  chest: prop('宝箱',image('chest-64.png',.92,.92)),
  dresser: prop('タンス',image('dresser-64.png',.92,.92)),
  bed: prop('ベッド',image('bed-64.png',.92,.92)),
  shelf: prop('棚',image('shelf-64.png',.92,.92)),
  toolRack: prop('道具掛け',image('tool-rack-64.png',.78,.78),false,'overhead'),
  wallSword: prop('飾り剣',image('wall-sword-64.png',.78,.78),false,'overhead'),
  lantern: prop('灯り',image('lantern-64.png'),false),
  wallLantern: prop('壁掛けの灯り',image('lantern-64.png',.55,.55),false,'overhead'),
  forestDecoA: prop('forestの小物A',image('dungeon-forest-deco-a-64.png',.9,.9),false),
  forestDecoB: prop('forestの小物B',image('dungeon-forest-deco-b-64.png',.9,.9),false),
  lakeDecoA: prop('lakeの小物A',image('dungeon-lake-deco-a-64.png',.9,.9),false),
  lakeDecoB: prop('lakeの小物B',image('dungeon-lake-deco-b-64.png',.9,.9),false),
  mountainDecoA: prop('mountainの小物A',image('dungeon-mountain-deco-a-64.png',.9,.9),false),
  mountainDecoB: prop('mountainの小物B',image('dungeon-mountain-deco-b-64.png',.9,.9),false),
  desertDecoA: prop('desertの小物A',image('dungeon-desert-deco-a-64.png',.9,.9),false),
  desertDecoB: prop('desertの小物B',image('dungeon-desert-deco-b-64.png',.9,.9),false),
  underseaDrip: prop('したたる泥水',image('undersea-drip-64.png',.9,.9),false),
  underseaBones: prop('古い骨の山',image('undersea-bones-64.png',.9,.9),false),
  underseaWreck: prop('朽ちた船材',image('undersea-wreck-64.png',.9,.9),false),
  underseaBooks: prop('朽ちた本の山',image('undersea-books-64.png',.9,.9),false),
  underseaEyes: prop('暗がりの目',image('undersea-eyes-64.png',.9,.9),false),
  underseaChains: prop('錆びた鎖',image('undersea-chains-64.png',.9,.9),false),
  sign: prop('看板',{renderer:'text',text:'',width:1,height:.4,anchor:{x:.5,y:1}},false,'overhead'),
} satisfies Record<string,ObjectDefinition>;
export type PropId = keyof typeof propChips;

const houseFootprint = Array.from({length:20},(_,i)=>({x:i%5,y:Math.floor(i/5)}))
  .filter(point=>point.x!==2||point.y!==3);
export const buildingChips = {
  house: {category:'building',label:'家',visual:image('house-town-320x256.png',5,4,{x:0,y:0}),blockedCells:houseFootprint,layer:'depth'},
  libraryWest: {category:'building',label:'図書館 西棟',visual:image('props/library-west.svg',5,4,{x:0,y:0}),blockedCells:houseFootprint,layer:'depth'},
  libraryEast: {category:'building',label:'図書館 東棟',visual:image('props/library-east.svg',5,4,{x:0,y:0}),blockedCells:houseFootprint,layer:'depth'},
  church: {category:'building',label:'教会',visual:image('church-town-320x256.png',5,4,{x:0,y:0}),blockedCells:houseFootprint,layer:'depth'},
  villageGate: {category:'building',label:'山里の入口',visual:image('house-town-320x256.png',3,2.4,{x:0,y:0}),blockedCells:[],layer:'depth',minimap:'#efcd82'},
  ruinsGate: {category:'building',label:'遺跡の門',visual:image('ruins-gate-128.png',3,3,{x:0,y:0}),blockedCells:[],layer:'depth',minimap:'#a675d0'},
  plasterWall: {category:'building',label:'室内の壁',visual:image('plaster-wall-64.png',1,1,{x:0,y:0}),blockedCells:[{x:0,y:0}],layer:'ground'},
} satisfies Record<string,ObjectDefinition>;
export type BuildingId = keyof typeof buildingChips;

const person = (name: CharacterName, label: string): ObjectDefinition => ({category:'character',label,
  visual:{renderer:'person',name,width:.88,height:1.12,anchor:{x:.5,y:1}},blockedCells:[{x:0,y:0}],layer:'depth'});
const enemy = (name: SpriteName, label: string): ObjectDefinition => ({category:'character',label,
  visual:{renderer:'sprite',name,width:.875,height:.875,anchor:{x:.5,y:.5}},blockedCells:[{x:0,y:0}],layer:'depth'});
export const characterChips = {
  knight:person('knight','謎の騎士'), hero:person('hero','主人公'), elder:person('elder','長老'), scholar:person('scholar','学者'),
  child:person('child','子ども'), priest:person('priest','司祭'), wanderer:person('wanderer','旅人'),
  father:person('father','男性'), mother:person('mother','女性'),
  fumi:person('fumi','フミ'), graphius:person('graphius','記録卿グラフィウス'),
  'ranger-read':person('ranger-read','ノゾミ・ブルー'), 'ranger-create':person('ranger-create','ツクネ・アンバー'),
  'ranger-update':person('ranger-update','ヌリエ・ジェイド'), 'ranger-delete':person('ranger-delete','ケシ・パープル'),
  hedoro:person('hedoro','ヘドロの主・スパゲッティ'),
  clown:person('clown','道化師エヌコイールイーチ'),
  samurai:person('samurai','機巧侍ステータス'),
  slime:enemy('slime','スライム'), bat:enemy('bat','コウモリ'), ghost:enemy('ghost','幽霊'),
  shadow:enemy('shadow','影'), memory:enemy('memory','記憶'), guardian:enemy('guardian','守護者'),
  crab:enemy('crab','カニ'), wolf:enemy('wolf','狼'), treant:enemy('treant','木の魔物'),
  moth:enemy('moth','蛾'), beetle:enemy('beetle','甲虫'), scorpion:enemy('scorpion','サソリ'),
  cactus:enemy('cactus','サボテンの魔物'), serpent:enemy('serpent','蛇'), golem:enemy('golem','ゴーレム'),
  wisp:enemy('wisp','迷い火'), skeleton:enemy('skeleton','骸骨'), mimic:enemy('mimic','ミミック'),
  imp:enemy('imp','インプ'), jelly:enemy('jelly','クラゲ'), raven:enemy('raven','カラス'),
} satisfies Record<string,ObjectDefinition>;
export type CharacterId = keyof typeof characterChips;

export const chipCatalog = {terrain:terrainChips,prop:propChips,building:buildingChips,character:characterChips};
