import { withPack, type PackId, type ConceptId } from './packs/classify';
import { memoryEnemyCopies, memoryEnemyInstanceId } from './world/memoryEnemyIdentity';
import { resourceQuestions } from './resourceQuestions';
import { rangerBattleQuestions } from './rangerBattleQuestions';
import { hedoroBattleQuestions } from './hedoroBattleQuestions';
import { clownBattleQuestions } from './clownBattleQuestions';
import { samuraiBattleQuestions } from './samuraiBattleQuestions';
import { underseaEnemies } from './world/undersea';
import { royalGateFolk } from './world/royalGate';
import { chapterTwoQuestions } from './chapterTwoQuestions';
import { moreQuestions } from './moreQuestions';
import { fillQuestions } from './fillQuestions';
import { beginnerQuestions } from './beginnerQuestions';
import { battleQuestionsBeginnerBasics } from './battleQuestionsBeginnerBasics';
import { battleQuestionsFill } from './battleQuestionsFill';
import { battleQuestionsMoreAdvanced } from './battleQuestionsMoreAdvanced';
import { battleQuestionsCore } from './battleQuestionsCore';
import { battleQuestionsMoreIntermediate } from './battleQuestionsMoreIntermediate';
import { battleQuestionsMoreBeginner } from './battleQuestionsMoreBeginner';
import { dungeonTiles, dungeonEntry, dungeonEnemies } from './world/caveLayout';
import { mountainVillageGate, mountainVillageReturn } from './world/mountainVillage';

export type Track = 'react' | 'vue';
export type Difficulty = 'beginner' | 'intermediate' | 'advanced';
export type HouseArea = 'home' | 'elderHouse' | 'scholarHouse' | 'childHouse' | 'guestHouse' | 'weaponShop' | 'armorShop' | 'itemShop' | 'backendLibrary';
export type Area = 'crudCreate' | 'crudRead' | 'crudUpdate' | 'crudDelete' | 'town' | 'field' | 'dungeon' | 'village' | 'undersea' | 'royalGate' | 'librarySecondFloor' | 'libraryThirdFloor' | 'libraryFourthFloor' | 'backendSecondFloor' | HouseArea;
export type Question = {
  id: string;
  difficulty: Difficulty;
  topic: 'frontend' | 'laravel' | 'connection';
  track?: Track;
  /** Language pack (docs/architecture/language-packs.md); filled in by withPack. */
  pack?: PackId;
  concept?: ConceptId;
  /** Drawn only by its story boss battle. */
  story?: boolean;
  inertia?: boolean;
  kind: 'choice' | 'cli' | 'fill-choice' | 'fill-input';
  filename?: string;
  prompt: string;
  code?: string;
  options?: string[];
  answer?: number;
  accepted?: string[];
  reveal: string;
  explanation: string;
};

const choice = (id: string, difficulty: Difficulty, topic: Question['topic'], prompt: string, options: [string,string,string,string], answer: number, explanation: string, extra: Partial<Question> = {}): Question => ({ id, difficulty, topic, kind: 'choice', prompt, options, answer, reveal: options[answer], explanation, ...extra });
const cli = (id: string, difficulty: Difficulty, topic: Question['topic'], prompt: string, accepted: string[], explanation: string, extra: Partial<Question> = {}): Question => ({ id, difficulty, topic, kind: 'cli', prompt, accepted, reveal: accepted[0], explanation, ...extra });

