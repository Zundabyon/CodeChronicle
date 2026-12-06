import { isMemoryDoorOpen, memoryDoorHint, restoreMemoryPosition, memoryWarpTarget } from './quests/memoryGates';
import { dungeonLessons, isLessonRead, lessonImage, lessonReadId } from './world/dungeonLessons';
import { LessonList } from './quests/LessonList';
import { QuestStudyPanel } from './quests/QuestStudyPanel';
import type { QuestStudy } from './quests/studyTypes';
import { memoryBattleQuestion } from './quests/memoryBattleQuestion';
import { rangerBattles, drawSet } from './quests/rangerBattles';
import { activePacks, hasInertia, storyBackend, storyReadyBackends, type Backend, type Frontend } from './packs/classify';
import { storyPackBackend } from './packs/story';
import { fumiLine, villagerLines } from './quests/definitions';
import './questLearning.css';
import './chapterStart.css';
import { LevelUpCue, type LevelUpEvent } from './LevelUpCue';
import { RecoveryCue, type RecoveryEvent } from './RecoveryCue';
import { battleTiming, type BattleImpact } from './battleTiming';
import { TravelMap, type MapTab } from './TravelMap';
import { QuestJournal, QuestStartButtons } from './quests/QuestJournal';
import { useQuests } from './quests/useQuests';
import { chapterObjective, hasStartedChapter } from './quests/engine';
import type { QuestStates } from './quests/types';
import { reviewSchedule } from './reviewSchedule';
import { DialogueHistoryPanel } from './DialogueHistoryPanel';
import { appendDialogueLog, type DialogueLogEntry } from './dialogueLog';
import { wrongChoiceReason } from './wrongChoiceReasons';
import { relatedBook } from './bookQuestions';
import { recordLearning, type LearningRecords } from './learningRecords';
import { LearningRecordPanel } from './LearningRecordPanel';
import { validateSave } from './saveValidation';
import { LearningSession, localDay, dailyRewardXp, type LearningSessionState } from './LearningSession';
import { SaveTransfer } from './SaveTransfer';
import { SaveStatus } from './SaveStatus';
import { nearbyInteraction } from './world/interactions';
import { ResumeSummary } from './ResumeSummary';
import { LearningSetupHelp } from './LearningSetupHelp';
import './learningSetupHelp.css';
import { claimChest } from './chests';
import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { abilityDamage, abilityOf, afterAnswer, initialAbilityState, nextQuestion as abilityNextQuestion, sealed, type AbilityState } from './enemyAbilities';
import { enemyStats, heroAttack, heroDefense, scaledXp, type EnemyStats } from './enemyStats';
import { areaLabel, difficultyLabel, houses, questions as bundledQuestions, type Area, type Difficulty, type Enemy, type HouseArea, type Npc, type Point, type Question } from './content';
import { worldMaps as maps, canWalkOnMap, eventAt, dungeonFieldReturn, restoreMapPosition } from './world/maps';
import { CharacterPortrait, StandingArt, standingUrl } from './CharacterPortrait';
import { chapterTwoAttack, underseaEntrance, underseaTunnel, underseaShore, royalGateArrival } from './quests/chapterScenes';
import { underseaBossNpcId, underseaBossCells, underseaReturnLanding, underseaVillageLanding } from './world/undersea';
import { royalGateBossNpcId, royalGateBossCells } from './world/royalGate';
import { chapterTwoAct, villageFoeVisible } from './quests/definitions';
import './storyStage.css';
import { TitleScreen } from './TitleScreen';
import { WorldScene, villageScarBlocks, fallenVillagerWords } from './WorldScene';
import { canLeaveTown, storyNpcs, wakingScene, breakfastScene, mayorScene, knightScene, rescueScene, type StoryStage, type StoryLine } from './story';
import { BACKSTAGE_ALL_OPEN, backstageMeetings } from './quests/backstageMeetings';
import { heroReply } from './quests/heroReplies';
import { ControlsGuide } from './ControlsGuide';
import { DialogueChoices } from './DialogueChoices';
import { moveButtonFocus } from './keyboardNavigation';
import { activateButtonShortcut } from './keyboardShortcuts';
import { BattleStage, battleLocation } from './BattleStage';
import { bossStages, bossGuardHp, bossQuestion, bossQuestionById, bossCommandResult, bossStrike, bossGuardBroken } from './bossBattle';
import { BattleEncounter } from './BattleEncounter';
import { QuestionCode } from './QuestionCode';
import { LibraryPanel } from './LibraryPanel';
import { libraryShelves, type LibraryShelf } from './library';
import { ReviewRoom } from './ReviewRoom';
import { selectQuestion, shuffleChoices, isChoiceQuestion, isFillQuestion, inputIsCorrect } from './questionSelection';
import { chooseHeroTechnique, type HeroTechnique } from './heroTechniques';
import { enemyAt, moveEnemies, rollGoldenEnemies, spawnEnemies, type EnemyPositions } from './enemyMovement';
import { items, type Equipment, type Inventory, type ItemId, type ShopType } from './items';
import { DresserPanel, InventoryPanel, ShopPanel } from './AdventurePanels';
import { useAudio } from './audio/useAudio';
import { sceneBgm } from './audio/bgmBank';
const SfxDesigner = lazy(() => import('./dev/SfxDesigner').then(m => ({ default: m.SfxDesigner })));
const BgmDesigner = lazy(() => import('./dev/BgmDesigner').then(m => ({ default: m.BgmDesigner })));
const TabletGallery = lazy(() => import('./TabletGallery').then(m => ({ default: m.TabletGallery })));
const MonsterBook = lazy(() => import('./MonsterBook').then(m => ({ default: m.MonsterBook })));
const FlagSwitches = lazy(() => import('./dev/FlagSwitches').then(m => ({ default: m.FlagSwitches })));

type Phase = 'title' | 'prologue' | 'setup' | 'world' | 'encounter' | 'battle' | 'church' | 'review-room' | 'epilogue' | 'clear' | 'backstage';
type Save = { quests:QuestStates; dialogueLog:DialogueLogEntry[]; learningRecords:LearningRecords; version:number; story:StoryStage; name: string; backend: Backend; track: Frontend; difficulty: Difficulty; inertia: boolean; area: Area; pos: Point; hp: number; mp: number; xp: number; level: number; gold:number; inventory:Inventory; equipment:Equipment; dresserOpened:boolean; openedChests:string[]; readBooks:string[]; bookmarks:Record<string,string>; lastSavedAt?:number; dailyRewardDate:string; defeated: string[]; wrong: string[]; seen: string[]; answered: string[]; bossDefeated: boolean; magicUsed: boolean; completed: boolean; steps: number; correct: number; total: number };
type Dialogue = { study?:QuestStudy; answered?:boolean; correct?:boolean; question?: Question; speaker: string; face: string; lines: (string|StoryLine)[]; index: number; choices?: {label:string; response:string;correct?:boolean;onChoose?:()=>void}[]; onEnd?: () => void };
type Battle = { impact?:BattleImpact; submitted?:string|number; enemy: Enemy; hp: number; maxHp: number; question: Question; answered: boolean; correct: boolean; eliminated: number | null; rounds: number; fromReview?: boolean; banterSeed: number; heroTechnique: HeroTechnique | null; bossStage: number; hints: number; set?: string[]; stats: EnemyStats; ability: AbilityState; elite?: boolean };

const STORAGE = 'code-chronicle-save-v1';
const BACKUP_STORAGE='code-chronicle-save-backup-v1';
const maxHp = (level: number) => 20 + (level - 1) * 5;
const maxMp = (level: number) => 3 + Math.floor((level - 1) / 2);
const rollDamage = (minimum: number, maximum: number) => minimum + Math.floor(Math.random() * (maximum - minimum + 1));
// Frontend packs a learner can pick; the backend is laravel for now (docs/architecture/language-packs.md).
const PENDING_START='road-of-engineer-pending-start';
const frontendChoices:[Frontend,string][]=[['react','React + TypeScript'],['vue','Vue + TypeScript'],['none','なし（裏側だけ）']];
const backendChoices:[Backend,string][]=[['laravel','Laravel'],['rails','Ruby on Rails']];
const backendName=(backend:Backend)=>backend==='rails'?'Rails':'Laravel';
// A backend that is not story-ready still gets complete boss battles: they use Laravel.
const backendNote=(backend:Backend)=>storyReadyBackends.includes(backend)?'':'お試し版：通常の戦闘と復習で出ます。物語のボス戦・石板はLaravelのままです。';
const initialSave = (): Save => ({ quests:{}, dialogueLog:[], learningRecords:{}, version:4, story:'breakfast', name: '旅人', backend: 'laravel', track: 'react', difficulty: 'beginner', inertia: true, area: 'home', pos: maps.home.entry, hp: 20, mp: 3, xp: 0, level: 1, gold:100, inventory:{woodSword:1,travelerClothes:1,herb:1}, equipment:{weapon:'woodSword',armor:'travelerClothes'}, dresserOpened:false, openedChests:[], readBooks:[], bookmarks:{}, dailyRewardDate:'', defeated: [], wrong: [], seen: [], answered: [], bossDefeated: false, magicUsed: false, completed: false, steps: 0, correct: 0, total: 0 });
const validateIncomingSave=(value:unknown)=>{
  const result=validateSave(value,initialSave());
  if(result.save){
    const restored=restoreMemoryPosition(maps[result.save.area],restoreMapPosition(maps[result.save.area],result.save.pos),result.save.quests);
    if(!same(result.save.pos,restored))result.notice+=' 現在地を通れる場所に戻しました。';
    result.save.pos=restored;
  }
  return result;
};
const loadSave = (storageKey=STORAGE):{save:Save|null;notice:string}=>{
  try {
    const raw=localStorage.getItem(storageKey);if(!raw)return {save:null,notice:''};
    return validateIncomingSave(JSON.parse(raw));
  }catch{return {save:null,notice:'保存データを読み込めませんでした。元のデータは変更していません。'};}
};
const same = (a: Point, b: Point) => a.x === b.x && a.y === b.y;
const walkable = (area: Area, p: Point, quests:QuestStates={}) => {
  const action=eventAt(maps[area],p,'enter')?.action;
  return canWalkOnMap(maps[area],p) && (action?.kind!=='memory-door'||isMemoryDoorOpen(quests,action.npcId))
    && !(area==='village'&&villageScarBlocks(chapterTwoAct(quests),p))
    && !(area==='undersea'&&villageFoeVisible(underseaBossNpcId,quests)&&underseaBossCells.some(cell=>same(cell,p)))
    && !(area==='royalGate'&&villageFoeVisible(royalGateBossNpcId,quests)&&royalGateBossCells.some(cell=>same(cell,p)));
};
const neighbors = (p: Point): Point[] => [{x:p.x,y:p.y-1},{x:p.x+1,y:p.y},{x:p.x,y:p.y+1},{x:p.x-1,y:p.y}];
function pathfind(area: Area, start: Point, goal: Point, defeated: string[], positions: EnemyPositions, story:StoryStage='legacy', quests:QuestStates={}): Point[] {
  const queue: Point[] = [start], seen = new Set([`${start.x},${start.y}`]), parents = new Map<string,string>();
  for(let head=0;head<queue.length;head++) {
    const p = queue[head];
    if (same(p,goal)) { const path: Point[] = []; let key = `${p.x},${p.y}`; while (key !== `${start.x},${start.y}`) { const [x,y] = key.split(',').map(Number); path.unshift({x,y}); key = parents.get(key)!; } return path; }
    for (const next of neighbors(p)) { const key = `${next.x},${next.y}`; const blocked=storyNpcs(maps[area].npcs,story,quests).some(n=>same(n,next)) || !!enemyAt(area,next,positions,defeated); if (!seen.has(key) && walkable(area,next,quests) && !blocked && (same(next,goal) || eventAt(maps[area],next,'enter')?.action.kind!=='transition')) { seen.add(key); parents.set(key,`${p.x},${p.y}`); queue.push(next); } }
  }
  return [];
}


const prologue = [
  {speaker:'語り手',face:'📜',title:'知識が世界を照らした時代',text:'千年前。人々は「コード」と呼ばれる知識で、城を築き、遠くの誰かと言葉を交わした。\nAIと呼ばれた魔法は、人の知恵を広げ、日々の暮らしを支えていた。'},
  {speaker:'語り手',face:'📜',title:'奪われた言葉',text:'その光を恐れた魔王は、書物から言葉を、記憶から術を奪った。\n人々は知識を守るため、魔王をAIの力ごと深い門の向こうへ封じた。'},
  {speaker:'語り手',face:'📜',title:'封印のひび',text:'千年後、忘れられた遺跡の封印に亀裂が走る。\n目覚めた魔王は、人々の知識を再び奪い始めた。大切な言葉も記憶も、少しずつ失われていく。'},
  {speaker:'語り手',face:'📜',title:'燃える故郷',text:'青い屋根の城下町は、ある夜、炎に包まれた。\n鐘の音とともに人々が逃げ惑う。幼い主人公は、崩れた通りにひとり取り残された。'},
  {speaker:'語り手',face:'📜',title:'迫る影',text:'瓦礫の向こうから魔王の影が伸びる。足がすくみ、声も出ない。\nそのとき、聞き慣れた足音が炎の中を駆けてきた。'},
  {speaker:'父',face:'🧔',title:'父の背中',text:'「ここは俺が食い止める。お前は走れ！」\n父は剣を抜き、幼い主人公を背にかばった。「知識の扉を開け。忘れた言葉は、きっと取り戻せる」'},
  {speaker:'母',face:'👩',title:'母との約束',text:'「生きて。あなたが覚えたことは、誰にも奪わせないで」\n母は小さな手を握り、森へ続く道を示した。両親は主人公を逃がし、燃える町に残った。'},
  {speaker:'語り手',face:'📜',title:'十年後、旅立ちの朝',text:'十年が過ぎた。生き延びた人々は、新しい町を築いた。\n主人公は、両親があの夜に命を落としたのだと信じている。その思いを抱えながら、自宅で朝を迎える。今日も、育ての親が待つ旅籠へ向かうはずだった。'},
] as const;
const difficultyDetails: Record<Difficulty,{summary:string;examples:string}> = {
  beginner: {summary:'用語と基本のしくみを知る',examples:'コンポーネント、Laravelのルート、画面との連携など'},
  intermediate: {summary:'コードを読んで使い方を考える',examples:'state / ref の更新、ルートの読み方、データ取得など'},
  advanced: {summary:'実装や設計の判断をする',examples:'状態の共有、公開するデータ、認証や検証など'},
};
const difficulties: Difficulty[] = ['beginner','intermediate','advanced'];
// Face-to-face staging: the speaker stands forward; the last other speaker stays dimmed on the opposite side. First speaker is on the left.
type StageSlot={side:'left'|'right';speaker:string;name:string;active:boolean};
export function standingPair(lines:(StoryLine|string)[],index:number):StageSlot[] {
  const slots:Partial<Record<'left'|'right',StageSlot>>={};let last:'left'|'right'|undefined;let active:'left'|'right'|undefined;
  for(const line of lines.slice(0,index+1)){
    const name=typeof line==='string'?undefined:line.standing??line.face;
    if(typeof line==='string'||!name||!standingUrl(name)){active=undefined;continue;}
    const side=slots.left?.speaker===line.speaker?'left':slots.right?.speaker===line.speaker?'right':last==='left'?'right':'left';
    slots[side]={side,speaker:line.speaker,name,active:false};last=active=side;
  }
  return (['left','right'] as const).flatMap(side=>slots[side]?[{...slots[side]!,active:side===active}]:[]);
}

