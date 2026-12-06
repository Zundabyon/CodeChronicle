import type { Question } from '../../content';

// 序幕「海底の古道」ボス、ヘドロの主・スパゲッティ戦（Rails 版）。汚いコードを読み解く第一章・第二章の総復習。
// 手本は ../laravel/hedoroBattleQuestions.ts。Rails 7.1 以降。Snippets are not executed.
type Wrong = [option: string, reason: string];
let ordinal = 0;
const reasons: Record<string, Record<string, string>> = {};
const battle = (
  id: string, prompt: string, correct: string, wrongs: [Wrong, Wrong, Wrong], explanation: string, code: string,
): Question => {
  const options = [correct, ...wrongs.map(([option]) => option)];
  const answer = ordinal++ % 4;
  options.splice(answer, 0, options.shift()!);
  reasons[id] = Object.fromEntries(wrongs);
  return {
    id, difficulty: 'intermediate', topic: 'rails', kind: 'choice', prompt,
    options: options as [string, string, string, string], answer, reveal: correct, explanation,
    code, filename: 'ヘドロの主戦 / Rails',
  };
};

export const hedoroBattleQuestions: Question[] = [
  // 役割を見抜く
  battle('rails-hedoro-1',
    'ヘドロに埋もれたアクション。名前が消えている。この処理は resources の7つの役割のどれ？',
    'create（送られた入力で新しい行を保存する）',
    [
      ['new（登録フォームを表示する）', 'new は空のフォームを表示するだけで保存しません。ここでは save で保存しています。'],
      ['update（既存の行を書き換える）', 'update なら既存の行を番号で取り出して書き換えます。ここでは Lamp.new で新しい行を作っています。'],
      ['index（一覧を表示する）', 'index は全件を取り出して表示します。この処理は1件を作って保存しています。'],
    ],
    'Lamp.new で新しいモデルを作り、送られた値を入れて save し、一覧へリダイレクトしている。新しい行を保存するのは create。フォームを出すだけの new と名前が似ているので、中身（save の有無）で見分ける。',
    'def zzz;x=Lamp.new(params.require(:lamp).permit(:night,:keeper))\n  x.save;redirect_to lamps_path;end'),
  battle('rails-hedoro-2',
    'ぐちゃぐちゃな名前のアクション。中身から見て、7つの役割のどれ？',
    'edit（修正用のフォームを表示する）',
    [
      ['show（1件の詳細を表示する）', 'show も1件を取り出しますが、表示するのは詳細画面です。ここでは edit のフォーム画面を表示しています。'],
      ['update（既存の行を書き換える）', 'update なら送られた値で書き換えて保存します。ここには update も save もありません。'],
      ['new（新規の登録フォームを表示する）', 'new は新しい行用の空のフォームで、既存の行を取り出しません。ここでは params[:id] の行を取り出しています。'],
    ],
    '既存の1件を find で取り出し、修正フォーム edit を表示しているだけ。保存はしないので edit。',
    'def doStuff2; @l = Lamp.find(params[:id])   # TODO??\n  render :edit; end'),
  battle('rails-hedoro-3',
    'このアクションは何をしている？',
    'index（全件の一覧を表示する）',
    [
      ['show（1件の詳細を表示する）', 'show は番号で1件を取り出します。Lamp.all は全件です。'],
      ['destroy（行を削除する）', '変数名が @trash でも、destroy は呼んでいません。全件を取り出して表示しているだけです。'],
      ['create（新しい行を保存する）', 'create は新しい行を作って保存します。ここには new も save もありません。'],
    ],
    '変数名が @trash でも、Lamp.all で全件を取り出して一覧画面 index を表示しているので index。名前ではなく中身で判断する。',
    'def x; @trash = Lamp.all # ゴミ\n render :index end'),
  // バグを見抜く
  battle('rails-hedoro-4',
    'PATCH /lamps/12 で12番の当番だけを「ミナ」に直したかった。このコードを実行すると表はどうなる？',
    'すべての行の keeper が「ミナ」になる',
    [
      ['12番の行だけが「ミナ」になる', 'find や where で12番に絞っていないので、update_all は表の全行に効きます。'],
      ['何も変わらない', 'Lamp.update_all は save を呼ばなくても、その場でデータベースの全行を書き換えます。'],
      ['12番の行が削除される', '削除の destroy は呼んでいません。書き換えが全行に及ぶのが問題です。'],
    ],
    'params[:id] が届いているのに使っていない。条件なしの一括更新になり、全行の keeper が書き換わる（update_all は検証も飛ばす）。Lamp.find(params[:id]).update(keeper: ...) のように対象を絞る。',
    'def update # params[:id] つかってない…\n  Lamp.update_all(keeper: params[:lamp][:keeper]); redirect_back fallback_location: lamps_path end'),
  battle('rails-hedoro-5',
    '「13番の詳細を見せて」と GET /lamps/13 を開いたのに、いつも違う当番が出る。原因は？',
    'Lamp.find(1) と、URL の番号ではなく1番を取り出している',
    [
      ['render :show で詳細画面を表示している', '詳細画面の show を表示するのは show として正しい動作です。'],
      ['@lamp とインスタンス変数（@ 付き）に入れている', '@ 付きの変数に入れるのは、ビューへ渡すための正しい書き方です。問題は入れている中身が1番の行であることです。'],
      ['save を呼んでいない', 'show は表示だけなので保存は不要です。保存忘れはこのバグの原因ではありません。'],
    ],
    'URL の13は params[:id] に届いているのに、find(1) と固定の番号で取り出している。いつも1番の show になる。Lamp.find(params[:id]) にする。',
    'def show; @lamp=Lamp.find(1)#@lamp=Lamp.find(params[:id])\n  render :show; end'),
  battle('rails-hedoro-6',
    '32番の重複行だけを消したかった。このコードを実行するとどうなる？',
    'loans の行がすべて消える',
    [
      ['32番だけが消える', 'find で32番に絞っていないので、destroy_all は表の全行に効きます。'],
      ['32番がゴミ箱に移り、あとで戻せる', 'この表には消した行を残しておく仕組みがないので、消した行は戻りません。そもそも全行が対象です。'],
      ['何も消えない', 'Loan.destroy_all は実際に全行を1件ずつ削除します。'],
    ],
    'params[:id] を使わず、対象を絞らない削除になっている。消したものは戻らない。Loan.find(params[:id]).destroy にする。',
    '# loans（消した行を残しておく仕組みなし）\ndef destroy; Loan.destroy_all # 32だけ…のはず\n  redirect_to loans_path, status: :see_other end'),
  battle('rails-hedoro-7',
    '新しい在庫を登録したのに、一覧に増えていない。原因は？',
    'save を呼んでいないので、データベースに保存されていない',
    [
      ['Item.new で作る書き方が間違っている', 'Item.new でモデルを作り、値を入れるところまでは正しい書き方です。最後の保存が抜けています。'],
      ['redirect_to で一覧に戻っているから', '保存後に一覧へ戻るのは create の普通の流れです。戻る前に保存していないのが問題です。'],
      ['permit で項目を許可しているから', 'permit は受け取ってよい項目を残すだけで、保存を邪魔しません。値は入っています。'],
    ],
    'Item.new で値を入れただけでは保存されない。i.save を呼んで初めて行が増える（Item.create(...) なら作成と保存を一度にする）。保存忘れ。',
    'def create; i=Item.new(params.require(:item).permit(:name,:stock))\n  # i.save\n  redirect_to items_path end'),
  battle('rails-hedoro-8',
    'このコードで、名前が空の在庫が登録されてしまう。どこが抜けている？',
    'Item モデルに validates :name, presence: true のような検証がない',
    [
      ['save を呼んでいない', 'save は呼ばれているので行は保存されます。保存はされるのに、空でも通ってしまうのが問題です。'],
      ['permit に :name を入れていない', ':name は permit に入っています。permit は項目を許可するだけで、中身が空かどうかは確かめません。'],
      ['対象を番号で絞っていない', 'create は新しい行を作るので番号で絞りません。必要なのは入力の検証です。'],
    ],
    'Rails の検証はモデルに書く。検証がないので空の name でもそのまま保存される。validates :name, presence: true を書けば、save が false を返して保存を止める。',
    '# app/models/item.rb\nclass Item < ApplicationRecord # チェック？あとで\nend\n\n# app/controllers/items_controller.rb\ndef create; i=Item.new(params.require(:item).permit(:name,:stock)); i.save\n  redirect_to items_path end'),
  // ルート
  battle('rails-hedoro-9',
    'ヘドロまみれのルート定義。resources :lamps と同じ動きにするには、PUT /lamps/:id が呼ぶべきアクションはどれ？',
    'update',
    [
      ['create', 'create は番号なしの POST /lamps です。番号付きの PUT は既存の行の書き換えです。'],
      ['edit', 'edit は GET /lamps/:id/edit でフォームを開くだけです。PUT で書き換えるのは update です。'],
      ['show', 'show は GET /lamps/:id で詳細を表示します。PUT は書き換えの update です。'],
    ],
    'resources では PUT/PATCH /lamps/:id が update。このルート定義は destroy を割り当てていて、更新のつもりが削除になる。',
    '# config/routes.rb\nget "/lamps", to: "lamps#index";post "/lamps",to:"lamps#create"\nput "/lamps/:id", to: "lamps#destroy" # ←ここ'),
  // 混合：一見 update に見えて実は別の番号
  battle('rails-hedoro-10',
    'PATCH /items/22 で灯油の在庫を直したのに、薪の行が書き換わった。原因は？',
    'params[:id] ではなく params[:item][:id]（フォームの隠し値）で行を取り出している',
    [
      ['update ではなく create を使っている', 'アクションは既存の行を取り出して書き換えているので update の処理です。取り出す番号が違うのが問題です。'],
      ['save を呼んでいない', 'save は呼ばれているので書き換えは保存されています。保存された行が違うのが問題です。'],
      ['対象を絞らず全行を書き換えている', 'find で1件に絞っています。ただし URL の22ではなくフォームの値の行です。'],
    ],
    'URL の :id（22）は params[:id] に届いているのに、フォームから来た params[:item][:id] で取り出したため別の行を書き換えた。Item.find(params[:id]) で URL の番号を使う。',
    '# items: 22 灯油 / 23 薪。フォームの隠し値 id には 23 が残っていた\ndef update; i=Item.find(params[:item][:id])\n  i.stock=params[:item][:stock]; i.save; redirect_to i end'),
];

export const hedoroBattleReasons: Record<string, Record<string, string>> = reasons;
export const hedoroBattleGenres: Record<string, string> = {
  'rails-hedoro-1': 'resource-actions', 'rails-hedoro-2': 'resource-actions', 'rails-hedoro-3': 'resource-actions',
  'rails-hedoro-4': 'data-update', 'rails-hedoro-5': 'data-read', 'rails-hedoro-6': 'data-delete',
  'rails-hedoro-7': 'data-create', 'rails-hedoro-8': 'validation', 'rails-hedoro-9': 'routing', 'rails-hedoro-10': 'data-update',
};