const rawQuestions: Question[] = [
  choice('r-b-1','beginner','frontend','Reactで画面の一部分を再利用する単位は？',['コンポーネント','マイグレーション','ルート','ミドルウェア'],0,'ReactのUIはコンポーネントを組み合わせて作ります。',{track:'react'}),
  choice('r-b-2','beginner','frontend','親コンポーネントから子に渡す値は？',['state','props','route','migration'],1,'propsは親から子に渡す読み取り専用の入力です。',{track:'react'}),
  choice('r-b-3','beginner','frontend','画面内で変化し、再描画に使う値は？',['props','state','controller','schema'],1,'stateが変わると、Reactは必要な表示を更新します。',{track:'react'}),
  choice('r-b-4','beginner','frontend','TSXで複数の要素を返すとき、外側に使えるものは？',['Fragment','Route','Seeder','Request'],0,'Fragment（<>...</>）なら余分なDOM要素を増やさずに要素をまとめられます。',{track:'react'}),
  choice('r-i-1','intermediate','frontend','useStateの更新で正しい書き方は？',['count = count + 1','setCount(count + 1)','props.count++','return count++'],1,'stateはsetterを使って更新します。',{track:'react',code:'const [count, setCount] = useState(0);'}),
  choice('r-i-2','intermediate','frontend','配列から一覧を描画するとき、各要素に必要な識別子は？',['key','id属性のみ','ref','name'],0,'keyは兄弟要素の間で一意にし、Reactが項目を追跡できるようにします。',{track:'react'}),
  choice('r-i-3','intermediate','frontend','この型でtitleはどう扱われる？',['必須の文字列','省略可能な文字列','数値のみ','任意の関数'],1,'? はプロパティが省略可能であることを示します。',{track:'react',code:'type Props = { title?: string };'}),
  choice('r-a-1','advanced','frontend','前のstateを元に更新するとき、安全な書き方は？',['setCount(count + 1)を連続で2回','setCount(prev => prev + 1)','count++','props.count = 1'],1,'関数型更新は直前のstateを受け取るので、連続更新でも意図を表せます。',{track:'react'}),
  choice('r-a-2','advanced','frontend','子の複数箇所で同じ状態が必要。まず検討する設計は？',['各子が別々に保持','共通の親へ状態を持ち上げる','DOMを直接書き換える','すべてグローバル変数にする'],1,'共有状態は共通の親に持たせ、propsで必要な子へ渡すのが基本です。',{track:'react'}),
  choice('r-a-3','advanced','frontend','この関数で配列の要素を直接変更しない方法は？',['items.push(item)','items[0] = item','setItems(prev => [...prev, item])','props.items.push(item)'],2,'新しい配列を作ってstate setterへ渡すと、更新を追跡しやすくなります。',{track:'react'}),

  choice('v-b-1','beginner','frontend','Vueで画面の一部分を再利用する単位は？',['コンポーネント','マイグレーション','ルート','ミドルウェア'],0,'Vueの画面もコンポーネントを組み合わせて作ります。',{track:'vue'}),
  choice('v-b-2','beginner','frontend','親コンポーネントから子へ値を渡す仕組みは？',['props','emit','migration','route'],0,'propsは親から子へ渡す入力です。',{track:'vue'}),
  choice('v-b-3','beginner','frontend','Vueのテンプレートで値を表示する基本の構文は？',['{{ value }}','${value}','<% value %>','#value'],0,'二重波括弧の補間で値をテキストとして表示します。',{track:'vue'}),
  choice('v-b-4','beginner','frontend','Vueでボタンのクリックを受け取る記法は？',['@click','@route','#click','v-props'],0,'@clickはv-on:clickの省略形です。',{track:'vue'}),
  choice('v-i-1','intermediate','frontend','このコードでcountを1増やす式は？',['count++','count.value++','setCount(count + 1)','props.count++'],1,'script内でrefの値へアクセスするときは.valueを使います。',{track:'vue',code:'const count = ref<number>(0);'}),
  choice('v-i-2','intermediate','frontend','子コンポーネントから親へ出来事を通知する基本の仕組みは？',['emit','propsを書き換える','migration','computed'],0,'子から親への通知にはイベントのemitを使います。',{track:'vue'}),
  choice('v-i-3','intermediate','frontend','一覧表示で各要素を識別するために付けるものは？',[':key','@click','v-model','ref'],0,'v-forの要素には安定した:keyを指定します。',{track:'vue'}),
  choice('v-a-1','advanced','frontend','元の値から導ける表示用の値に適したものは？',['computed','同じ値を二重にrefへ保存','直接DOM操作','migration'],0,'computedは依存するリアクティブな値から導出値を計算します。',{track:'vue'}),
  choice('v-a-2','advanced','frontend','propsを子で直接変更したい。基本的にどうする？',['直接代入する','親へイベントを通知する','DOMを書き換える','型をanyにする'],1,'propsは親からの入力として扱い、変更は親へイベントで通知します。',{track:'vue'}),
  choice('v-a-3','advanced','frontend','非同期通信の結果に応じて表示を変えるには？',['結果をリアクティブな状態に入れる','HTML文字列を常に直接書き換える','propsを変異させる','CSSだけで判断する'],0,'結果と読み込み状態をリアクティブに管理してテンプレートへ反映します。',{track:'vue'}),

  choice('l-b-1','beginner','laravel','LaravelでURLと処理を結びつける設定は？',['ルート','コンポーネント','props','ref'],0,'ルートはリクエストの行き先を定義します。'),
  choice('l-b-2','beginner','laravel','HTTPリクエストを受け、処理をまとめるクラスは？',['コントローラ','コンポーネント','スタイルシート','型エイリアス'],0,'コントローラはリクエストへの応答処理を整理します。'),
  choice('l-b-3','beginner','laravel','入力値が条件を満たすか確認する処理は？',['バリデーション','レンダリング','スタイリング','マウント'],0,'バリデーションは入力の形式や必須条件を確かめます。'),
  cli('l-b-cli','beginner','laravel','LaravelのCLIで使う実行ファイル名を入力せよ。',['artisan','php artisan'],'artisanはLaravelのコマンドラインツールです。'),
  cli('l-b-cli-2','beginner','laravel','Artisanで利用可能なコマンドの一覧を表示するコマンドを入力せよ。',['php artisan list','artisan list'],'listで使えるArtisanコマンドを確認できます。'),
  cli('l-b-cli-3','beginner','laravel','Artisanコマンドのヘルプを表示するコマンドを入力せよ。',['php artisan help','artisan help'],'helpでコマンドの説明や引数を確認できます。'),
  choice('l-i-1','intermediate','laravel','フォーム入力を保存する前にまず行うべきことは？',['バリデーション','CSSの変更','ブラウザ再起動','ルート削除'],0,'サーバ側で入力を検証してから利用します。'),
  choice('l-i-2','intermediate','laravel','データベースのテーブル構造の変更履歴を管理するものは？',['マイグレーション','props','TSX','Fragment'],0,'マイグレーションはDBスキーマの変更をコードで管理します。'),
  choice('l-i-3','intermediate','laravel','このルートが受け付けるHTTPメソッドは？',['GET','POST','PUT','DELETE'],1,'Route::postはPOSTリクエストを扱います。',{code:"Route::post('/notes', [NoteController::class, 'store']);"}),
  cli('l-i-cli','intermediate','laravel','Laravelの登録済みルートを一覧表示するコマンドを入力せよ。',['php artisan route:list','artisan route:list'],'route:listでルート一覧を確認できます。'),
  cli('l-i-cli-2','intermediate','laravel','PostControllerを作成するArtisanコマンドを入力せよ。',['php artisan make:controller PostController','artisan make:controller PostController'],'make:controllerでコントローラの雛形を作れます。'),
  cli('l-i-cli-3','intermediate','laravel','マイグレーションの適用状況を表示するコマンドを入力せよ。',['php artisan migrate:status','artisan migrate:status'],'migrate:statusで各マイグレーションの実行状態を確認できます。'),
  choice('l-a-1','advanced','laravel','閲覧権限を複数のルートへ共通で適用したい。適切な場所は？',['ミドルウェア','CSS','コンポーネント名','マイグレーション名'],0,'ミドルウェアはルートの前後で共通のリクエスト処理を担います。'),
  choice('l-a-2','advanced','laravel','入力値を画面へ戻す前に考慮すべきものは？',['型と公開してよいデータの範囲','変数名の長さだけ','画面の色だけ','配列の順序だけ'],0,'応答では必要なデータだけを渡し、型と公開範囲を意識します。'),
  choice('l-a-3','advanced','laravel','レコードが見つからない場合に404として扱いやすい取得は？',['findOrFail','all','count','pluck'],0,'findOrFailは対象がなければモデル未発見の例外を投げます。'),
  cli('l-a-cli','advanced','laravel','Laravelの未実行マイグレーションを実行するコマンドを入力せよ。',['php artisan migrate','artisan migrate'],'migrateで未実行のマイグレーションを適用します。'),
  cli('l-a-cli-2','advanced','laravel','指定した名前でForm Requestを作成するArtisanコマンドを入力せよ。',['php artisan make:request StorePostRequest','artisan make:request StorePostRequest'],'make:requestでバリデーション用のForm Requestクラスを作れます。'),
  cli('l-a-cli-3','advanced','laravel','ルートキャッシュを削除するArtisanコマンドを入力せよ。',['php artisan route:clear','artisan route:clear'],'route:clearは生成済みのルートキャッシュを削除します。'),

  choice('i-b-1','beginner','connection','InertiaでLaravelからフロントのページへ渡す値は何と呼ぶ？',['props','migration','stylesheet','ref'],0,'Inertiaのページへ渡したデータはpropsとして受け取ります。',{inertia:true}),
  choice('i-b-2','beginner','connection','Inertiaで画面を表示する際、Laravel側が指定するものは？',['ページコンポーネント名','DOMの座標','CSSの画素数','ブラウザの履歴番号'],0,'サーバ側がページ名とpropsを返し、対応する画面を表示します。',{inertia:true}),
  choice('i-i-1','intermediate','connection','Inertiaのページ遷移で、通常のAPI JSONだけを返す代わりに使うものは？',['Inertiaレスポンス','CSSファイル','マイグレーション','コンソールログ'],0,'Inertiaはページ名とpropsを含む応答でサーバと画面をつなぎます。',{inertia:true}),
  choice('i-i-2','intermediate','connection','Inertiaページのpropsの型を決める主な利点は？',['受け取るデータの形を確認できる','DBが自動で消える','CSSが不要になる','通信が必ずゼロになる'],0,'TypeScriptの型でページが期待するデータを明確にできます。',{inertia:true}),
  choice('i-a-1','advanced','connection','Inertiaページへ渡すデータで優先すべき設計は？',['画面に必要な値だけ渡す','全モデルの全属性を常に渡す','DB接続情報も渡す','型をすべてanyにする'],0,'ページに不要な値や非公開情報を渡さないようにします。',{inertia:true}),
  choice('i-a-2','advanced','connection','フォームの検証エラーを画面に示すとき重要なのは？',['各入力と対応するエラーを表示する','すべて成功扱いにする','エラーをログだけに残す','フォームを消す'],0,'ユーザーが修正箇所を分かるよう、入力ごとにエラーを伝えます。',{inertia:true}),

  choice('api-b-1','beginner','connection','フロントとLaravelをAPIでつなぐとき、一般的な応答形式は？',['JSON','PNG','CSS','TSX'],0,'JSONはフロントとサーバのデータ交換で広く使われます。',{inertia:false}),
  choice('api-b-2','beginner','connection','一覧データを取得するHTTPメソッドは通常どれ？',['GET','POST','PATCH','DELETE'],0,'取得には通常GETを使います。',{inertia:false}),
  choice('api-i-1','intermediate','connection','fetchでJSON応答を読む処理は？',['response.json()','response.css()','response.tsx()','response.migrate()'],0,'fetchのResponseからJSON本文を読むにはjson()を呼びます。',{inertia:false}),
  choice('api-i-2','intermediate','connection','API通信中に画面で管理したい状態は？',['読み込み中と失敗','文字色だけ','端末の時刻だけ','コンポーネント名だけ'],0,'通信には待機と失敗があるため、画面でも状態を分けます。',{inertia:false}),
  choice('api-a-1','advanced','connection','APIが401を返した。まず確認すべき意味は？',['認証が必要、または認証できない','必ずサーバが落ちた','CSSに構文エラー','JSON配列が空'],0,'401は認証に関するHTTPステータスです。',{inertia:false}),
  choice('api-a-2','advanced','connection','APIへの書き込みでフロント側だけの検証では足りない理由は？',['サーバへ直接リクエストできるから','TypeScriptが無効になるから','画面が必ず白くなるから','GETしか使えないから'],0,'クライアント側を迂回できるため、サーバ側でも検証します。',{inertia:false}),
  ...beginnerQuestions,
  ...chapterTwoQuestions,
  ...resourceQuestions,
  ...moreQuestions,
  ...fillQuestions,
  ...battleQuestionsBeginnerBasics,
  ...battleQuestionsFill,
  ...battleQuestionsMoreAdvanced,
  ...battleQuestionsCore,
  ...battleQuestionsMoreIntermediate,
  ...battleQuestionsMoreBeginner,
  ...rangerBattleQuestions,
  ...hedoroBattleQuestions,
  ...clownBattleQuestions,
  ...samuraiBattleQuestions,
];
export const questions: Question[] = rawQuestions.map(withPack);