function DifficultyPicker({value,onChange}:{value:Difficulty;onChange:(difficulty:Difficulty)=>void}) {
  return <div className="difficulty-options" role="group" aria-label="難易度を選択">
    {difficulties.map(d=><button type="button" key={d} className={`difficulty-option ${value===d?'selected':''}`} aria-pressed={value===d} onClick={()=>onChange(d)}>
      <strong>{difficultyLabel[d]}</strong><span>{difficultyDetails[d].summary}</span><small>{difficultyDetails[d].examples}</small>
    </button>)}
  </div>;
}
const npcChoices: Record<string,{label:string;response:string}[]> = {
  elder: [
    {label:'遺跡への依頼を聞く',response:'東の遺跡の奥に、最初の知識の扉がある。守護者を越えれば、魔法の一片を取り戻せるはずだ。'},
    {label:'十年前のことを聞く',response:'お前の両親は、世界の言葉を信じていた。あの願いを背負うのは重い。だが、お前は一人ではない。'},
  ],
  scholar: [
    {label:'ReactとVueについて聞く',response:'どちらも画面を小さな部品に分ける術よ。自分で選んだ道を、まずは丁寧に歩いてみて。'},
    {label:'Laravelについて聞く',response:'Laravelは、届いたお願いを受け止めて答えを返す城の番人のようなもの。ルートとコントローラを覚えて。'},
    {label:'InertiaとAPIについて聞く',response:'Inertiaならサーバがページ名とpropsを渡す。APIならJSONを受け取って画面が組み立てるの。設定で切り替えられるわ。'},
  ],
  child: [
    {label:'一緒に覚えよう',response:'うん！ まずは「コンポーネント」。小さなものを集めれば、大きなものを作れるんだよね。'},
    {label:'町の様子を聞く',response:'みんな怖がっているけど、教会の明かりがあるから大丈夫。あなたも無理しないでね。'},
  ],
};