export const difficultyLabel: Record<Difficulty, string> = { beginner: '初級', intermediate: '中級', advanced: '上級' };
export const areaLabel: Record<Area, string> = { crudCreate:'創生の工房', crudRead:'読解の書庫', crudUpdate:'改変の回廊', crudDelete:'忘却の墓所', town: '黎明の町', village:'石灯の村', undersea:'海底の古道', royalGate:'王都の関所街', field: '風渡りの平原', dungeon: '忘却の遺跡', home:'旅人の家', elderHouse:'村長の家', scholarHouse:'西棟 1階・JavaScript', librarySecondFloor:'西棟 2階・TypeScript', libraryThirdFloor:'西棟 3階・React', libraryFourthFloor:'西棟 4階・Vue', backendLibrary:'東棟 1階・PHP', backendSecondFloor:'東棟 2階・Laravel', childHouse:'町の子の家', guestHouse:'旅籠', weaponShop:'武器屋', armorShop:'防具屋', itemShop:'道具屋' };

export type Point = { x: number; y: number };
export type Npc = { id: string; name: string; x: number; y: number; face: string; lines: string[]; alternateLines?: string[][] };
export type Enemy = { id: string; name: string; attackName: string; x: number; y: number; icon: string; boss?: boolean };
export type EnemyKind = 'slime' | 'bat' | 'ghost' | 'shadow' | 'memory' | 'guardian' | 'crab' | 'wolf' | 'treant' | 'moth' | 'beetle' | 'scorpion' | 'cactus' | 'serpent' | 'golem' | 'wisp' | 'skeleton' | 'mimic' | 'imp' | 'jelly' | 'raven';
export type MapData = { tiles: string[]; npcs: Npc[]; enemies: Enemy[]; entry: Point };

export const houses: Record<HouseArea,{name:string;door:Point;outside:Point}> = {
  home:{name:'旅人の家',door:{x:4,y:6},outside:{x:4,y:7}},
  elderHouse:{name:'村長の家',door:{x:13,y:6},outside:{x:13,y:7}},
  scholarHouse:{name:'図書館 西棟・フロントエンド',door:{x:22,y:6},outside:{x:22,y:7}},
  backendLibrary:{name:'図書館 東棟・バックエンド',door:{x:27,y:6},outside:{x:27,y:7}},
  childHouse:{name:'町の子の家',door:{x:4,y:15},outside:{x:4,y:16}},
  guestHouse:{name:'旅籠',door:{x:22,y:15},outside:{x:22,y:16}},
  weaponShop:{name:'武器屋',door:{x:4,y:24},outside:{x:4,y:25}},
  armorShop:{name:'防具屋',door:{x:13,y:24},outside:{x:13,y:25}},
  itemShop:{name:'道具屋',door:{x:22,y:24},outside:{x:22,y:25}},
};
export const houseAt = (point:Point): HouseArea | undefined =>
  (Object.entries(houses) as [HouseArea,(typeof houses)[HouseArea]][]).find(([,house])=>house.door.x===point.x&&house.door.y===point.y)?.[0];

export const fieldTownGate: Point = {x:60,y:79};
export const fieldRuinsGate: Point = {x:108,y:14};