export function App({questionBank=bundledQuestions}:{questionBank?:Question[]} = {}) {
  const questions=questionBank;
  const [loaded]=useState(()=>loadSave());
  const [save,setSave] = useState<Save>(() => loaded.save ?? initialSave());
  const [saveNotice,setSaveNotice]=useState(loaded.notice);
  const [enemyPositions,setEnemyPositions] = useState<EnemyPositions>(() => spawnEnemies(save.defeated));
  const [goldenEnemies] = useState(rollGoldenEnemies);
  const [hasSave,setHasSave] = useState(() => !!loaded.save);
  const [backup,setBackup]=useState<Save|null>(()=>loadSave(BACKUP_STORAGE).save);
  const [phase,setPhase] = useState<Phase>('title');
  const [lastSavedAt,setLastSavedAt]=useState<number|null>(()=>typeof save.lastSavedAt==='number'&&Number.isFinite(save.lastSavedAt)&&save.lastSavedAt>0&&save.lastSavedAt<=8640000000000000?save.lastSavedAt:null);
  const [introIndex,setIntroIndex] = useState(0);
  const [startChapter,setStartChapter] = useState<1|2|null>(null);
  const [setup,setSetup] = useState<{name:string;backend:Backend;track:Frontend;difficulty:Difficulty;inertia:boolean}>({name:'',backend:'laravel',track:'react',difficulty:'beginner',inertia:true});
  const [dialogue,setDialogue] = useState<Dialogue | null>(null);
  const [battle,setBattle] = useState<Battle | null>(null);
  const [reviewCourse,setReviewCourse]=useState<{questions:Question[];index:number;answered:number;correct:number}|null>(null);
  const [reviewNow,setReviewNow]=useState(Date.now);
  useEffect(()=>{setReviewNow(Date.now());if(phase!=='review-room')return;const timer=setInterval(()=>setReviewNow(Date.now()),60000);return ()=>clearInterval(timer);},[phase]);
  const [reviewResult,setReviewResult]=useState('');
  const [battleInput,setBattleInput] = useState('');
  const [battleNote,setBattleNote] = useState('');
  const [attackAnimating,setAttackAnimating] = useState(false);
  const [recovery,setRecovery]=useState<RecoveryEvent|null>(null);
  const [levelUp,setLevelUp]=useState<LevelUpEvent|null>(null);
  const [chestReward,setChestReward]=useState<{id:string;message:string}|null>(null);
  useEffect(()=>{if(!chestReward)return;const timer=setTimeout(()=>setChestReward(null),3000);return ()=>clearTimeout(timer);},[chestReward]);
  useEffect(()=>{if(!levelUp)return;const timer=setTimeout(()=>setLevelUp(null),3800);return ()=>clearTimeout(timer);},[levelUp]);
  useEffect(()=>{if(recovery?.source!=='world')return;const timer=setTimeout(()=>setRecovery(null),1800);return ()=>clearTimeout(timer);},[recovery]);
  const [showSettings,setShowSettings] = useState(false);
  const [mapView,setMapView]=useState<MapTab|null>(null);
  const showMap=mapView!==null;
  const [showGuide,setShowGuide] = useState(false);
  const [designer,setDesigner] = useState<'sfx'|'bgm'|'flags'|'bestiary'|'gallery'|null>(null);
  const [worldMenu,setWorldMenu] = useState<'command'|'status'|'quest'|'warp'|null>(null);
  const [inventoryOpen,setInventoryOpen] = useState(false);
  useEffect(()=>{if((recovery?.source==='inventory'&&!inventoryOpen)||(recovery?.source==='church'&&phase!=='church'))setRecovery(null);},[inventoryOpen,phase,recovery]);
  const [libraryShelf,setLibraryShelf] = useState<LibraryShelf|null>(null);
  const [dresserOpen,setDresserOpen] = useState(false);
  const [dresserFound,setDresserFound] = useState(false);
  const [readingLetter,setReadingLetter] = useState(false);
  const [shopType,setShopType] = useState<ShopType|null>(null);
  const [shopMode,setShopMode] = useState<'buy'|'sell'>('buy');
  const [learningSession,setLearningSession]=useState<LearningSessionState>({active:false,answers:[]});
  // The first five answers of a session claim today's XP once.
  useEffect(()=>{
    const current=stateRef.current;
    if(!learningSession.active||learningSession.answers.length!==5||learningSession.rewardXp!==undefined||current.dailyRewardDate===localDay())return;
    const gained=dailyRewardXp(current.level,learningSession.answers.filter(a=>a.correct).length),nextLevel=1+Math.floor((current.xp+gained)/12);
    if(nextLevel>current.level)setLevelUp({level:nextLevel,hpGain:maxHp(nextLevel)-maxHp(current.level),mpGain:maxMp(nextLevel)-maxMp(current.level)});
    update(s=>{const xp=s.xp+gained,level=1+Math.floor(xp/12),leveled=level>s.level;return {...s,xp,level,hp:leveled?maxHp(level):s.hp,mp:leveled?maxMp(level):s.mp,dailyRewardDate:localDay()};});
    setLearningSession(session=>({...session,rewardXp:gained}));setToast(`今日の5問を達成！ 経験値 +${gained}`);
  },[learningSession]);
  const [walking,setWalking] = useState(false);
  const {muted,volume,setVolume,sfx,playBgm,pauseBgm,jingle,toggleMute:toggleSound}=useAudio();
  useEffect(()=>pauseBgm(!!designer),[designer,pauseBgm]);
  const [epilogueStep,setEpilogueStep] = useState(0);
  const [toast,setToast] = useState('');
  const learningPanel=<LearningSession value={learningSession} onChange={setLearningSession} claimed={save.dailyRewardDate===localDay()}/>;
  const [saveFailed,setSaveFailed]=useState(false);
  const stateRef = useRef(save); const phaseRef = useRef(phase); const dialogueRef = useRef(dialogue);
  const enemyPositionsRef = useRef(enemyPositions);
  const facingRef = useRef<Point>({x:0,y:-1});
  const [facing,setFacing]=useState<Point>({x:0,y:-1});
  const npcTalkCounts = useRef<Record<string,number>>({});
  const pathTimer = useRef<ReturnType<typeof setInterval> | null>(null);
  const walkTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const attackTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const persistSave=useCallback((current:Save):boolean=>{
    try {
      const savedAt=Date.now();localStorage.setItem(STORAGE,JSON.stringify({...current,lastSavedAt:savedAt}));
      setLastSavedAt(savedAt);setSaveFailed(false);return true;
    } catch {setSaveFailed(true);return false;}
  },[]);
  // The story pack is fixed when the game loads (packs/story.ts). A save whose backend tells another story is kept and the page reloads;
  // `then` (a fresh adventure's start) runs after the reload. Returns true when a reload is under way.
  const reloadForStory=useCallback((next:Save,then?:'chapter1'|'chapter2'):boolean=>{
    if(storyBackend(next.backend)===storyPackBackend)return false;
    if(!persistSave(next)){setToast('保存できなかったため、学習内容を切り替えられませんでした。');return true;}
    // The save itself just succeeded, so the same storage holds the start mark.
    try{if(then)localStorage.setItem(PENDING_START,then);}catch{/* the adventure still resumes from the title */}
    location.reload();return true;
  },[persistSave]);
  useEffect(() => {
    stateRef.current = save;
    if(hasSave&&phaseRef.current!=='title')persistSave(save);
  },[save,hasSave,persistSave]);
  useEffect(() => { phaseRef.current = phase; },[phase]);
  useEffect(() => { dialogueRef.current = dialogue; },[dialogue]);
  useEffect(() => { enemyPositionsRef.current = enemyPositions; },[enemyPositions]);
  useEffect(() => {
    if (phase !== 'encounter') return;
    const timer = setTimeout(() => setPhase('battle'), 1500);
    return () => clearTimeout(timer);
  },[phase]);
  useEffect(() => { if (toast) { const t = setTimeout(() => setToast(''),3500); return () => clearTimeout(t); } },[toast]);
  const update = useCallback((fn: (s: Save) => Save) => { const next = fn(stateRef.current); stateRef.current = next; setSave(next); },[]);
  // Switching packs keeps the story, level and records; say so once so nothing looks lost.
  const changePacks=useCallback((change:{backend?:Backend;track?:Frontend;inertia?:boolean})=>{const s0=stateRef.current;if((change.backend??s0.backend)===s0.backend&&(change.track??s0.track)===s0.track&&(change.inertia??s0.inertia)===s0.inertia)return;// Switching to another story reloads the page, so it waits until no battle or conversation is in progress.
    if(storyBackend(change.backend??s0.backend)!==storyPackBackend&&(phaseRef.current==='battle'||dialogueRef.current)){setToast('戦闘や会話が終わってから、裏側を切り替えてください。');return;}
    const next={...s0,...change};
    // Another story is saved before anything changes on screen, so a failed save leaves the old settings intact.
    if(storyBackend(next.backend)!==storyPackBackend){reloadForStory(next);return;}
    update(()=>next);setToast('学習内容を切り替えました。物語の進み・レベル・記録はそのままです。');},[update,reloadForStory]);
  useEffect(()=>{
    if(!dialogue)return;const line=dialogue.lines[dialogue.index];if(!line)return;
    const text=typeof line==='string'?line:line.text,speaker=typeof line==='string'?dialogue.speaker:line.speaker;
    if(phaseRef.current==='backstage')return; // おまけは冒険の会話記録に残さない
    update(s=>({...s,dialogueLog:appendDialogueLog(s.dialogueLog,speaker,text)}));
  },[dialogue,update]);
  const stopPath = useCallback(() => { if (pathTimer.current) { clearInterval(pathTimer.current); pathTimer.current = null; } },[]);
  const bgmTrack=sceneBgm({phase,area:save.area,environment:maps[save.area].environment,enemyId:battle?.enemy.id,boss:battle?.enemy.boss});
  useEffect(()=>playBgm(bgmTrack),[bgmTrack,playBgm]);
  const startDialogue = useCallback((speaker: string,face: string,lines: (string|StoryLine)[],choices?: Dialogue['choices'],onEnd?: () => void,question?: Question,study?:QuestStudy) => { stopPath(); const next={speaker,face,lines,index:0,choices,onEnd,question,study}; dialogueRef.current=next; setDialogue(next); sfx('select'); },[sfx,stopPath]);
  const playStory = useCallback((lines:StoryLine[],onEnd?:()=>void)=>{
    const name=stateRef.current.name;
    startDialogue('','',lines.map(line=>({...line,speaker:line.speaker.replaceAll('{name}',name),text:line.text.replaceAll('{name}',name)})),undefined,onEnd);
  },[startDialogue]);
  const recordPractice=useCallback((q:Question,correct:boolean)=>{
    update(s=>({...s,learningRecords:recordLearning(s.learningRecords,q.id,correct,true)}));
    setLearningSession(session=>session.active?{...session,answers:[...session.answers,{id:q.id,prompt:q.prompt,correct,reveal:q.reveal}].slice(-100)}:session);
  },[update]);
  const onChapterStart=useCallback(()=>{stopPath();setShowSettings(false);setWorldMenu(null);setPhase('world');},[stopPath]);
  // startBattle is defined below; quest dialogue reaches it through this ref.
  const startBattleRef=useRef<(enemy:Enemy)=>void>(()=>{});
  const startQuestBattle=useCallback((enemyId:string)=>{const ranger=rangerBattles[enemyId];if(!ranger)return;
    if(enemyId==='mimic-book'){let open=false;startDialogue('？？？の本','📕',['……ひらきますか？'],[{label:'ひらく',response:'表紙がばくりと裂け、無数の牙がのぞいた！',onChoose:()=>{open=true;}},{label:'やめておく',response:'そっと後ずさった。本が、残念そうに閉じた気がする……。'}],()=>{if(open)startBattleRef.current(ranger.enemy);});return;}
    startBattleRef.current(ranger.enemy);},[startDialogue]);
  const {sendQuestEvent,startQuest,talkToQuestNpc,answerQuestQuestion,reviewQuest}=useQuests({questionBank, stateRef,update,startDialogue,playStory,onChapterStart,recordPractice,startBattle:startQuestBattle});
  const talkToNpc = useCallback((npc: Npc) => {
    const stage=stateRef.current.story;
    // A village foe in its battle step opens the same pre-battle scene as talking to Ol.
    if(npc.id.startsWith('foe-')){talkToQuestNpc({...npc,id:'mountainGuide'});return;}
    // Chapter lines replace peacetime ones before the quest reads npc.lines (e.g. Ol's completed talk).
    const chapterLines=villagerLines(npc.id,stateRef.current.quests)?.map(line=>line.replaceAll('{name}',stateRef.current.name));
    if(chapterLines)npc={...npc,lines:chapterLines,alternateLines:undefined};
    if(talkToQuestNpc(npc,npcChoices[npc.id]))return;
    // The hero answers back after ordinary talks.
    const reply=(count=0):StoryLine[]=>{const text=heroReply(npc.id,stateRef.current.quests,count);return text?[{speaker:'{name}',face:'🗡️',text,stage:false}]:[];};
    if(npc.id==='fumi'){startDialogue(npc.name,npc.face,[fumiLine(stateRef.current.quests),...reply()]);return;}
    if(npc.id==='mountainHealer') {
      startDialogue(npc.name,npc.face,[...npc.lines,'温かな灯りのそばでひと休みした。HPとMPが全回復した。'],undefined,()=>{
        const current=stateRef.current,hp=maxHp(current.level)-current.hp,mp=maxMp(current.level)-current.mp;
        update(s=>({...s,hp:maxHp(s.level),mp:maxMp(s.level)}));
        if(hp||mp)setRecovery(previous=>({sequence:(previous?.sequence??0)+1,hp,mp,source:'world'}));
        setToast('HPとMPが全回復した。');
      }); return;
    }
    if(npc.id==='innkeeper'&&stage==='breakfast') {
      playStory(breakfastScene,()=>{
        update(s=>({...s,story:'mayor',area:'town',pos:houses.guestHouse.outside}));
        setToast('ハンナは教会へ運ばれた。村長の家で話を聞こう。');
      }); return;
    }
    if(npc.id==='elder'&&stage==='breakfast') {
      startDialogue(npc.name,npc.face,['おはよう。ハンナが朝食を用意して待っておったぞ。街の東の旅籠へ行っておいで。']); return;
    }
    if(npc.id==='elder'&&stage==='mayor') {
      playStory(mayorScene,()=>{update(s=>({...s,story:'ruins'}));setToast('東の忘却の遺跡で、女将を救う知識を取り戻そう。');}); return;
    }
    if(npc.id==='elder'&&stage!=='legacy') {
      startDialogue(npc.name,npc.face,[stage==='homecoming'?'よく戻った。ハンナは教会で待っている。取り戻した見極めで、あの人を救ってくれ。':stage==='rescued'?'ハンナを救ってくれて、ありがとう。世界には、まだ知識を失った人々がいる。忘れたら、また学べばよい。お前が示してくれた。':'まずは支度を整え、平原で経験を積むのだ。LV 2になったら東の遺跡へ。暴走した守護者を正気に戻し、見極めを持ち帰ってくれ。',{speaker:'{name}',face:'🗡️',stage:false,text:stage==='homecoming'?'はい。今度こそ、ハンナさんを助けます。':stage==='rescued'?'忘れたら、また学ぶ……。村長さんの言葉、ちゃんと覚えておきます。':'分かりました。支度をして、必ず見極めを持ち帰ります。'}]); return;
    }
    if(npc.id==='innkeeper'&&stage==='rescued') {
      startDialogue(npc.name,npc.face,['おかえり。今日のスープは、あんたに教わった味だよ。','忘れたって、また覚えられるんだね。……どんなに遠くへ行っても、ここに帰っておいで。',{speaker:'{name}',face:'🗡️',text:'ただいま、ハンナさん。……どこへ行っても、ここに帰ってくるよ。スープ、また温めておいてくれ。',stage:false}]); return;
    }
    const merchant:Record<string,ShopType>={weaponMerchant:'weapon',armorMerchant:'armor',itemMerchant:'item'};
    if (merchant[npc.id]) { stopPath(); setShopMode('buy'); setShopType(merchant[npc.id]); sfx('select'); return; }
    const count=npcTalkCounts.current[npc.id] ?? 0;
    npcTalkCounts.current[npc.id]=count+1;
    const conversations=[npc.lines,...(npc.alternateLines ?? [])];
    startDialogue(npc.name,npc.face,[...conversations[count%conversations.length].map(line=>line.replaceAll('{name}',stateRef.current.name)),...(npcChoices[npc.id]?[]:reply(count))],npcChoices[npc.id]);
  },[startDialogue,playStory,update,stopPath,sfx,talkToQuestNpc]);
  const openDresser = useCallback(() => {
    stopPath(); const first=!stateRef.current.dresserOpened;
    if(first) { update(s=>({...s,dresserOpened:true,inventory:{...s.inventory,familyLetter:1,herb:(s.inventory.herb??0)+1}})); setToast('家族の手紙とやくそうを手に入れた！'); }
    setDresserFound(first); setReadingLetter(false); setDresserOpen(true); sfx('door');
  },[stopPath,update,sfx]);
  const openChest = useCallback((id:string) => {
    stopPath();
    const result=claimChest(stateRef.current,id);
    if(result.opened) {update(()=>({...result.save,dialogueLog:appendDialogueLog(result.save.dialogueLog,'宝箱',result.message)}));setChestReward({id,message:result.message});}
    else setChestReward(null);
    setToast(result.message); sfx(result.opened?'chest':'blocked');
    sendQuestEvent({type:'chest-examined',chestId:id});
  },[stopPath,update,sfx,sendQuestEvent]);
  const toggleReadBook=useCallback((id:string)=>{
    const read=!stateRef.current.readBooks.includes(id);
    update(s=>({...s,readBooks:read?[...s.readBooks,id]:s.readBooks.filter(value=>value!==id)}));
    if(read)sendQuestEvent({type:'book-read',bookId:id});
  },[update,sendQuestEvent]);
  const bookmarkBook=useCallback((shelfId:string,bookId:string)=>update(s=>s.bookmarks[shelfId]===bookId?s:{...s,bookmarks:{...s.bookmarks,[shelfId]:bookId}}),[update]);
  const openBookshelf = useCallback((id:string) => {
    const shelf=libraryShelves.find(item=>item.id===id);
    if(shelf) { stopPath(); setLibraryShelf(shelf); sfx('select'); }
  },[stopPath,sfx]);
  const advanceDialogue = useCallback(() => {
    const prev=dialogueRef.current;
    if(!prev)return;
    if(prev.index<prev.lines.length-1) {
      sfx('cursor');const next={...prev,index:prev.index+1};dialogueRef.current=next;setDialogue(next);return;
    }
    if(prev.choices?.length)return;
    dialogueRef.current=null;setDialogue(null);prev.onEnd?.();
  },[sfx]);
  useEffect(()=>{
    if(phase==='world'&&save.story==='knight'&&!dialogueRef.current) {
      playStory(knightScene,()=>{update(s=>({...s,story:'knowledge'}));setEpilogueStep(0);setPhase('epilogue');});
    }
  },[phase,save.story,playStory,update]);

  // The attack starts the moment the hero first arrives in the village during chapter two.
  const attackPending=phase==='world'&&save.area==='village'&&save.quests['village-ledger']?.step==='visit-village';
  useEffect(()=>{
    if(attackPending&&!dialogueRef.current)playStory(chapterTwoAttack,()=>sendQuestEvent({type:'npc-talked',npcId:'mountainGuide',questId:'village-ledger'}));
  },[attackPending,playStory,sendQuestEvent]);

  // Chapter three prologue: arriving underground, crossing the sea window and reaching the far shore each play once.
  const prologueStep=save.quests['undersea-prologue']?.step;
  const underseaScene=phase!=='world'||save.area!=='undersea'?undefined:
    prologueStep==='enter-undersea'?{lines:underseaEntrance,placeId:'undersea-entrance'}:
    prologueStep==='cross-tunnel'&&save.pos.y<=52?{lines:underseaTunnel,placeId:'undersea-tunnel'}:
    prologueStep==='reach-shore'&&save.pos.y<=4?{lines:underseaShore,placeId:'undersea-shore'}:undefined;
  const royalScene=phase==='world'&&save.area==='royalGate'&&save.quests['royal-gate-intro']?.step==='reach-gate'?{lines:royalGateArrival,placeId:'royal-gate-arrival'}:undefined;
  useEffect(()=>{
    if(underseaScene&&!dialogueRef.current)playStory(underseaScene.lines,()=>sendQuestEvent({type:'place-reached',placeId:underseaScene.placeId}));
  },[underseaScene?.placeId,!!dialogue,playStory,sendQuestEvent]);
  // Saves that cleared the prologue before chapter four existed start its intro on arrival.
  const royalUnstarted=phase==='world'&&save.area==='royalGate'&&!save.quests['royal-gate-intro'];
  useEffect(()=>{if(royalUnstarted)startQuest('royal-gate-intro');},[royalUnstarted,startQuest]);
  const samuraiUnstarted=phase==='world'&&save.area==='royalGate'&&save.quests['royal-gate-intro']?.step==='complete'&&!save.quests['samurai-gate'];
  useEffect(()=>{if(samuraiUnstarted)startQuest('samurai-gate');},[samuraiUnstarted,startQuest]);
  useEffect(()=>{
    if(royalScene&&!dialogueRef.current)playStory(royalScene.lines,()=>sendQuestEvent({type:'place-reached',placeId:royalScene.placeId}));
  },[royalScene?.placeId,!!dialogue,playStory,sendQuestEvent]);

  const startBattle = useCallback((enemy: Enemy, fromReview=false, reviewQuestion?: Question) => {
    stopPath(); const s=stateRef.current; const ranger=rangerBattles[enemy.id],set=ranger&&drawSet(ranger,s);
    const q=shuffleChoices(reviewQuestion ?? (set ? questions.find(q=>q.id===set[0])! : enemy.boss ? bossQuestion(0,s.difficulty) : memoryBattleQuestion(questions,s,enemy.id)));
    if (enemy.boss && s.level<2) { startDialogue('知識の扉','📜',['石の扉に文字が浮かぶ。「知識の断片を集め、第二の階へ至った者のみ、この門を試せる」','平原や遺跡の敵と戦い、経験を積んでから戻ろう。']); return; }
    // Rare golden foes (1%): double attack, double experience.
    const elite=!set&&!fromReview&&goldenEnemies.has(enemy.id),base=enemyStats(enemy,s.area);
    const stats=elite?{...base,attack:base.attack*2,xp:base.xp*2}:base;
    if(elite)enemy={...enemy,name:`黄金の${enemy.name}`};
    const hp=set?set.length:enemy.boss?bossStages.length*bossGuardHp:enemy.id==='after-gate'||fromReview?1:stats.hp;
    setBattle({enemy,stats,elite,ability:initialAbilityState(),hp,maxHp:hp,question:q,answered:false,correct:false,eliminated:null,rounds:0,fromReview,banterSeed:Math.floor(Math.random()*0x100000000),heroTechnique:null,bossStage:0,hints:0,set});
    const ability=fromReview?undefined:abilityOf(enemy.id);
    setBattleInput(''); setBattleNote(ability?`${ability.boss?`必殺技「${ability.name}」LV${ability.level}`:`特殊能力「${ability.name}」`}：${ability.summary}`:''); phaseRef.current='encounter'; setPhase('encounter'); sfx('encounter');
  },[stopPath,sfx,startDialogue,goldenEnemies]);
  useEffect(()=>{startBattleRef.current=startBattle;},[startBattle]);
  useEffect(() => {
    if (phase !== 'world' || dialogue || showSettings || showGuide || showMap || worldMenu || inventoryOpen || dresserOpen || libraryShelf || shopType || !maps[save.area].enemies.length) return;
    const timer = setInterval(() => {
      if (pathTimer.current || phaseRef.current !== 'world' || dialogueRef.current) return;
      const current = enemyPositionsRef.current;
      const next = moveEnemies(save.area,current,stateRef.current.defeated,stateRef.current.pos);
      if (next !== current) { enemyPositionsRef.current = next; setEnemyPositions(next); }
    },1150);
    return () => clearInterval(timer);
  },[phase,save.area,save.defeated,dialogue,showSettings,showGuide,showMap,worldMenu,inventoryOpen,dresserOpen,libraryShelf,shopType]);
  const visitHanna = useCallback(()=>{
    stopPath();setPhase('world');update(s=>({...s,area:'town',pos:{x:13,y:16}}));
    if(stateRef.current.story==='homecoming') {
      playStory(rescueScene,()=>{update(s=>({...s,story:'rescued',completed:true}));setPhase('clear');sfx('victory');});
    } else {
      startDialogue('司祭セラ','👩🏼',['ハンナさんはここで休んでいます。変化は抑えていますが、まだ目を覚ましていません。','あなたの声に、少しだけ手が動きました。どうか、あの方を救う知識を持ち帰ってください。']);
    }
  },[stopPath,update,playStory,startDialogue,sfx]);
  const enterChurch = useCallback(() => {
    stopPath();if(stateRef.current.story==='homecoming'){visitHanna();return;}
    setPhase('church');sfx('door');
  },[stopPath,visitHanna,sfx]);
  const transition = useCallback((from: Area,to: Area,position?:Point) => {
    stopPath();
    if(from==='town'&&to==='field'&&!canLeaveTown(stateRef.current.story)) {
      update(s=>({...s,pos:{x:14,y:30}}));
      startDialogue(stateRef.current.name,'🗡️',[stateRef.current.story==='breakfast'?'ハンナさんが朝食を用意して待っている。先に街の東の旅籠へ行こう。':'ハンナさんを助ける方法を聞かなくちゃ。まずは街の北中央にある村長の家だ。']);return;
    }
    if(to==='royalGate'&&stateRef.current.quests['undersea-prologue']?.step!=='complete') {
      startDialogue(stateRef.current.name,'🗡️',['まずは浜辺まで出て、海を渡りきろう。']);return;
    }
    if(to==='undersea'&&from==='village'&&!stateRef.current.quests['undersea-prologue']) {
      startDialogue(stateRef.current.name,'🗡️',[stateRef.current.quests['village-ledger']?.step==='complete'?'記録所の地下への扉は閉まっている。先にオルの話を聞こう。':'記録所の地下には古い書庫があるらしい。今は、まだ用はない。']);return;
    }
    let pos: Point = maps[to].entry;
    if (from==='dungeon' && to==='field') pos=dungeonFieldReturn;
    if (to==='town' && from in houses) pos=houses[from as HouseArea].outside;
    if (position) pos=position;
    update(s => ({...s,area:to,pos})); sfx('warp');
  },[update,stopPath,startDialogue,sfx]);
  const useSpring = useCallback((name:string) => {
    startDialogue(name,'💧',['澄んだ水面に、ここまで学んだ記憶が映る。焦らず、休んでから続きを試そう。','泉の水で HP と MP を全回復する。利用は無料で、何度でも休める。'],undefined,()=>{
      const current=stateRef.current,hp=maxHp(current.level)-current.hp,mp=maxMp(current.level)-current.mp;
      update(s=>({...s,hp:maxHp(s.level),mp:maxMp(s.level)}));
      setRecovery(previous=>({sequence:(previous?.sequence??0)+1,hp,mp,source:'world'}));
      setToast('泉で HP と MP が全回復した。');
    });
  },[startDialogue,update]);
  const useMemoryWarp = useCallback((key:string,room?:number) => {
    const s=stateRef.current;
    if(key==='undersea') {
      // The entrance light reaches the north return point once the hero has walked past it (the tunnel scene).
      const deep=room===undefined,open=!deep||!['enter-undersea','cross-tunnel'].includes(s.quests['undersea-prologue']?.step??'');
      if(!open){startDialogue('帰還点','✧',['まだ奥の帰還点にたどり着いていない。北へ進もう。']);return;}
      startDialogue('帰還点','✧',[deep?'奥の帰還点（海窓の回廊）へ飛ぶ？':'石灯の村へ戻る？ 戻った後は、記録所の地下の「奥の帰還点」から先へ飛べる。'],[
        {label:deep?'奥へ飛ぶ':'村へ戻る',response:'帰還の光に包まれた。',onChoose:()=>deep?transition(s.area,'undersea',underseaReturnLanding):transition(s.area,'village',underseaVillageLanding)},
        {label:'やめる',response:'今はこのまま進もう。'},
      ]);return;
    }
    const target=memoryWarpTarget(s.quests,key,room);
    if(!target){startDialogue('帰還点','✧',[room===undefined?'まだ封印を解いた部屋がない。最初の部屋から進もう。':'この部屋の封印を解くと、ここから石灯の村へ戻れる。']);return;}
    startDialogue('帰還点','✧',[room===undefined?'到達した一番奥の部屋へ飛ぶ？':'石灯の村へ戻る？ 戻った後は、入口の「奥への帰還点」からここまで戻れる。'],[
      {label:room===undefined?'奥へ飛ぶ':'村へ戻る',response:'帰還の光に包まれた。',onChoose:()=>transition(s.area,target.area,target.position)},
      {label:'やめる',response:'今はこのまま進もう。'},
    ]);
  },[startDialogue,transition]);
  // Marked read only when the last page closes; dialogue has no cancel, so closing means finished.
  const openLesson = useCallback((id:string) => {
    const lesson=dungeonLessons[id];
    const image=lessonImage(id),lines=lesson?.lines??['この解説は準備中です。'];
    startDialogue(lesson?.title??'解説','📜',image?lines.map(text=>({speaker:lesson!.title,face:'📜',text,art:'../'+image.replace(/\.png$/,'')})):lines,undefined,()=>{
      const readId=lessonReadId(id);
      update(s=>s.readBooks.includes(readId)?s:{...s,readBooks:[...s.readBooks,readId]});
    });
  },[startDialogue,update]);
  const examineMemoryDoor = useCallback((npcId:string) => {
    const s=stateRef.current;
    if(isMemoryDoorOpen(s.quests,npcId)){setToast('学びの扉は開いている。先へ進もう。');return;}
    const npc=maps[s.area].npcs.find(n=>n.id===npcId);
    if(npc){talkToNpc(npc);return;}
    startDialogue('記憶の扉','📜',[memoryDoorHint(s.quests,npcId)]);
  },[talkToNpc,startDialogue]);
  const step = useCallback((dx: number,dy: number): boolean => {
    const s=stateRef.current;
    if (phaseRef.current!=='world' || dialogueRef.current || showSettings || showGuide || showMap || worldMenu || inventoryOpen || dresserOpen || libraryShelf || shopType) return false;
    facingRef.current={x:dx,y:dy};
    setFacing(value=>value.x===dx&&value.y===dy?value:{x:dx,y:dy});
    const target={x:s.pos.x+dx,y:s.pos.y+dy};
    const interaction=eventAt(maps[s.area],target,'interact')?.action;
    if(interaction?.kind==='bookshelf') { openBookshelf(interaction.shelf); return false; }
    if (interaction?.kind==='dresser') { openDresser(); return false; }
    if (interaction?.kind==='chest') { openChest(interaction.id); return false; }
    if(interaction?.kind==='spring'){useSpring(interaction.name);return false;}
    if(interaction?.kind==='memory-warp'){useMemoryWarp(interaction.dungeon,interaction.room);return false;}
    if(interaction?.kind==='lesson'){openLesson(interaction.id);return false;}
    const door=eventAt(maps[s.area],target,'enter')?.action;
    if(door?.kind==='memory-door'&&!isMemoryDoorOpen(s.quests,door.npcId)){stopPath();examineMemoryDoor(door.npcId);return false;}
    // An unread required lesson holds its tile until the explanation is finished.
    if(door?.kind==='lesson'&&door.required&&!isLessonRead(s.readBooks,door.id)){openLesson(door.id);return false;}
    if (!walkable(s.area,target,s.quests)) { sfx('bump'); return false; }
    const map=maps[s.area]; const npc=storyNpcs(map.npcs,s.story,s.quests).find(n=>same(n,target));
    if (npc) { talkToNpc(npc); return false; }
    const enemy=enemyAt(s.area,target,enemyPositionsRef.current,s.defeated);
    if (enemy) { startBattle(enemy); return false; }
    update(prev=>({...prev,pos:target,steps:prev.steps+1})); sfx('step');
    setWalking(true);
    if (walkTimer.current) clearTimeout(walkTimer.current);
    walkTimer.current=setTimeout(()=>setWalking(false),190);
    const action=eventAt(map,target,'enter')?.action;
    if (action?.kind==='church') { enterChurch(); return false; }
    if (action?.kind==='transition') { transition(s.area,action.to,action.position); return false; }
    return true;
  },[showSettings,showGuide,showMap,worldMenu,inventoryOpen,dresserOpen,libraryShelf,shopType,openDresser,openChest,openBookshelf,talkToNpc,startBattle,update,sfx,enterChurch,transition,useSpring,useMemoryWarp,openLesson,examineMemoryDoor,stopPath]);
  const interact = useCallback(() => {
    stopPath();
    const s=stateRef.current, map=maps[s.area];
    const target=nearbyInteraction(map,s.pos,facingRef.current,s.story,s.quests);
    if(target?.kind==='npc') {talkToNpc(target.npc);return;}
    if(target?.kind==='event') {
      const action=target.action;
      if(action.kind==='spring'){useSpring(action.name);return;}
      if(action.kind==='memory-door'){examineMemoryDoor(action.npcId);return;}
      if(action.kind==='memory-warp'){useMemoryWarp(action.dungeon,action.room);return;}
      if(action.kind==='lesson'){openLesson(action.id);return;}
      if(action.kind==='bookshelf') {openBookshelf(action.shelf);return;}
      if(action.kind==='dresser') {openDresser();return;}
      if(action.kind==='chest') {openChest(action.id);return;}
    }
    const front={x:s.pos.x+facingRef.current.x,y:s.pos.y+facingRef.current.y};
    const murmur=s.area==='village'?[front,...neighbors(s.pos)].map(p=>fallenVillagerWords(chapterTwoAct(s.quests),p)).find(Boolean):undefined;
    if(murmur){startDialogue('倒れた村人','🧑',[murmur]);return;}
    setToast('隣に人や調べられるものがない。近づいてEnterを押そう。');
  },[stopPath,talkToNpc,openDresser,openChest,openBookshelf,useSpring,useMemoryWarp,openLesson,examineMemoryDoor,startDialogue]);
  const navigationScope = () => Array.from(document.querySelectorAll('.modal-backdrop')).at(-1)
    ?? document.querySelector('.dialogue-overlay')
    ?? document.querySelector('.world-menu')
    ?? document.querySelector('main');
  useEffect(() => {
    const scope=navigationScope();
    if (phase==='world' && !dialogue && !worldMenu && !showGuide&&!showMap && !showSettings && !inventoryOpen && !dresserOpen && !libraryShelf && !shopType) {
      document.querySelector<HTMLElement>('.world-viewport')?.focus({preventScroll:true});
      return;
    }
    // Battle answers must stay reachable on short screens; the map keeps its no-scroll focus.
    const reveal=(el?: Element|null)=>{if(phase==='battle')el?.scrollIntoView({block:'nearest'});};
    if (scope?.contains(document.activeElement) && document.activeElement?.matches('input:not(:disabled),textarea,select')) {reveal(document.activeElement);return;}
    const target=scope?.querySelector<HTMLElement>('.next-turn:not(:disabled), .options button:not(:disabled)')
      ?? scope?.querySelector<HTMLElement>('input:not(:disabled):not([type="checkbox"]):not([type="range"])')
      ?? scope?.querySelector<HTMLElement>('button:not(:disabled)');
    target?.focus({preventScroll:true});reveal(target);
  },[phase,dialogue?.index,!!dialogue,worldMenu,showGuide,showMap,showSettings,inventoryOpen,dresserOpen,libraryShelf,shopType,battle?.question.id,battle?.answered,attackAnimating]);
  useEffect(() => { const onKey=(e: KeyboardEvent) => {
    if (e.defaultPrevented || e.isComposing || e.altKey || e.ctrlKey || e.metaKey) return;
    if (designer) { if (e.key==='Escape') { e.preventDefault(); setDesigner(null); } return; }
    const target=e.target instanceof HTMLElement ? e.target : null;
    if (e.key==='Escape') {
      if(showMap){e.preventDefault();setMapView(null);return;}
      if (libraryShelf) { e.preventDefault(); setLibraryShelf(null); return; }
      if (showGuide) { e.preventDefault(); setShowGuide(false); return; }
      if (showSettings) { e.preventDefault(); setShowSettings(false); return; }
      if (inventoryOpen) { e.preventDefault(); setInventoryOpen(false); return; }
      if (dresserOpen) { e.preventDefault(); setDresserOpen(false); return; }
      if (shopType) { e.preventDefault(); setShopType(null); return; }
    }
    if (e.key==='F1') { e.preventDefault(); if(!e.repeat) {stopPath();setShowGuide(value=>!value);} return; }
    if(e.key.toLowerCase()==='m'&&!target?.closest('input,textarea,select,[contenteditable="true"]')&&(showMap||(['world','church','review-room'].includes(phaseRef.current)&&!dialogueRef.current&&!showGuide&&!showSettings&&!inventoryOpen&&!dresserOpen&&!libraryShelf&&!shopType))){e.preventDefault();if(!e.repeat){stopPath();setWorldMenu(null);setMapView(showMap?null:'world');}return;}
    if (activateButtonShortcut(e,navigationScope())) return;
    if (target?.closest('input, textarea, select, [contenteditable="true"]')) return;
    const choosing=!!dialogueRef.current && dialogueRef.current.index===dialogueRef.current.lines.length-1 && !!dialogueRef.current.choices?.length;
    if (showGuide || showMap || showSettings || inventoryOpen || dresserOpen || libraryShelf || shopType || worldMenu || choosing || (phaseRef.current!=='world'&&!(phaseRef.current==='backstage'&&dialogueRef.current))) {
      if (e.key==='Escape' && worldMenu) { e.preventDefault(); setWorldMenu(null); return; }
      moveButtonFocus(e,navigationScope());
      // Native buttons handle Enter / Space; ignore held keys to avoid double decisions.
      if (e.repeat && (e.key==='Enter' || e.key===' ')) e.preventDefault();
      return;
    }
    if (dialogueRef.current) { if (e.key==='Enter' || e.key===' ') { e.preventDefault(); if (!e.repeat) advanceDialogue(); } return; }
    if (e.key==='Escape') { e.preventDefault(); if (!e.repeat) { stopPath(); setWorldMenu('command'); } return; }
    if (e.key==='Enter') {
      if (target?.closest('button, a')) return;
      e.preventDefault(); if (!e.repeat) interact(); return;
    }
    const dirs: Record<string,[number,number]>={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0],w:[0,-1],s:[0,1],a:[-1,0],d:[1,0]};
    if (dirs[e.key.toLowerCase()] ?? dirs[e.key]) { e.preventDefault(); stopPath(); if(target?.closest('button')) document.querySelector<HTMLElement>('.world-viewport')?.focus({preventScroll:true}); step(...(dirs[e.key.toLowerCase()] ?? dirs[e.key])); }
  }; window.addEventListener('keydown',onKey); return ()=>window.removeEventListener('keydown',onKey); },[step,interact,designer,advanceDialogue,showGuide,showMap,showSettings,inventoryOpen,dresserOpen,libraryShelf,shopType,stopPath,worldMenu]);
  useEffect(() => () => { stopPath(); if(walkTimer.current) clearTimeout(walkTimer.current); if(attackTimer.current) clearTimeout(attackTimer.current); },[stopPath]);
  const clickTile = (target: Point) => {
    if (phase!=='world' || dialogue || showSettings || showGuide || showMap || worldMenu || inventoryOpen || dresserOpen || libraryShelf || shopType) return;
    stopPath(); const s=stateRef.current; const map=maps[s.area]; const npc=storyNpcs(map.npcs,s.story,s.quests).find(n=>same(n,target)); const enemy=enemyAt(s.area,target,enemyPositionsRef.current,s.defeated); const interaction=eventAt(map,target,'interact')?.action; const murmur=s.area==='village'?fallenVillagerWords(chapterTwoAct(s.quests),target):undefined;
    let destination=target;
    if (npc || enemy || interaction || murmur) { const options=neighbors(target).filter(p=>walkable(s.area,p,s.quests)); const paths=options.map(p=>({p,route:pathfind(s.area,s.pos,p,s.defeated,enemyPositionsRef.current,s.story,s.quests)})).filter(v=>v.route.length||same(v.p,s.pos)); paths.sort((a,b)=>a.route.length-b.route.length); destination=paths[0]?.p??target; }
    const route=pathfind(s.area,s.pos,destination,s.defeated,enemyPositionsRef.current,s.story,s.quests);
    if (!route.length && !same(s.pos,destination)) {
      setToast(npc||enemy||interaction||murmur?'近づける道が見つからない。':'そこへは行けない。通れる場所を選ぼう。');
      return;
    }
    let i=0; pathTimer.current=setInterval(() => { if (i<route.length) { const p=route[i++], current=stateRef.current.pos; if (!step(p.x-current.x,p.y-current.y)) stopPath(); } else { stopPath(); if (npc) talkToNpc(npc); else if (murmur) startDialogue('倒れた村人','🧑',[murmur]); else if (enemy) startBattle(enemy); else if (interaction?.kind==='spring') useSpring(interaction.name); else if (interaction?.kind==='memory-door') examineMemoryDoor(interaction.npcId); else if (interaction?.kind==='memory-warp') useMemoryWarp(interaction.dungeon,interaction.room); else if (interaction?.kind==='lesson') openLesson(interaction.id); else if (interaction?.kind==='dresser') openDresser(); else if (interaction?.kind==='chest') openChest(interaction.id); else if (interaction?.kind==='bookshelf') openBookshelf(interaction.shelf); } },105);
  };
  const answer = (value: string | number) => {
    if (!battle || battle.answered) return;
    if (battle.enemy.id==='after-gate' && battle.eliminated===null) { setBattleNote('覚えたばかりの「見極め」を使ってみよう。'); return; }
    const q=battle.question;
    const bossResult=battle.enemy.boss ? bossCommandResult(battle.bossStage,String(value)) : battle.fromReview && bossQuestionById(q.id) ? bossCommandResult(Number(q.id.split('-')[2]),String(value)) : null;
    const correct=bossResult ? bossResult.correct : isChoiceQuestion(q) ? value===q.answer : inputIsCorrect(q,String(value));
    setLearningSession(session=>session.active?{...session,answers:[...session.answers,{id:q.id,prompt:q.prompt,correct,reveal:q.reveal}].slice(-100)}:session);
    if(battle.fromReview)setReviewCourse(course=>course?{...course,answered:course.answered+1,correct:course.correct+(correct?1:0)}:null);
    const ranger=rangerBattles[battle.enemy.id];
    // Story battles: one correct answer removes one question from the set.
    const hero=stateRef.current,heroAtk=heroAttack(hero.level,items[hero.equipment.weapon].power??0);
    const dealt=correct?ranger?1:battle.enemy.boss?rollDamage(1,2)+(items[hero.equipment.weapon].power??0):Math.max(1,heroAtk+rollDamage(0,1)-battle.stats.defense):0;
    const enemyAtk=battle.enemy.boss?rollDamage(4,7):battle.stats.attack+rollDamage(-1,1);
    // The cursed book ignores armor and bites ~45% of max HP: two misses are survivable, the third is not.
    const ability=battle.fromReview?undefined:abilityOf(battle.enemy.id);
    const damage=correct||battle.fromReview?0:abilityDamage(ability,battle.ability,Math.max(1,enemyAtk-heroDefense(hero.level,items[hero.equipment.armor].power??0)),maxHp(hero.level));
    const abilityState=ability?afterAnswer(ability,battle.ability,correct):battle.ability;
    const heroBefore=stateRef.current.hp;
    const newHp=Math.max(0,heroBefore-damage);
    const animateAttack=(correct||!battle.fromReview)&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if(attackTimer.current) clearTimeout(attackTimer.current);
    setAttackAnimating(animateAttack);
    if(animateAttack) attackTimer.current=setTimeout(()=>{setAttackAnimating(false);attackTimer.current=null;},battleTiming.turn);
    // Retried story battles keep only the first answer in the learning record.
    update(s=>({...s,learningRecords:ranger&&s.learningRecords[q.id]?s.learningRecords:recordLearning(s.learningRecords,q.id,correct,!!battle.fromReview),hp:newHp,total:s.total+1,correct:s.correct+(correct?1:0),answered:[...s.answered,q.id],wrong:correct?s.wrong.filter(id=>id!==q.id):s.wrong.includes(q.id)?s.wrong:[...s.wrong,q.id]}));
    sendQuestEvent({type:'question-answered',questionId:q.id,correct,source:'battle'});
    const heroTechnique=correct?chooseHeroTechnique(battle.heroTechnique):battle.heroTechnique;
    const enemyHp=battle.enemy.boss && correct ? bossStrike(battle.hp,battle.bossStage,dealt) : Math.max(0,battle.hp-dealt);
    setBattle({...battle,ability:abilityState,submitted:value,answered:true,correct,hp:enemyHp,rounds:battle.rounds+1,heroTechnique,impact:{enemyBefore:battle.hp,heroBefore,enemyDamage:battle.hp-enemyHp,heroDamage:heroBefore-newHp}});
    setBattleNote(correct?`${heroTechnique!.name}！ ${battle.enemy.name}に${battle.hp-enemyHp}ダメージ！${bossResult ? ` ${bossResult.reason}` : ''}`:battle.fromReview?'惜しい！ 解説を読んで、もう一度挑戦しよう。':`${battle.enemy.name}の「${battle.enemy.attackName}」！ HPが${damage}減った。${bossResult ? ` ${bossResult.reason}` : ''}${ranger ? ` ${ranger.hint}` : ''}${!correct&&ability ? ` ${ability.onMiss(abilityState)}` : ''}`);
    sfx(correct?'correct':'wrong');
    if(enemyHp<=0&&!battle.fromReview)victoryAtImpact(animateAttack);
  };
  // The victory jingle sounds when the enemy's HP bar visibly reaches 0, not when the player closes the battle.
  const victoryAtImpact=(animated:boolean)=>{if(animated)setTimeout(()=>jingle('victory'),battleTiming.hero.impact);else jingle('victory');};
  const battleNext = () => {
    if (!battle || !battle.answered || attackAnimating) return;
    if(battle.fromReview&&reviewCourse){
      const next=reviewCourse.index+1;
      if(next<reviewCourse.questions.length){setReviewCourse({...reviewCourse,index:next});startReview(reviewCourse.questions[next]);}
      else {setReviewResult(`復習コース完了：回答 ${reviewCourse.answered}問 · 正解 ${reviewCourse.correct}問`);setReviewCourse(null);setBattle(null);setPhase('review-room');}
      return;
    }
    const ranger=rangerBattles[battle.enemy.id];
    const order=battle.set??ranger?.set??[],rangerQuestion=(index:number,set=order)=>shuffleChoices(questions.find(q=>q.id===set[index])!);
    // Required story battles have no game over: the battle restarts from its first question.
    if (ranger && stateRef.current.hp<=0) {
      update(s=>({...s,hp:maxHp(s.level)}));
      const set=drawSet(ranger,stateRef.current);
      setBattle({...battle,set,hp:battle.maxHp,question:rangerQuestion(0,set),answered:false,correct:false,eliminated:null,impact:undefined});
      setBattleInput(''); setBattleNote(`${battle.enemy.name}に押し返された……。息を整え、戦いの最初からもう一度挑もう。`); return;
    }
    if (!battle.fromReview && stateRef.current.hp<=0) { update(s=>({...s,area:'town',pos:{x:13,y:16},hp:maxHp(s.level),mp:maxMp(s.level)})); setBattle(null); setPhase('church'); setToast('司祭セラに助けられ、教会で目を覚ました。'); sfx('defeat'); return; }
    if (battle.hp<=0) {
      if (battle.fromReview) { setBattle(null); setPhase('review-room'); setToast('復習完了！'); return; }
      if (battle.enemy.id==='after-gate') {
        setBattle(null);
        if(stateRef.current.story==='legacy') {update(s=>({...s,completed:true}));setPhase('clear');}
        else {update(s=>({...s,story:'homecoming',area:'town',pos:{x:13,y:16}}));setPhase('world');setToast('教会へ。見極めでハンナを救おう。');}
        return;
      }
      const current=stateRef.current,gained=battle.enemy.boss?12:scaledXp(battle.stats.xp,current.level,battle.stats.level), earned=battle.enemy.boss?100:battle.stats.gold;
      const nextLevel=1+Math.floor((current.xp+gained)/12);
      if(nextLevel>current.level)setLevelUp({level:nextLevel,hpGain:maxHp(nextLevel)-maxHp(current.level),mpGain:maxMp(nextLevel)-maxMp(current.level)});
      update(s=>{ const xp=s.xp+gained, level=1+Math.floor(xp/12), leveled=level>s.level; return {...s,xp,level,gold:s.gold+earned,hp:leveled?maxHp(level):s.hp,mp:leveled?maxMp(level):s.mp,defeated:[...s.defeated,battle.enemy.id],bossDefeated:s.bossDefeated||!!battle.enemy.boss}; });
      setBattle(null);
      if (battle.enemy.boss) { if(stateRef.current.story==='legacy'){setPhase('epilogue');setEpilogueStep(0);}else{update(s=>({...s,story:'knight'}));setPhase('world');} } else { setPhase('world'); setToast(`${battle.enemy.name}${battle.enemy.id.startsWith('royal-')?'は正気に戻り、その場に座り込んだ。':'を倒した！'} 経験値 +${gained}${battle.elite?'（黄金の敵：2倍！）':''}、${earned} G`); }
      if (ranger) sendQuestEvent({type:'battle-won',enemyId:battle.enemy.id});
      if(nextLevel>current.level)sfx('levelUp');
      return;
    }
    if (battle.enemy.boss) {
      if (battle.correct && !bossGuardBroken(battle.hp,battle.bossStage)) {
        const hp=bossStrike(battle.hp,battle.bossStage,rollDamage(1,2)+(items[stateRef.current.equipment.weapon].power??0));
        const heroTechnique=chooseHeroTechnique(battle.heroTechnique);
        const animate=!window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        setAttackAnimating(animate);
        if (animate) attackTimer.current=setTimeout(()=>{setAttackAnimating(false);attackTimer.current=null;},battleTiming.turn);
        setBattle({...battle,hp,rounds:battle.rounds+1,heroTechnique,impact:{enemyBefore:battle.hp,heroBefore:stateRef.current.hp,enemyDamage:battle.hp-hp,heroDamage:0}});
        setBattleNote(`${heroTechnique.name}！ 防御を崩した隙に追撃、${battle.hp-hp}ダメージ！`);
        sfx('attack');
        if(hp<=0)victoryAtImpact(animate);
        return;
      }
      const bossStage=battle.correct ? battle.bossStage+1 : battle.bossStage;
      setBattle({...battle,bossStage,question:shuffleChoices(bossQuestion(bossStage,battle.question.difficulty)),answered:false,correct:false,eliminated:null,hints:battle.correct?0:battle.hints});
      setBattleInput(''); setBattleNote(''); return;
    }
    if (battle.fromReview) { setBattle({...battle,question:shuffleChoices(battle.question),answered:false,correct:false,eliminated:null}); setBattleInput(''); setBattleNote(''); return; }
    const fresh=ranger?rangerQuestion(battle.maxHp-battle.hp):shuffleChoices(memoryBattleQuestion(questions,stateRef.current,battle.enemy.id));
    const [q,ability]=abilityNextQuestion(battle.fromReview?undefined:abilityOf(battle.enemy.id),battle.ability,battle.question,fresh,questions);
    setBattle({...battle,question:q,ability,answered:false,correct:false,eliminated:null}); setBattleInput(''); setBattleNote('');
  };
  const retreat=()=>{
    if(!battle||battle.fromReview||battle.enemy.boss||battle.set||battle.enemy.id==='after-gate'||attackAnimating||stateRef.current.hp<=0)return;
    stopPath();const s=stateRef.current;
    if(enemyAt(s.area,s.pos,enemyPositionsRef.current,s.defeated)){
      const queue=[s.pos],visited=new Set<string>();let safe:Point|undefined;
      for(let i=0;i<queue.length&&!safe;i++)for(const p of neighbors(queue[i])){
        const key=`${p.x},${p.y}`;if(visited.has(key)||!walkable(s.area,p,s.quests)||eventAt(maps[s.area],p,'enter'))continue;visited.add(key);
        if(!enemyAt(s.area,p,enemyPositionsRef.current,s.defeated)&&!storyNpcs(maps[s.area].npcs,s.story,s.quests).some(n=>same(n,p))){safe=p;break;}queue.push(p);
      }
      if(!safe){setToast('安全に退ける場所がありません。');return;}update(value=>({...value,pos:safe!}));
    }
    setBattle(null);setBattleInput('');setBattleNote('');setAttackAnimating(false);phaseRef.current='world';setPhase('world');setToast('戦いから退いた。経験値とお金は得られません。');
  };
  const castMagic = () => {
    if (!battle || battle.answered || !isChoiceQuestion(battle.question) || battle.eliminated!==null || !save.bossDefeated || save.mp<1 || sealed(battle.ability)) return;
    const index=battle.question.options!.findIndex((_,i)=>i!==battle.question.answer);
    update(s=>({...s,mp:s.mp-1,magicUsed:true})); setBattle({...battle,eliminated:index}); setBattleNote('魔法「見極め」！ 誤った選択肢が一つ消えた。'); sfx('magic');
  };
  const buyItem = (id:ItemId) => {
    const item=items[id]; if(!shopType || item.kind!==shopType || stateRef.current.gold<item.price) return;
    update(s=>({...s,gold:s.gold-item.price,inventory:{...s.inventory,[id]:(s.inventory[id]??0)+1}}));
    setToast(`${item.name}を買った！`); sfx('coin');
  };
  const sellItem = (id:ItemId) => {
    const s=stateRef.current,item=items[id]; if((s.inventory[id]??0)<1 || item.price<1 || s.equipment.weapon===id || s.equipment.armor===id) return;
    update(prev=>({...prev,gold:prev.gold+Math.floor(item.price/2),inventory:{...prev.inventory,[id]:(prev.inventory[id]??0)-1}}));
    setToast(`${item.name}を売った！`); sfx('coin');
  };
  const useItem = (id:ItemId) => {
    const item=items[id],s=stateRef.current; if(item.kind!=='item'||(s.inventory[id]??0)<1) return;
    const hp=item.healHp?Math.min(maxHp(s.level),s.hp+item.healHp):s.hp;
    const mp=item.healMp?Math.min(maxMp(s.level),s.mp+item.healMp):s.mp;
    if(hp===s.hp&&mp===s.mp) return;
    update(prev=>({...prev,hp,mp,inventory:{...prev.inventory,[id]:(prev.inventory[id]??0)-1}}));
    setRecovery(previous=>({sequence:(previous?.sequence??0)+1,hp:hp-s.hp,mp:mp-s.mp,source:'inventory'}));
    setToast(`${item.name}を使った！ ${item.healHp?`HP +${hp-s.hp}`:`MP +${mp-s.mp}`}`); sfx('heal');
  };
  const equipItem = (id:ItemId) => {
    const item=items[id]; if((stateRef.current.inventory[id]??0)<1 || (item.kind!=='weapon'&&item.kind!=='armor')) return;
    update(s=>({...s,equipment:{...s.equipment,[item.kind]:id}})); setToast(`${item.name}を装備した！`); sfx('select');
  };
  const restoreBackup=()=>{
    if(!backup)return;
    const restored={...backup,lastSavedAt:Date.now()};
    try {localStorage.setItem(STORAGE,JSON.stringify(restored));}
    catch {setToast('復元できませんでした。今の冒険は変更していません。');return;}
    update(()=>restored);setHasSave(true);setLastSavedAt(restored.lastSavedAt);setSaveFailed(false);
    if(reloadForStory(restored))return;
    const positions=spawnEnemies(restored.defeated);enemyPositionsRef.current=positions;setEnemyPositions(positions);
    npcTalkCounts.current={};setToast('前の冒険を復元しました。「続きから始める」で再開できます。');
  };
  const importSave=(incoming:Save):string|null=>{
    const restored={...incoming,lastSavedAt:Date.now()},previous={...stateRef.current,lastSavedAt:Date.now()};
    try {
      if(hasSave)localStorage.setItem(BACKUP_STORAGE,JSON.stringify(previous));
      localStorage.setItem(STORAGE,JSON.stringify(restored));
    }catch{return '保存先に書き込めませんでした。現在の冒険は変更していません。';}
    if(hasSave)setBackup(previous);
    setLearningSession({active:false,answers:[]});stopPath();update(()=>restored);setHasSave(true);setLastSavedAt(restored.lastSavedAt);setSaveFailed(false);setSaveNotice('');
    const positions=spawnEnemies(restored.defeated);enemyPositionsRef.current=positions;setEnemyPositions(positions);npcTalkCounts.current={};
    setDialogue(null);dialogueRef.current=null;setWorldMenu(null);setShowSettings(false);setLibraryShelf(null);setInventoryOpen(false);setShopType(null);setBattle(null);setPhase('title');
    if(reloadForStory(restored))return null;
    setToast('読み込みました。「続きから始める」で再開できます。');return null;
  };
  const startNew = (chapter:1|2|null=null) => { const previous=stateRef.current;
    if(hasSave){
      const snapshot={...previous,lastSavedAt:Date.now()};
      try {localStorage.setItem(BACKUP_STORAGE,JSON.stringify(snapshot));setBackup(snapshot);}
      catch {setToast('前の冒険を保護できませんでした。新しい冒険はまだ始めていません。');return;}
    }
    setLearningSession({active:false,answers:[]});
    const s={...initialSave(),name:previous.name,backend:previous.backend,track:previous.track,difficulty:previous.difficulty,inertia:previous.inertia}; setSetup({name:hasSave?previous.name:'',backend:previous.backend,track:previous.track,difficulty:previous.difficulty,inertia:previous.inertia}); const positions=spawnEnemies(); enemyPositionsRef.current=positions; setEnemyPositions(positions); npcTalkCounts.current={}; stateRef.current=s; setSave(s); setHasSave(false);setDialogue(null);dialogueRef.current=null;setWorldMenu(null);setShowGuide(false);setShowSettings(false); setInventoryOpen(false); setDresserOpen(false); setShopType(null); setIntroIndex(0); setStartChapter(chapter); setPhase(chapter?'setup':'prologue'); sfx('select'); };
  const finishPrologue = () => { setPhase('setup'); sfx('select'); };
  const beginAdventure = () => {
    const name=setup.name.trim(); if(!name) return;
    // Chapter selection starts a fresh adventure; old quest cursors never carry over.
    const next:Save={...initialSave(),name,backend:setup.backend,track:setup.track,difficulty:setup.difficulty,inertia:setup.inertia};
    if(startChapter===2)Object.assign(next,{
      story:'rescued',completed:true,bossDefeated:true,magicUsed:true,defeated:['boss'],
      level:3,xp:24,hp:maxHp(3),mp:maxMp(3),gold:250,area:'town',pos:maps.town.entry,
    });
    if(reloadForStory(next,startChapter===2?'chapter2':'chapter1'))return;
    update(()=>next);
    const positions=spawnEnemies(next.defeated);enemyPositionsRef.current=positions;setEnemyPositions(positions);
    setHasSave(true); setPhase('world');
    if(startChapter===2)startQuest('village-ledger');else playStory(wakingScene);
  };
  // A fresh adventure that reloaded to load its story pack starts here, once.
  useEffect(()=>{
    let then:string|null=null;
    try{then=localStorage.getItem(PENDING_START);localStorage.removeItem(PENDING_START);}catch{return;}
    if(!then||!loaded.save)return;
    setHasSave(true);setPhase('world');
    if(then==='chapter2')startQuest('village-ledger');else playStory(wakingScene);
  },[]);
  const startReview = (q: Question) => { const enemy: Enemy={id:'review',name:'リトライシャドウ',attackName:'記憶のささやき',x:0,y:0,icon:'♧'}; startBattle(enemy,true,q); };
  const related=battle?.answered?relatedBook(battle.question.id):null;
  const schedule=reviewSchedule(save.learningRecords,reviewNow);
  const learningPacks=activePacks(save);
  // Review draws only from the packs the learner studies now; other packs' records stay in the save.
  // Story bosses draw from the story's backend, so their questions stay reviewable when the chosen backend is not story-ready.
  const storyPacks=activePacks(save,{story:true});
  const inPacks=(id:string)=>{const q=questions.find(q=>q.id===id);return !q?.pack||learningPacks.includes(q.pack)||(!!q.story&&storyPacks.includes(q.pack));};
  const packSchedule=schedule.filter(entry=>inPacks(entry.id)),reviewCount=save.wrong.filter(inPacks).length;
  const wrongQuestions=[...new Set([...save.wrong,...schedule.filter(entry=>entry.due).map(entry=>entry.id)])].map(id=>bossQuestionById(id) ?? questions.find(q=>q.id===id)).filter((q):q is Question=>!!q&&inPacks(q.id));
  const near=phase==='world'&&!dialogue&&!worldMenu&&!showGuide&&!showMap&&!showSettings&&!inventoryOpen&&!dresserOpen&&!libraryShelf&&!shopType?nearbyInteraction(maps[save.area],save.pos,facing,save.story,save.quests):null;
  const nearbyHint=near?{point:near.point,label:near.kind==='event'&&near.action.kind==='chest'&&save.openedChests.includes(near.action.id)?'空の宝箱を調べる':near.label}:undefined;
  const intro=prologue[introIndex];
  const currentLine=dialogue?.lines[dialogue.index];
  const dialogueText=typeof currentLine==='string'?currentLine:currentLine?.text;
  const dialogueSpeaker=typeof currentLine==='string'?dialogue?.speaker:currentLine?.speaker;
  const dialogueFace=typeof currentLine==='string'?dialogue?.face:currentLine?.face;
  const stagePair=dialogue?standingPair(dialogue.lines,dialogue.index):[];

  const cursed=dialogue?.speaker==='？？？の本'||(['battle','encounter'].includes(phase)&&battle?.enemy.id==='mimic-book');
  const golden=['battle','encounter'].includes(phase)&&!!battle?.elite;
  return <div className={`app-shell ${cursed?'cursed-presence':''} ${golden?'golden-presence':''}`}>
    <header className="topbar"><div className="brand"><span className="brand-mark">✧</span><div><strong>ROAD OF ENGINEER</strong><small>忘却の剣と、知識の扉</small></div></div><div className="top-actions">{['battle','church','review-room'].includes(phase)&&learningPanel}{phase==='battle'&&battle?<span className="top-location battlefield-sign"><b>ENCOUNTER</b><span className="battlefield-location">{battleLocation(battle.fromReview?'church':save.area)}</span><strong>{battle.fromReview?'復習の戦い':battle.enemy.boss?'知識の扉を守る者':'敵が現れた！'}</strong><em>{battle.enemy.boss?'BOSS BATTLE':'BATTLE'}</em></span>:<span className="top-location">{phase==='world'?areaLabel[save.area]:phase==='battle'?'戦闘中':phase==='church'?'教会':phase==='review-room'?'復習の部屋':phase==='title'?'冒険の始まり':'物語'}</span>}{['world','church','review-room'].includes(phase)&&<button onClick={()=>{stopPath();setMapView('world');}}>地図</button>}{phase!=='title'&&phase!=='prologue'&&phase!=='setup'&&<button onClick={()=>setShowSettings(true)}>⚙ 学習設定</button>}<button onClick={()=>{stopPath();setShowGuide(true);}} aria-keyshortcuts="F1">操作方法 <kbd className="shortcut-key">F1</kbd></button><button aria-label={muted?'音をオンにする':'音をオフにする'} onClick={toggleSound}>{muted?'♪ 音オフ':'♫ 音オン'}</button></div></header>
    {phase==='title' && <TitleScreen hasSave={hasSave} onNew={()=>startNew()}
      onResume={()=>{setPhase(hasStartedChapter(save.quests)?'world':save.completed?'clear':save.bossDefeated&&['knowledge','legacy','ruins'].includes(save.story)?'epilogue':'world');sfx('select');}}
      resume={<ResumeSummary save={save} savedAt={lastSavedAt}/>}
      management={<>
        <details className="chapter-start"><summary>デバッグ：何章から始める？</summary><p>選んだ章の最初から、新しい冒険を始めます。現在の冒険は「保護した前の冒険」から復元できます。</p><div className="chapter-start-options"><button onClick={()=>startNew(1)}>第一章から始める<small>自宅の朝から</small></button><button onClick={()=>startNew(2)}>第二章から始める<small>第一章クリア済み・LV 3／名簿の異変から</small></button></div></details>
        {backup&&<details className="resume-summary backup-summary"><summary>保護した前の冒険</summary><p>{backup.name}　LV {backup.level} · {areaLabel[backup.area]}</p><p>復元すると、現在の冒険はこのデータに置き換わります。</p><button onClick={restoreBackup}>この冒険を復元する</button></details>}
        <details className="chapter-start backstage-list"><summary>おまけ：裏会議</summary><div className="chapter-start-options">{backstageMeetings.map(m=>{const open=BACKSTAGE_ALL_OPEN||hasSave&&m.unlocked(save);return <button key={m.id} disabled={!open} onClick={()=>{setPhase('backstage');playStory(m.lines,()=>setPhase('title'));}}>{open?`${m.title}「${m.theme}」`:`🔒 ${m.title}（未解放）`}<small>{open?'実は裏でこんな会議をしていました':m.lockedHint??(m.id==='first'?'第一章クリアで解放':'第二章クリアで解放')}</small></button>;})}</div></details>
        <SaveTransfer current={hasSave?save:null} validate={validateIncomingSave} onImport={importSave}/>
      </>}/>}
    {phase==='backstage' && <main className="clear-screen"><span className="eyebrow">BONUS</span><h1>おまけ：裏会議</h1></main>}
    {phase==='prologue' && <main className="prologue-screen">
      <div className="prologue-layout">
        <div className="prologue-art" key={introIndex} role="img" aria-label={intro.title} style={{backgroundImage:`url(${import.meta.env.BASE_URL}prologue/${introIndex<4?'ancient-and-fall':'family-and-dawn'}.png)`,backgroundPosition:`${introIndex%2?100:0}% ${Math.floor((introIndex%4)/2)?100:0}%`}}>
          <span>THE LOST ART OF CODING</span>
        </div>
        <div className="prologue-panel">
          <div className="prologue-progress"><span>序章　{introIndex+1} / {prologue.length}</span><span>{'◆'.repeat(introIndex+1)}{'◇'.repeat(prologue.length-introIndex-1)}</span></div>
          <h2>{intro.title}</h2>
          <div className="prologue-speaker"><CharacterPortrait face={intro.face}/><strong>{intro.speaker}</strong></div>
          <p>{intro.text}</p>
          <div className="prologue-actions"><button className="primary" onClick={()=>introIndex<prologue.length-1?setIntroIndex(introIndex+1):finishPrologue()}>{introIndex<prologue.length-1?'次の場面へ':'目覚める'}　▶</button><button className="text-button" onClick={finishPrologue}>序章をスキップ</button></div>
        </div>
      </div>
    </main>}
    {phase==='setup' && <main className="setup-screen"><div className="setup-panel">
      <span className="eyebrow">THE JOURNEY BEGINS</span>
      <h1>ええと、俺の名前は、、、</h1>
      <p className="setup-intro">{startChapter?`デバッグ：第${startChapter===1?'一':'二'}章の最初から開始します。名前と学習設定を選んでください。`:'目を覚ましたあなたは、自分の名前と、これから学ぶ道を思い出す。'}</p>
      <LearningSetupHelp/>
      <form onSubmit={e=>{e.preventDefault();beginAdventure();}}>
        <label className="setup-name" htmlFor="hero-name">主人公の名前<input id="hero-name" autoFocus maxLength={12} required value={setup.name} onChange={e=>setSetup(s=>({...s,name:e.target.value}))} placeholder="名前を入力"/></label>
        <fieldset className="setup-field"><legend>学ぶ裏側（サーバー）</legend><div className="setup-choice-row">{backendChoices.map(([value,label])=><button key={value} type="button" className={setup.backend===value?'selected':''} aria-pressed={setup.backend===value} onClick={()=>setSetup(s=>({...s,backend:value}))}>{label}</button>)}</div>{backendNote(setup.backend)&&<p>{backendNote(setup.backend)}</p>}</fieldset>
        <fieldset className="setup-field"><legend>学ぶフロントエンド</legend><div className="setup-choice-row">{frontendChoices.map(([value,label])=><button key={value} type="button" className={setup.track===value?'selected':''} aria-pressed={setup.track===value} onClick={()=>setSetup(s=>({...s,track:value}))}>{label}</button>)}</div><p>{setup.track==='none'?`${backendName(setup.backend)}だけを学びます。画面とサーバの連携の問題は出ません。`:`${backendName(setup.backend)}はどの道でも学びます。`}</p></fieldset>
        {setup.track!=='none'&&hasInertia(setup.backend)&&<fieldset className="setup-field"><legend>Laravelと画面のつなぎ方</legend><div className="setup-choice-row"><button type="button" className={setup.inertia?'selected':''} aria-pressed={setup.inertia} onClick={()=>setSetup(s=>({...s,inertia:true}))}>Inertia連携</button><button type="button" className={!setup.inertia?'selected':''} aria-pressed={!setup.inertia} onClick={()=>setSetup(s=>({...s,inertia:false}))}>API連携</button></div><p>選んだ連携方法に応じて問題が変わります。</p></fieldset>}
        <fieldset className="setup-field"><legend>難易度</legend><DifficultyPicker value={setup.difficulty} onChange={difficulty=>setSetup(s=>({...s,difficulty}))}/><p className="difficulty-note">難易度で変わるのは出題内容です。通常戦は4択とコード穴埋め（選択・入力）。ボスは全難易度共通の3段階の復旧をCLI入力で攻略します。敵の強さ・HP・報酬は共通です。</p></fieldset>
        <button className="primary setup-submit" type="submit" disabled={!setup.name.trim()}>{startChapter?`第${startChapter===1?'一':'二'}章を始める　▶`:'この名前で冒険を始める　▶'}</button>
      </form>
    </div></main>}
    {levelUp&&!['world','epilogue'].includes(phase)&&<div className="daily-level-up"><LevelUpCue event={levelUp}/></div>}
    {phase==='world' && <WorldScene reviewCount={reviewCount} goldenEnemies={goldenEnemies} notices={learningPanel} onFlags={()=>setDesigner('flags')} onBestiary={()=>setDesigner('bestiary')} onGallery={()=>setDesigner('gallery')} bestiaryOwned={save.quests['cursed-book']?.step==='complete'} onSfx={()=>setDesigner('sfx')} onBgm={()=>setDesigner('bgm')} onWarp={area=>transition(stateRef.current.area,area)} save={save} chestReward={chestReward} levelUp={levelUp} recovery={recovery?.source==='world'?recovery:null} objectiveOverride={chapterObjective(save.quests)} villageAct={save.area==='village'?chapterTwoAct(save.quests):-1} nearbyHint={nearbyHint} enemyPositions={enemyPositions} menu={worldMenu} knightVisible={!dialogue?.lines.slice(0,dialogue.index+1).some(line=>typeof line!=='string'&&line.action==='knight-leaves')} mayorRushedIn={!!dialogue?.lines.slice(0,dialogue.index+1).some(line=>typeof line!=='string'&&line.action==='mayor-enters')} onGuide={()=>{stopPath();setShowGuide(true);}} onMap={(tab='world')=>{stopPath();setWorldMenu(null);setMapView(tab);}} onMenu={menu=>{stopPath();setWorldMenu(menu);}} onTile={clickTile} onChurch={enterChurch} onInventory={()=>setInventoryOpen(true)} onSettings={()=>setShowSettings(true)} onQuit={()=>{let quit=false;startDialogue('語り手','📜',['冒険を保存してタイトルへ戻りますか？'],[{label:'はい',response:'冒険を保存しました。タイトルへ戻ります。',onChoose:()=>{quit=true;}},{label:'いいえ',response:'冒険を続けます。'}],()=>{if(!quit)return;persistSave(stateRef.current);setWorldMenu(null);setPhase('title');});}} onSound={toggleSound} muted={muted} walking={walking} facing={facing}/>}
    {phase==='encounter' && battle && <BattleEncounter enemy={battle.enemy} heroName={save.name} banterSeed={battle.banterSeed} onEnter={()=>setPhase('battle')}/>}
    {phase==='battle' && battle && <main className={`battle-layout ${isFillQuestion(battle.question)?'fill-battle':''}`}><section className="combat-panel"><BattleStage area={battle.fromReview ? 'church' : save.area} enemy={battle.enemy} enemyHp={battle.hp} enemyMaxHp={battle.maxHp} enemyLevel={battle.enemy.boss||battle.set||battle.fromReview?undefined:battle.stats.level} hero={save} heroMaxHp={maxHp(save.level)} heroMaxMp={maxMp(save.level)} attack={battle.answered ? battle.correct ? 'hero' : battle.fromReview ? null : 'enemy' : null} attackRound={battle.rounds} answered={battle.answered} attackAnimating={attackAnimating} impact={battle.impact} bossStage={battle.bossStage} banterSeed={battle.banterSeed} heroTechnique={battle.heroTechnique}/><div className="question-card"><div className="question-kicker"><span>{isFillQuestion(battle.question)?isChoiceQuestion(battle.question)?'✦ CODE CHOICE':'✎ CODE INPUT':battle.question.kind==='cli'?'⌘ CLI CHALLENGE':'✦ FOUR CHOICES'}</span><span>{difficultyLabel[battle.question.difficulty]} · {battle.question.pack==='rails'?'Rails':battle.question.pack==='react'?'React':battle.question.pack==='vue'?'Vue':battle.question.pack==='laravel-inertia'?'Inertia':battle.question.pack==='http-api'?'API連携':'Laravel'}</span></div>{battle.enemy.boss&&<div className="boss-progress"><strong>復旧 {battle.bossStage+1} / {bossStages.length} · {bossStages[battle.bossStage].title}</strong><ol>{bossStages.map((stage,i)=><li key={stage.title} aria-current={i===battle.bossStage?'step':undefined} className={i<battle.bossStage?'done':i===battle.bossStage?'current':''}>{i<battle.bossStage?'✓':i+1} {stage.title}</li>)}</ol><p>症状を読んで対処すると防御が崩れます。追撃で突破し、次の復旧へ。時間制限はありません。</p></div>}<h3>{battle.question.prompt}</h3>{isFillQuestion(battle.question)&&<div className="mobile-question-code"><QuestionCode question={battle.question} answered={battle.answered}/></div>}{battle.question.code&&!isFillQuestion(battle.question)&&<pre>{battle.question.code}</pre>}{isChoiceQuestion(battle.question)?<div className={`options ${battle.question.options!.every(o=>o.length<=28)?'compact':''} ${battle.ability.shown&&!battle.answered?'scrambled':''}`}>{battle.question.options!.map((option,i)=><button key={i} data-shortcut={String.fromCharCode(97+i)} aria-keyshortcuts={String.fromCharCode(65+i)} title={`${String.fromCharCode(65+i)}キーで回答`} disabled={battle.answered||battle.eliminated===i} className={`${battle.answered&&i===battle.question.answer?'right':''} ${battle.answered&&i!==battle.question.answer?'faded':''} ${battle.eliminated===i?'eliminated':''}`} onClick={()=>answer(i)}><span>{String.fromCharCode(65+i)}</span>{battle.eliminated===i?'魔法で除外':option}</button>)}</div>:<form className="cli-form" onSubmit={e=>{e.preventDefault();answer(battleInput);}}><label htmlFor="cli-answer">{isFillQuestion(battle.question)?'① に入るコード':'ゲーム内CLI'}</label><div><span>❯</span><input id="cli-answer" autoFocus spellCheck={false} value={battleInput} onChange={e=>setBattleInput(e.target.value)} disabled={battle.answered} autoComplete="off" autoCapitalize="off" placeholder={isFillQuestion(battle.question)?'① に入る単語・式を入力':'コマンドを入力'}/><button disabled={battle.answered||!battleInput.trim()}>{isFillQuestion(battle.question)?'回答 ↵':'実行 ↵'}</button></div></form>}{battleNote&&<div className={`battle-note ${battle.correct?'success':'fail'}`}>{battleNote}</div>}{battle.answered&&<button className="primary next-turn" data-shortcut="n" aria-keyshortcuts="N" disabled={attackAnimating} onClick={battleNext}>{battle.fromReview&&reviewCourse?reviewCourse.index+1<reviewCourse.questions.length?'次の復習へ':'復習結果を見る':battle.hp<=0?'戦闘を終える':save.hp<=0&&battle.set?'最初から挑み直す':save.hp<=0&&!battle.fromReview?'教会へ':battle.set&&!battle.correct?'同じ問いに再挑戦':battle.enemy.boss?battle.correct?bossGuardBroken(battle.hp,battle.bossStage)?'次の復旧へ':'隙を突いて追撃する':'同じ状況に再挑戦':battle.fromReview&&!battle.correct?'もう一度挑戦する':'次の問題へ'}　▶ <kbd className="shortcut-key">N / Enter</kbd></button>}{battle.enemy.boss&&!battle.answered&&<div className="boss-hints"><button className="magic-button" data-shortcut="h f4" aria-keyshortcuts="H F4" disabled={battle.hints>=2} onClick={()=>setBattle({...battle,hints:Math.min(2,battle.hints+1)})}>✦ ヒントを見る（無料） {battle.hints} / 2 <kbd className="shortcut-key">H / F4</kbd></button>{bossStages[battle.bossStage].hints.slice(0,battle.hints).map((hint,i)=><p key={i}>{hint}</p>)}</div>}{(sealed(battle.ability)||battle.ability.leak>0)&&!battle.answered&&<p className="ability-status" role="status">{sealed(battle.ability)&&<span>🔒 デッドロック：まほう・アイテム封印中</span>}{battle.ability.leak>0&&<span>💧 リーク {battle.ability.leak}/3：敵の攻撃力アップ中</span>}</p>}<div className="battle-actions">{!battle.answered&&save.bossDefeated&&isChoiceQuestion(battle.question)&&<button className="magic-button" data-shortcut="m f3" aria-keyshortcuts="M F3" disabled={save.mp<1||battle.eliminated!==null||sealed(battle.ability)} title="見極めの魔法：誤った選択肢を一つ消す（MP 1）" onClick={castMagic}>まほう <small>MP1</small> <kbd className="shortcut-key">M</kbd></button>}{!battle.answered&&<button className="magic-button" data-shortcut="i f2" aria-keyshortcuts="I F2" disabled={sealed(battle.ability)} title="どうぐを使う（I / F2）" onClick={()=>setInventoryOpen(true)}>アイテム <kbd className="shortcut-key">I</kbd></button>}{!battle.fromReview&&!battle.enemy.boss&&!battle.set&&battle.enemy.id!=='after-gate'&&<button className="magic-button flee-button" title="戦闘から退く（報酬なし）" disabled={attackAnimating||save.hp<=0} onClick={retreat}>にげる <small>報酬なし</small></button>}{battle.fromReview&&<button className="magic-button flee-button" data-shortcut="r" aria-keyshortcuts="R" disabled={attackAnimating} onClick={()=>{if(reviewCourse)setReviewResult(`復習コースを中断：回答 ${reviewCourse.answered}問 · 正解 ${reviewCourse.correct}問`);setReviewCourse(null);setBattle(null);setBattleInput('');setBattleNote('');setPhase('review-room');}}>← 復習の部屋へ戻る <kbd className="shortcut-key">R</kbd></button>}</div></div></section><aside className="explain-panel">{isFillQuestion(battle.question)&&<div className="desktop-question-code"><QuestionCode question={battle.question} answered={battle.answered}/></div>}<div className="explain-header"><span className="eyebrow">GRIMOIRE</span><h2>知識の書</h2><p>問いを解くたび、失われた言葉が戻ってくる。</p></div>{battle.answered?<div className="explain-content"><span className={battle.correct?'answer-tag good':'answer-tag bad'}>{battle.correct?'正解':'復習ポイント'}</span><h3>答え：{battle.question.reveal}</h3><p>{battle.question.explanation}</p>{wrongChoiceReason(battle.question,battle.submitted)&&<p className="tip-box"><strong>選んだ答えについて</strong><br/>{wrongChoiceReason(battle.question,battle.submitted)}</p>}{related&&<button onClick={()=>{bookmarkBook(related.shelf.id,related.book.id);setLibraryShelf(related.shelf);}}>関連する本「{related.book.title}」を読む</button>}<div className="tip-box">間違えた問題は教会の「復習の部屋」で振り返れます。</div></div>:<div className="explain-placeholder"><div>✧</div><p>回答するとここに解説が表示されます。</p></div>}<div className="battle-stats"><span>正解 {save.correct}</span><span>回答 {save.total}</span><span>復習 {reviewCount}</span></div></aside></main>}
    {phase==='church' && <main className="church-screen"><div className="church-visual"><img src={`${import.meta.env.BASE_URL}maps/church-town-320x256.png`} alt="黎明の教会"/><h2>黎明の教会</h2><p>「間違いは、道を照らす灯火です」</p></div><div className="church-card"><div className="church-content"><div className="priest-portrait"><CharacterPortrait face="👩🏼" standing/></div><h3>司祭セラ</h3>{['mayor','ruins','homecoming'].includes(save.story)&&<button className="primary" onClick={visitHanna}>ハンナを見舞う</button>}<p>「心と体を休めていってください。問いを振り返りたいときは、奥の復習の部屋へどうぞ」</p><div className="heal-stats"><span>HP {save.hp} / {maxHp(save.level)}</span><span>MP {save.mp} / {maxMp(save.level)}</span></div>{recovery?.source==='church'&&<RecoveryCue key={recovery.sequence} event={recovery}/>}<button className="primary" onClick={()=>{const current=stateRef.current,hp=maxHp(current.level)-current.hp,mp=maxMp(current.level)-current.mp;if(hp||mp)setRecovery(previous=>({sequence:(previous?.sequence??0)+1,hp,mp,source:'church'}));else setRecovery(null);update(s=>({...s,hp:maxHp(s.level),mp:maxMp(s.level)}));setToast('HPとMPが全回復した。');sfx('heal');}}>HP・MPを回復する ✦</button><button className="church-room-door" onClick={()=>{setPhase('review-room');sfx('door');}}><span><strong>📖 復習の部屋へ入る</strong><small>教会の奥の別室 · 復習する問題 {wrongQuestions.length} 問</small></span><span aria-hidden="true">▶</span></button></div><button className="back-link" onClick={()=>{setPhase('world');update(s=>({...s,area:'town',pos:{x:13,y:16}}));}}>← 町へ戻る</button></div></main>}
    {phase==='review-room' && <ReviewRoom questionBank={questionBank} questions={wrongQuestions} schedule={packSchedule} courseResult={reviewResult} onStartCourse={qs=>{if(!qs.length)return;setReviewResult('');setReviewCourse({questions:qs,index:0,answered:0,correct:0});startReview(qs[0]);}} onStart={q=>{setReviewCourse(null);startReview(q);}} onLeave={()=>{setPhase('church');sfx('door');}}/>}
    {phase==='epilogue' && <main className="epilogue-screen"><img className="gate-art" src={`${import.meta.env.BASE_URL}maps/ruins-gate-128.png`} alt="開いた遺跡の門"/><div className="story-card">{levelUp&&<LevelUpCue event={levelUp}/>}<span className="eyebrow">THE FIRST GATE IS OPEN</span><h2>{epilogueStep===0?'知識の扉が開いた':epilogueStep===1?'魔法「見極め」を獲得！':'新たな知識を試そう'}</h2><p>{epilogueStep===0?'守護者の目に静かな光が戻った。「私は知識を守る者。魔王の声に、務めさえ忘れていた……」。開いた扉の先から、失われた知識があふれ出す。':epilogueStep===1?'魔法を使うと、4択の誤った答えを一つ消せる。MPを1消費し、教会で回復できる。':'正気に戻った守護者が訓練用の問いを示した。見極めで偽りを見破り、答えよう。この力を、ハンナのもとへ持ち帰るために。'}</p><button className="primary" onClick={()=>{if(epilogueStep<2)setEpilogueStep(epilogueStep+1);else startBattle({id:'after-gate',name:'デバッグキーパー',attackName:'記憶の衝撃',x:0,y:0,icon:'✧'} ,false,selectQuestion(questions,stateRef.current,Math.random,true));}}>{epilogueStep<2?'次へ':'魔法を試す'}　▶</button></div></main>}
    {phase==='clear' && <main className="clear-screen"><img className="clear-symbol" src={`${import.meta.env.BASE_URL}maps/ruins-gate-128.png`} alt="開いた遺跡の門"/><span className="eyebrow">CHAPTER 1 COMPLETE</span><h1>{save.story==='rescued'?'今度は、助けられた。':'最初の扉は、開かれた。'}</h1><p>{save.story==='rescued'?'ハンナの魔物化を止め、あなたのことを思い出してもらえた。世界の知識を救う旅と、騎士の証言を手がかりに両親の行方を確かめる旅が、ここから始まる。':'失われた知識の一片を取り戻した。魔王との戦いは、まだ始まったばかり。'}</p><div className="result-grid"><div><strong>{save.level}</strong><span>到達レベル</span></div><div><strong>{save.correct}/{save.total}</strong><span>正解数</span></div><div><strong>{save.defeated.length}</strong><span>倒した敵</span></div><div><strong>{save.magicUsed?'✓':'—'}</strong><span>魔法「見極め」</span></div></div><div className="clear-actions"><QuestStartButtons save={save} onStart={startQuest}/><button className="primary" onClick={()=>{setPhase('world');update(s=>({...s,area:'town',pos:maps.town.entry}));}}>町へ戻って冒険を続ける</button><button onClick={()=>setPhase('title')}>タイトルへ</button></div></main>}
    {dialogue&&(phase==='world'||phase==='backstage')&&typeof currentLine!=='string'&&currentLine?.stage!==false&&(currentLine?.art!==undefined||currentLine?.fire||(currentLine?.standing??currentLine?.face))&&<div key={dialogue.index} className={`story-stage${currentLine.fire?' is-fire':''}${currentLine.shake?' is-shake':''}`} aria-hidden="true">
      {currentLine.art!==undefined&&<div className={`story-art${typeof currentLine.art==='string'&&currentLine.art.startsWith('../lessons/')?' is-diagram':''}`} style={{backgroundImage:`url(${import.meta.env.BASE_URL}prologue/${typeof currentLine.art==='string'?currentLine.art:'chapter-two/attack-'+['sky','fire','rangers','final','villagers','forgotten','aftermath'][currentLine.art]}.png)`}}/>}
      {currentLine.fire&&<div className="story-fire"><i/><i/><i/><i/><i/><i/></div>}
      {stagePair.map(slot=><StandingArt key={slot.side} name={slot.name} side={slot.side} active={slot.active}/>)}
    </div>}
    {dialogue&&(phase==='world'||phase==='backstage')&&<div className="dialogue-overlay"><div className="dialogue-box" onClick={advanceDialogue}><div className="dialogue-portrait"><CharacterPortrait face={dialogueFace??'📜'}/></div><div className="dialogue-text"><strong>{dialogueSpeaker}</strong><p>{dialogueText}</p>{dialogue.study&&dialogue.index===dialogue.lines.length-1&&<QuestStudyPanel study={dialogue.study} answered={dialogue.answered} correct={dialogue.correct}/>} {dialogue.question?.code&&dialogue.index===dialogue.lines.length-1&&<div className="quest-question-context" onClick={e=>e.stopPropagation()}><small>{dialogue.question.filename}</small><pre className="quest-question-code" tabIndex={0} aria-label="実習のコードとデータ" onKeyDown={e=>e.stopPropagation()}><code>{dialogue.question.code}</code></pre></div>}{dialogue.index===dialogue.lines.length-1&&dialogue.choices?.length?<DialogueChoices choices={dialogue.choices} onChoose={choice=>{choice.onChoose?.();setDialogue({...dialogue,lines:[choice.response],index:0,choices:undefined,question:undefined,answered:choice.correct!==undefined,correct:choice.correct});sfx('select');}}/>:<span>クリック / Enter で次へ　▼</span>}</div></div></div>}
    {libraryShelf&&<LibraryPanel questionBank={questionBank} key={libraryShelf.id} shelf={libraryShelf} readBooks={save.readBooks} bookmark={save.bookmarks[libraryShelf.id]} onBookmark={bookmarkBook} onPracticeAnswer={(q,correct)=>answerQuestQuestion(q,correct,'book')} onSelectBook={(shelf,bookId)=>{bookmarkBook(shelf.id,bookId);setLibraryShelf(shelf);}} onToggleRead={toggleReadBook} onClose={()=>setLibraryShelf(null)}/> }
    {dresserOpen&&<DresserPanel opened={dresserFound} reading={readingLetter} onRead={()=>setReadingLetter(value=>!value)} onClose={()=>setDresserOpen(false)}/> }
    {shopType&&<ShopPanel type={shopType} mode={shopMode} save={save} onMode={setShopMode} onBuy={buyItem} onSell={sellItem} onClose={()=>setShopType(null)}/> }
    {inventoryOpen&&<InventoryPanel save={save} recovery={recovery?.source==='inventory'?recovery:null} onUse={useItem} onEquip={equipItem} onReadLetter={()=>{setInventoryOpen(false);setReadingLetter(true);setDresserFound(false);setDresserOpen(true);}} onClose={()=>{setInventoryOpen(false);setRecovery(null);}}/> }
    {designer&&<div className="modal-backdrop sfx-backdrop" role="dialog" aria-label={designer==='sfx'?'効果音さくせい':designer==='bgm'?'BGMさくせい':designer==='bestiary'?'モンスター図鑑':designer==='gallery'?'石板ギャラリー':'進行スイッチ'}><div className="sfx-modal"><Suspense fallback={<p>読み込み中…</p>}>{designer==='gallery'?<TabletGallery readBooks={save.readBooks} onClose={()=>setDesigner(null)}/>:designer==='bestiary'?<MonsterBook defeated={save.defeated} onClose={()=>setDesigner(null)}/>:designer==='sfx'?<SfxDesigner onClose={()=>setDesigner(null)}/>:designer==='bgm'?<BgmDesigner onClose={()=>setDesigner(null)}/>:<FlagSwitches save={save} onClose={()=>setDesigner(null)} onBossBattle={id=>{const ranger=rangerBattles[id];if(!ranger)return;setDesigner(null);setWorldMenu(null);startBattleRef.current(ranger.enemy);}} onResetLearning={()=>{setLearningSession({active:false,answers:[]});setToast('今日の学習の進みをリセットしました');}} onChange={(fn,message)=>{update(s=>{const next={...s,...fn(s)};if(next.defeated!==s.defeated){const positions=spawnEnemies(next.defeated);enemyPositionsRef.current=positions;setEnemyPositions(positions);}return next;});setToast(message);}}/>}</Suspense></div></div>}
    {showSettings&&<div className="modal-backdrop"><div className="settings-modal"><div className="modal-heading"><div><span className="eyebrow">ADVENTURE SETTINGS</span><h2>学習設定</h2></div><button onClick={()=>setShowSettings(false)} aria-label="閉じる">×</button></div><LearningSetupHelp/><label>主人公の名前<input maxLength={12} value={save.name} onChange={e=>update(s=>({...s,name:e.target.value||'旅人'}))}/></label><div className="setting-group"><span>学ぶ裏側</span><div className="segmented">{backendChoices.map(([value,label])=><button key={value} className={save.backend===value?'selected':''} onClick={()=>changePacks({backend:value})}>{label}</button>)}</div>{backendNote(save.backend)&&<small>{backendNote(save.backend)}</small>}</div><div className="setting-group"><span>学ぶフロントエンド</span><div className="segmented">{frontendChoices.map(([value,label])=><button key={value} className={save.track===value?'selected':''} onClick={()=>changePacks({track:value})}>{label}</button>)}</div></div><div className="setting-group"><span>難易度</span><DifficultyPicker value={save.difficulty} onChange={difficulty=>update(s=>({...s,difficulty}))}/><small>出題内容が切り替わります。敵の強さ・HP・報酬は共通です。</small></div>{save.track!=='none'&&hasInertia(save.backend)&&<label className="toggle-row"><span><strong>Inertia環境</strong><small>オン：Inertia連携 / オフ：Laravel API連携</small></span><input type="checkbox" checked={save.inertia} onChange={e=>changePacks({inertia:e.target.checked})}/></label>}<small className="setting-pack-note">切り替えても、物語の進み・レベル・記録はそのまま。復習は今の学習内容の問題から出ます。</small><label className="volume-row">音量 <input type="range" min="0" max="1" step="0.05" value={volume} onChange={e=>setVolume(Number(e.target.value))}/></label><QuestJournal save={save} onStart={startQuest} onReview={id=>{setShowSettings(false);setWorldMenu(null);setPhase('world');reviewQuest(id);}}/><LessonList readBooks={save.readBooks} onOpen={id=>{setShowSettings(false);setWorldMenu(null);setPhase('world');openLesson(id);}}/><DialogueHistoryPanel entries={save.dialogueLog}/><LearningRecordPanel questionBank={questionBank} records={save.learningRecords}/><SaveTransfer current={hasSave?save:null} validate={validateIncomingSave} onImport={importSave}/><button className="primary close-settings" onClick={()=>setShowSettings(false)}>冒険へ戻る</button></div></div>}
    {mapView&&<TravelMap initialTab={mapView} area={save.area} position={save.pos} inChurch={phase==='church'||phase==='review-room'} onClose={()=>setMapView(null)}/>}
    {showGuide&&<ControlsGuide onClose={()=>setShowGuide(false)}/>}
    {saveNotice&&<aside className="save-status save-error" role="status"><p>{saveNotice}</p><button onClick={()=>setSaveNotice('')}>確認しました</button></aside>}
    {hasSave&&<SaveStatus failed={saveFailed} savedAt={lastSavedAt} onRetry={()=>persistSave(stateRef.current)}/>}
    {toast&&<div className="toast">✦ {toast}</div>}
  </div>;
}