const townTiles = (() => {
  const width=32,height=32;
  const grid:string[][]=Array.from({length:height},(_,y)=>Array.from({length:width},(_,x)=>x===0||x===width-1||y===0||y===height-1?'#':'.'));
  // Three parallel streets sit in front of the housing rows. The avenue
  // runs between the central buildings and the eastern houses, never through them.
  for(let y=7;y<=29;y++) for(let x=16;x<=18;x++) grid[y][x]='g';
  for(const top of [9,18,27]) for(let y=top;y<=top+1;y++)
    for(let x=3;x<=28;x++) grid[y][x]='g';
  for(const house of Object.values(houses)) {
    const street=house.outside.y+2;
    for(let y=house.outside.y;y<=street;y++) grid[y][house.outside.x]='g';
  }
  for(let y=16;y<=18;y++) grid[y][13]='g'; // Church porch.
  for(let x=14;x<=17;x++) grid[29][x]='g';
  grid[30][14]='g';
  grid[31][14]='g';
  for(const house of Object.values(houses)) {
    const left=house.door.x-2,top=house.door.y-3;
    for(let y=0;y<4;y++) for(let x=0;x<5;x++) grid[top+y][left+x]=y<2?(x===0?'A':x===4?'Z':'R'):y===3&&x===2?'D':y===2&&(x===1||x===3)?'w':'W';
  }
  for(let y=0;y<4;y++) for(let x=0;x<5;x++) grid[12+y][11+x]=y<2?'U':y===3&&x===2?'f':'V';
  return grid.map(row=>row.join(''));
})();

const interiorTiles = (furniture:'b'|'s'|'c') => [
  '###########',
  '#...s.....#',
  '#.........#',
  `#..${furniture}......#`,
  '#......c..#',
  '#.........#',
  '#.........#',
  '#....g....#',
  '#####e#####',
];

const libraryTiles = (ground?:'west'|'east',upper=false) => [
  '###########','#.........#','#.s..s..s.#','#.........#',
  ground==='west'?'#..........':ground==='east'?'..........#':'#.........#',
  '#.........#','#.........#','#.........#',ground&&!upper?'#####e#####':'###########',
];

const fieldTiles = (() => {
  const width=120,height=80;
  const grid:string[][]=Array.from({length:height},()=>Array(width).fill('.'));
  const ellipse=(x:number,y:number,cx:number,cy:number,rx:number,ry:number)=>((x-cx)/rx)**2+((y-cy)/ry)**2;
  const noise=(x:number,y:number)=>((x*73+y*151+x*y*19+43)%101)/101;
  for(let y=0;y<height;y++) for(let x=0;x<width;x++) {
    const coast=10+Math.sin(y/7)*3;
    const northCoast=8+Math.sin(x/5)*2;
    const sea=x<coast || (x<51 && y<northCoast);
    const lake=ellipse(x,y,39,25,13,8)<1 || ellipse(x,y,27,17,5,4)<1;
    const river=y>=28&&y<=72&&Math.abs(x-(43+Math.round(Math.sin(y/5)*3)))<=1;
    const oasis=ellipse(x,y,99,62,6,4)<1;
    const mountains=ellipse(x,y,94,25,26,16)<1 && noise(x,y)>.19 || ellipse(x,y,112,9,10,12)<1;
    const desert=x>70+Math.sin(y/5)*5&&y>41+Math.sin(x/8)*4;
    const forest=ellipse(x,y,26,52,19,23)<1 || ellipse(x,y,55,17,13,14)<1 || ellipse(x,y,68,55,10,12)<1;
    if(x===0||x===width-1||y===0||y===height-1) grid[y][x]='#';
    else if(sea||lake||river||oasis) grid[y][x]='r';
    else if(mountains) grid[y][x]='m';
    else if(desert) grid[y][x]=noise(x,y)>.94?'k':'s';
    else if(x<coast+3||ellipse(x,y,39,25,15,10)<1.15) grid[y][x]='s';
    else if(forest&&noise(x,y)>.31) grid[y][x]='t';
    else if(noise(x,y)>.82) grid[y][x]='v';
  }
  // A continuous old road leads from town through the woods and mountain pass.
  const road:Point[]=[{x:60,y:79},{x:60,y:70},{x:52,y:62},{x:48,y:54},{x:47,y:45},{x:56,y:37},{x:69,y:36},{x:80,y:31},{x:90,y:30},{x:108,y:30},fieldRuinsGate];
  const carve=(from:Point,to:Point,radius=0)=>{
    const pave=(cx:number,cy:number)=>{
      for(let y=cy-radius;y<=cy+radius;y++) for(let x=cx-radius;x<=cx+radius;x++)
        if(x>0&&x<width-1&&y>0&&y<height-1) grid[y][x]='g';
    };
    let {x,y}=from;
    while(x!==to.x||y!==to.y){
      pave(x,y);
      if(Math.abs(to.x-x)>Math.abs(to.y-y)) x+=Math.sign(to.x-x);
      else y+=Math.sign(to.y-y);
    }
    pave(x,y);
  };
  for(let i=1;i<road.length;i++) carve(road[i-1],road[i],i>=7?2:1);
  // Smaller trails make the coast and oasis reachable without blocking the main quest.
  const branches:Point[][]=[
    [{x:48,y:54},{x:32,y:55},{x:20,y:47},{x:16,y:36}],
    [{x:60,y:70},{x:77,y:65},{x:93,y:63},{x:100,y:66}],
    [{x:56,y:37},{x:49,y:29},{x:49,y:20}],
  ];
  for(const branch of branches) for(let i=1;i<branch.length;i++) carve(branch[i-1],branch[i]);
  // The village is a destination on a side road, not a gate on the cave route.
  carve({x:100,y:30},mountainVillageReturn,1);
  carve(mountainVillageReturn,mountainVillageGate,1);
  grid[fieldTownGate.y][fieldTownGate.x]='g';
  grid[fieldRuinsGate.y][fieldRuinsGate.x]='d';
  return grid.map(row=>row.join(''));
})();

export const fieldRegion = (point:Point):string => {
  const tile=fieldTiles[point.y]?.[point.x];
  if(Math.abs(point.x-mountainVillageGate.x)+Math.abs(point.y-mountainVillageGate.y)<=4) return '石灯の村への道';
  if(point.y>68&&point.x>45&&point.x<72) return '黎明の町への道';
  if(point.x>75&&point.y>42) return '陽炎の砂漠';
  if(point.x>76&&point.y<39) return '石鳴り山脈';
  if(point.x<18) return '西の海岸';
  if(point.x<51&&point.y<34) return '鏡の湖';
  if(tile==='t'||point.x<44&&point.y>32) return '深緑の森';
  return '風渡りの平原';
};

// Legacy letter maps are adapted in world/maps.ts. New maps can be authored
// directly in world/nativeMaps.ts without adding a legacy entry here.
export const maps: Partial<Record<Area, MapData>> = {
  town: {
    tiles: townTiles,
    entry: {x:14,y:30},
    npcs: [

      {id:'scholar',name:'学者ミラ',x:19,y:8,face:'👩🏻‍🎓',lines:['型とは、値がどんな姿をしているかを示す約束よ。','ReactもVueも、小さな部品を組み合わせて画面を作る。Laravelはその背後で道を示すの。','学ぶ道を変えたくなったら、右上の「学習設定」を開いてね。'],alternateLines:[['画面を作るときは、まず何を表示したいか決めるの。','小さな部品に分ければ、複雑な画面も読みやすくなるわ。'],['間違えた問題こそ宝物よ。答えを見た後に、自分の言葉で説明してみて。','教会で復習すれば、その知識が次の戦いで力になるはず。']]},
      {id:'child',name:'町の子ども',x:5,y:7,face:'🧒',lines:['ねえ、世界を消すって、どういうこと？','みんなが教えてくれた言葉までなくなるのは、いやだよ。','だから、僕も一つずつ覚える。あなたも無事に帰ってきてね。'],alternateLines:[['今日は「変数」って言葉を覚えたよ。大事なものをしまう箱なんだって！','僕の箱には、町のみんなとの約束を入れておくんだ。'],['旅の話を聞かせてよ。平原にはどんな敵がいるの？','強い相手でも、問いを一つずつ解けば勝てるんだね。']]},
      {id:'priest',name:'司祭セラ',x:8,y:8,face:'👩🏼',lines:['教会では傷を癒し、思い出せなかった問いを振り返れます。','間違いは、知識の扉を開くための足跡。何度でもお越しください。'],alternateLines:[['疲れた顔をしていますね。教会でHPとMPを回復していきませんか。','休むことも、次の問いへ向かうための大切な準備です。'],['同じ問いをもう一度解くと、前は見えなかった道が見つかることがあります。','復習する問題を、教会の記録から選んでくださいね。']]},
    ],
    enemies: [],
  },
  home: {
    tiles: interiorTiles('b').map((row,y)=>y===5?'#..T......#':row),entry:{x:5,y:7},
    npcs:[],
    enemies:[],
  },
  elderHouse: {
    tiles: interiorTiles('s'),entry:{x:5,y:7},
    npcs:[{id:'elder',name:'村長エルド',x:7,y:5,face:'👴',lines:['よく戻ったな、{name}。あの日から十年……世界の傷はいまだ癒えぬ。','魔王が奪ったのは言葉だけではない。考え、組み立てる力そのものだ。','平原を越え、忘却の遺跡へ向かうのだ。まず経験を積み、第二の階へ至れ。知識の扉が、お前を待っている。'],alternateLines:[['平原の風が変わった。忘却の遺跡の門が、お前を呼んでいるようだ。','敵に勝てば経験が身につく。焦らず一歩ずつ進むのだ。'],['{name}、知識は一人で抱えるものではない。町の者にも話を聞いてみなさい。','学者ミラは新しい術を、司祭セラは立ち直り方を教えてくれる。']]},
      {id:'elderKin',name:'村長の孫 リン',x:3,y:5,face:'🧒',lines:['村長は奥にいるよ。困ったときには、きっと力になってくれる。','遺跡へ行くなら、平原の東の門を探してね。'],alternateLines:[['本棚には忘れられた言葉の記録があるよ。','少しずつ読めるようになるのが楽しいんだ。']]}],enemies:[],
  },
  scholarHouse: {
    tiles: libraryTiles('west'),entry:{x:5,y:7},
    npcs:[{id:'assistant',name:'司書見習い ノア',x:7,y:5,face:'👩🏻‍🎓',lines:['ここは図書館の西棟、フロントエンド棟です。画面を作る言葉を、小さな本に分けて集めています。','1階はJavaScript、2階はTypeScript、3階はReact、4階はVue。右奥の階段から上がれます。','一冊で学ぶのは小さなこと一つ。1階と2階の東側の渡り廊下はバックエンド棟へ続きます。PHPとLaravelの本はそちらへどうぞ。']}],enemies:[],
  },
  librarySecondFloor: {
    tiles: libraryTiles('west',true),
    entry:{x:1,y:5},npcs:[],enemies:[],
  },
  libraryThirdFloor: {
    tiles: libraryTiles(),
    entry:{x:1,y:5},npcs:[],enemies:[],
  },
  libraryFourthFloor: {
    tiles:libraryTiles(),entry:{x:1,y:5},npcs:[],enemies:[],
  },
  backendLibrary: {
    tiles:libraryTiles('east'),entry:{x:5,y:7},
    npcs:[{id:'backendLibrarian',name:'司書 イオ',x:7,y:5,face:'👩🏻‍🎓',lines:[
      'ここは図書館の東棟、バックエンド棟です。1階はPHP、2階はLaravelの入門書を置いています。',
      'Laravelの本は、ルート・コントローラ・バリデーションに分けました。一冊ずつ、担当する役割を覚えていこう。',
      '1階と2階の西側の渡り廊下から、フロントエンド棟へ戻れます。'
    ]}],enemies:[],
  },
  backendSecondFloor: {
    tiles:libraryTiles('east',true),entry:{x:1,y:5},npcs:[],enemies:[],
  },
  childHouse: {
    tiles: interiorTiles('b'),entry:{x:5,y:7},
    npcs:[{id:'childMother',name:'町の子の母',x:7,y:5,face:'👩',lines:['あの子はあなたの冒険の話が大好きなの。','危ない旅でしょうけれど、町に帰ったらまた声をかけてあげて。'],alternateLines:[['今朝も新しい言葉を覚えたと、嬉しそうに話していたわ。','学ぶ楽しさは、きっと世界を明るくするわね。']]}],enemies:[],
  },
  guestHouse: {
    tiles: interiorTiles('b'),entry:{x:5,y:7},
    npcs:[{id:'innkeeper',name:'女将ハンナ',x:7,y:5,face:'👩',lines:['いらっしゃい。旅の支度は整っているかい？','教会で傷を癒してから出発するといいよ。'],alternateLines:[['平原から来た旅人が、東の遺跡で光を見たって言っていたよ。','無理は禁物。帰る道も忘れずにね。']]}],enemies:[],
  },
  weaponShop: {
    tiles: interiorTiles('s'),entry:{x:5,y:7},
    npcs:[{id:'weaponMerchant',name:'武器屋のガラン',x:7,y:5,face:'🧔',lines:['剣は手入れしてこそ力を発揮する。','鉄の剣と銀の剣を見ていくかい？']}],enemies:[],
  },
  armorShop: {
    tiles: interiorTiles('c'),entry:{x:5,y:7},
    npcs:[{id:'armorMerchant',name:'防具屋のネラ',x:7,y:5,face:'👩',lines:['遠い道を行くなら、身を守る装備も忘れずに。','革の鎧と鎖かたびらを揃えているよ。']}],enemies:[],
  },
  itemShop: {
    tiles: interiorTiles('b'),entry:{x:5,y:7},
    npcs:[{id:'itemMerchant',name:'道具屋のトビ',x:7,y:5,face:'🧑🏽',lines:['やくそう、ポーション、エーテルはいかが？','旅の前に買い足しておくと安心だよ。']}],enemies:[],
  },
  field: {
    tiles: fieldTiles,
    entry: {x:60,y:78},
    npcs: [{id:'mimic-book',name:'？？？の本',x:66,y:69,face:'📕',lines:['禍々しい気配を放つ本が、草の上に落ちている……']},{id:'wanderer',name:'旅人ロイ',x:61,y:72,face:'🧑🏽',lines:['遺跡の守護者は、忘れられた知識を試すそうだ。','答えを急ぐな。問いを読み、選択肢を比べるんだ。','北東の山脈の門が、忘却の遺跡への入口だ。'],alternateLines:[['森の川に古い橋がある。道を見失ったら、石畳をたどるといい。','敵は動き回る。近づく前にHPを確かめておけよ。'],['俺も昔は答えを覚えるだけで精一杯だった。','なぜその答えになるのか考えるようになって、ようやく先へ進めたんだ。']]}],
    enemies: [
      {id:'f1',name:'バグスライム',attackName:'バグスプラッシュ',x:57,y:73,icon:'◕'},
      {id:'f2',name:'イベントコウモリ',attackName:'ノイズウェーブ',x:53,y:64,icon:'✦'},
      {id:'f3',name:'コマンドゴースト',attackName:'コマンドの呪縛',x:47,y:51,icon:'♟'},
      {id:'f4',name:'苔むすツリートレント',attackName:'深緑の呪い',x:30,y:55,icon:'♢'},
      {id:'f5',name:'湖畔のバグスライム',attackName:'水しぶき',x:49,y:28,icon:'◕'},
      {id:'f6',name:'砂塵のエラーサソリ',attackName:'砂塵の呪い',x:81,y:64,icon:'♢'},
      {id:'f7',name:'砂漠のループヘビ',attackName:'コマンドの呪縛',x:95,y:68,icon:'♟'},
      {id:'f8',name:'山影のイベントコウモリ',attackName:'ノイズウェーブ',x:83,y:34,icon:'✦'},
      {id:'f9',name:'峠のビルドゴーレム',attackName:'岩砕き',x:101,y:21,icon:'◆'},
      {id:'f10',name:'潮だまりのタイプガニ',attackName:'泡のはさみ',x:18,y:69,icon:'♧'},
      {id:'f11',name:'潮鳴りのイベントコウモリ',attackName:'潮騒の羽音',x:18,y:36,icon:'✦'},
      {id:'f12',name:'湖光の非同期ウィスプ',attackName:'水鏡の閃光',x:52,y:25,icon:'✧'},
      {id:'f13',name:'鏡湖のタイプガニ',attackName:'水泡のはさみ',x:34,y:33,icon:'♧'},
      {id:'f14',name:'木陰のサーチウルフ',attackName:'疾風の牙',x:25,y:43,icon:'♞'},
      {id:'f15',name:'古根のツリートレント',attackName:'絡む根',x:24,y:54,icon:'♣'},
      {id:'f16',name:'木漏れ日のレンダーモス',attackName:'眠りの鱗粉',x:35,y:67,icon:'✤'},
      {id:'f17',name:'苔のバリデートビートル',attackName:'硬い角',x:54,y:42,icon:'⬢'},
      {id:'f18',name:'草原のサーチウルフ',attackName:'跳躍の牙',x:65,y:71,icon:'♞'},
      {id:'f19',name:'風切りのレンダーモス',attackName:'風の鱗粉',x:69,y:42,icon:'✤'},
      {id:'f20',name:'砂針のエラーサソリ',attackName:'砂針',x:88,y:53,icon:'♜'},
      {id:'f21',name:'ブレークサボテン',attackName:'千本針',x:107,y:57,icon:'♣'},
      {id:'f22',name:'砂潜りのループヘビ',attackName:'流砂の牙',x:111,y:71,icon:'〰'},
      {id:'f23',name:'オアシスの非同期ウィスプ',attackName:'陽炎の閃光',x:100,y:58,icon:'✧'},
      {id:'f24',name:'山麓のビルドゴーレム',attackName:'落石拳',x:78,y:31,icon:'◆'},
      {id:'f25',name:'霧峰のコマンドゴースト',attackName:'霧の呪縛',x:92,y:40,icon:'♟'},
      {id:'f26',name:'鉄殻のバリデートビートル',attackName:'鉄殻突進',x:117,y:32,icon:'⬢'},
      {id:'f27',name:'門前のビルドゴーレム',attackName:'石門の拳',x:107,y:14,icon:'◆'},
      {id:'f28',name:'デッドロックインプ',attackName:'がんじがらめロック',x:104,y:18,icon:'♠'},
      {id:'f29',name:'メモリリーククラゲ',attackName:'じわじわリーク',x:30,y:24,icon:'◎'},
      {id:'f30',name:'キャッシュガラス',attackName:'古い値のついばみ',x:70,y:40,icon:'▼'},
    ],
  },
  dungeon: {
    tiles:dungeonTiles,entry:dungeonEntry,npcs:[],enemies:dungeonEnemies,
  },
};

// Encounter identity is shared by map sprites, battle animation and dialogue.
const canonicalEnemyKinds: Record<string, EnemyKind> = {
  'memory-c-enemy-0':'mimic','memory-c-enemy-1':'shadow','memory-c-enemy-2':'slime',
  'memory-r-enemy-0':'ghost','memory-r-enemy-1':'wisp','memory-r-enemy-2':'bat',
  'memory-u-enemy-0':'golem','memory-u-enemy-1':'shadow','memory-u-enemy-2':'mimic',
  'memory-d-enemy-0':'skeleton','memory-d-enemy-1':'ghost','memory-d-enemy-2':'golem',
  f1:'slime',f2:'bat',f3:'ghost',f4:'treant',f5:'slime',f6:'scorpion',f7:'serpent',f8:'bat',f9:'golem',
  f10:'crab',f11:'bat',f12:'wisp',f13:'crab',f14:'wolf',f15:'treant',f16:'moth',f17:'beetle',f18:'wolf',
  f19:'moth',f20:'scorpion',f21:'cactus',f22:'serpent',f23:'wisp',f24:'golem',f25:'ghost',f26:'beetle',f27:'golem',f28:'imp',f29:'jelly',f30:'raven',
  d1:'shadow',d2:'ghost',d3:'memory',d4:'skeleton',d5:'mimic',d6:'wisp',d7:'skeleton',
  boss:'guardian',review:'shadow','after-gate':'memory','mimic-book':'mimic',
  ...Object.fromEntries(underseaEnemies.map(enemy=>[enemy.id,enemy.chip as EnemyKind])),
  // Weary townsfolk use townsfolk art (a person sprite name, not a monster kind).
  ...Object.fromEntries(royalGateFolk.map(enemy=>[enemy.id,enemy.chip as EnemyKind])),
};

export const enemyKinds:Record<string,EnemyKind>=Object.fromEntries(Object.entries(canonicalEnemyKinds).flatMap(([id,kind])=>
  id.startsWith('memory-')?Array.from({length:memoryEnemyCopies},(_,copy)=>[memoryEnemyInstanceId(id,copy),kind]):[[id,kind]]));
