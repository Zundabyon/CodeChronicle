import type { Question } from '../../content';
import type { QuestStep } from '../../quests/types';
import type { QuestStudy, TableSnapshot } from '../../quests/studyTypes';
import { chapterTwoLessons as laravelLessons } from '../laravel/chapterTwoLessons';

// Ruby on Rails パック：第二章の封印で出る実習問題（Rails 7.1 以降の書き方）。手本は ../laravel/chapterTwoLessons.ts。
// 段階ID（step.id）はセーブに残るので変えない。差し替えるのは questionIntro・study・trigger.questionId だけ。
// 石板とは独立に、問題文とコードだけで解けるようにする。Snippets are not executed.
// Rails の new（フォーム表示）と create（保存）に当たる ResourceAction がないため、Create の段階は action を付けない。
type Wrong = [option: string, reason: string];
type Lesson = { intro: string; question: Question; study: QuestStudy };

const table = (columns: string[], rows: string[][]): TableSnapshot => ({ columns, rows });
const villagers = table(['id', 'name', 'address'], [['1', 'ユナ', '東通り'], ['2', 'オル', '西通り'], ['3', 'ミナ', '東通り']]);
const corrected = table(villagers.columns, [['1', 'ユナ', '東通り'], ['2', 'オル', '北通り'], ['3', 'ミナ', '東通り']]);
const added = table(villagers.columns, [...villagers.rows, ['4', 'ソラ', '南通り']]);
const duplicate = table(villagers.columns, [['7', 'ソラ', '南通り'], ['8', 'ソラ', '南通り'], ['9', 'ミナ', '東通り']]);
const deduplicated = table(villagers.columns, [['7', 'ソラ', '南通り'], ['9', 'ミナ', '東通り']]);
const material = table(['id', 'name', 'stock'], [['41', '青い鉱石', '6'], ['42', '赤い鉱石', '3']]);

const ledgerCode = '# villagers テーブル（id は主キー）\n# id | name | address\n# 1  | ユナ | 東通り\n# 2  | オル | 西通り\n# 3  | ミナ | 東通り\n';
const duplicateCode = '# villagers テーブル（id は主キー）\n# id | name | address\n# 7  | ソラ | 南通り\n# 8  | ソラ | 南通り\n# 9  | ミナ | 東通り\n# 控えと照合済み。id=8 だけが誤登録。\n';
const routesCode = 'Rails.application.routes.draw do\n  resources :villagers\nend';
const controller = 'app/controllers/villagers_controller.rb';
const snippet = 'Rails / 名簿の実習';
const checkpointIntro = '新しい依頼じゃ。表とコードを自分で照合し、目的に合う結果を判断しよう。';

const lessons: Record<string, Lesson> = {};
export const chapterTwoReasons: Record<string, Record<string, string>> = {};
export const chapterTwoGenres: Record<string, string> = {};
let ordinal = 0;

function lesson(stepId: string, difficulty: Question['difficulty'], genre: string, intro: string, study: QuestStudy,
  prompt: string, correct: string, wrongs: [Wrong, Wrong, Wrong], explanation: string, code?: string, filename = snippet) {
  const id = `rails-ledger-${stepId}`;
  const options = [correct, ...wrongs.map(([option]) => option)];
  const answer = ordinal++ % 4;
  options.splice(answer, 0, options.shift()!);
  chapterTwoReasons[id] = Object.fromEntries(wrongs);
  chapterTwoGenres[id] = genre;
  lessons[stepId] = {
    intro, study,
    question: {
      id, difficulty, topic: 'rails', kind: 'choice', prompt, options: options as [string, string, string, string], answer,
      reveal: correct, explanation, ...(code ? { code, filename } : {}),
    },
  };
}
const study = (objective: string, action: QuestStudy['action'], result: string, before = villagers, after = before, request?: string): QuestStudy =>
  ({ objective, ...(action ? { action } : {}), before, after, result, ...(request ? { request } : {}) });

// ── Read：読解の書庫 ──
lesson('read-records', 'beginner', 'crud-concepts',
  'Read 1/5：まず控えを読もう。実習の Villager は villagers テーブルを扱う Active Record のモデルとする。 五つの封印を解き、奥の祭壇で欠片を手に入れよう。',
  study('CRUDの読み取りを理解する', 'index', 'Readは記録を読む操作。resources では一覧の index と詳細の show が読み取りを担当する。'),
  'Villager.all で名簿の村人を全員取り出し、画面に並べる。これは CRUD のどれ？', 'Read（読み取り）',
  [['Create（作成）', 'all は新しい村人を作りません。名簿にある行を取り出すだけです。'],
   ['Update（更新）', '取り出すだけで、村人の値を書き換える処理はありません。'],
   ['Delete（削除）', '取り出すだけで、行を消す処理はありません。読んだあとも名簿は3行のままです。']],
  'Villager.all は villagers テーブルの行を読み取る。読み取りなので、名簿の行は増えも減りも書き換わりもしない。作成・更新・削除のようにデータを変える操作と区別しよう。');
lesson('resource-read-index-role', 'beginner', 'resource-actions',
  'ここからは config/routes.rb に resources :villagers と書いた前提で学ぶ。resources は、名簿を扱う七つのアクションへの道をまとめて用意する。',
  study('一覧画面の役割を説明する', 'index', '一覧画面に3人が並ぶ。DBの3行はそのまま。'),
  'routes.rb に resources :villagers がある。村人の名簿を一覧で見たいとき、動くアクションは？', 'index',
  [['show', 'show は1人の詳細を表示するアクションです。一覧ではありません。'],
   ['new', 'new は新規登録の入力フォームを表示するアクションです。'],
   ['create', 'Rails の create は、送られた入力から新しい行を保存するアクションです。一覧の表示ではありません。']],
  'index は一覧の表示を担当する。show は1件の詳細、new は登録フォームの表示、create は新しい行の保存。画面を開くことと行を追加することを分けよう。');
lesson('resource-read-route', 'intermediate', 'resource-actions',
  'URL の番号は、どの行を扱うかを選ぶ手がかりじゃ。HTTP メソッドと合わせて読もう。',
  study('GETと対象IDを読み、一覧と詳細を区別する', 'show', 'オルの詳細が表示される。名簿は書き換わらない。', villagers, villagers, 'GET /villagers/2'),
  'resources :villagers を登録済み。GET /villagers/2 を受け取ったときの組み合わせは？', 'show：id=2 の村人の詳細を表示する',
  [['index：全員の一覧を表示する', 'index は番号の付かない GET /villagers です。'],
   ['update：id=2 の住所を保存する', 'update に届くのは PATCH（または PUT）/villagers/2 です。GET では保存しません。'],
   ['destroy：id=2 を削除する', 'destroy に届くのは DELETE /villagers/2 です。GET で開いただけでは削除しません。']],
  '番号付きの GET /villagers/:id は show。番号なしの GET は index、PATCH/PUT は update、DELETE は destroy が標準。GET で詳細を見るだけでは名簿は変わらない。',
  routesCode, 'config/routes.rb');
lesson('ledger-read-filter', 'intermediate', 'data-read',
  'Read 2/5：条件を付けて名簿を読もう。表とコードを照らしてみよう。',
  study('条件と取得結果を照合する', 'index', '取得結果は東通りのユナとミナ。DBの3行は変化しない。'),
  'この取得結果に含まれる村人は誰？', 'ユナとミナ',
  [['ユナだけ', '最初の1件だけになるのは find_by や where(...).first のときです。where は条件に合う行をすべて返します。'],
   ['オルだけ', 'オルの住所は西通りなので、東通りという条件に合いません。'],
   ['ユナ・オル・ミナ全員', '全員を取り出すのは Villager.all です。where は条件で絞り込みます。']],
  'where(address: "東通り") は住所が東通りの行をすべて集めた集まり（ActiveRecord::Relation）を返す。最初の1件だけを返すのは find_by。西通りのオルは条件の外。',
  `${ledgerCode}villagers = Villager.where(address: "東通り")`);
lesson('resource-read-index-code', 'intermediate', 'data-read',
  'アクションの中で @ を付けた変数に入れた値は、そのアクションの画面（ビュー）から読める。',
  study('取得した一覧を画面へ渡す処理を読む', 'index', '画面用の一覧はユナとミナ。DBにはオルも残る。', villagers, villagers, 'GET /villagers'),
  'GET /villagers でこの index が動いた。画面に渡るものと、DBの状態の組み合わせは？', '東通りの2人が一覧に渡り、DBの3行は変わらない',
  [['東通りの2人だけがDBに残る', 'where は読むときの条件です。行を消すには destroy などの書き込みが必要です。'],
   ['先頭のユナ1人だけが渡り、DBは変わらない', 'where は条件に合う全員を返します。1件だけになるのは find_by や first です。'],
   ['東通りの2人が新しく登録されて一覧に渡る', 'save や create がないので、新しい行は保存されません。']],
  '@villagers に入れた取得結果は index の画面で使える。where は読み取りなので、条件外のオルを含めDBの3行はそのまま残る。',
  `${ledgerCode}class VillagersController < ApplicationController
  def index
    @villagers = Villager.where(address: "東通り")
  end
end`, controller);
lesson('ledger-read-id', 'intermediate', 'data-read',
  'Read 3/5：名簿の id は各行を区別する番号じゃ。ここでは Villager の主キーを id とする。',
  study('主キーで1件を特定する', 'show', 'id=2を取得するとオル1人。countは人数、allは全員を返す。'),
  'id=2 の1人を取得するコードはどれ？', 'Villager.find(2)',
  [['Villager.count', 'count は名簿の人数（ここでは 3）を返します。村人は取り出しません。'],
   ['Villager.all', 'all は全員を取り出します。1人に絞れません。'],
   ['Villager.where(address: "東通り")', '住所が東通りのユナとミナの集まりを返します。id=2 のオルは入りません。']],
  'find は主キーで1件を探す。all は全員、where は条件に合う集まり、count は人数を返す。同じ名前や住所の人がいても、主キーなら1行に決まる。',
  ledgerCode);
lesson('resource-read-show-binding', 'intermediate', 'data-read',
  'resources の URL の :id の部分は、アクションの中で params[:id] として読める。',
  study('URLの番号と詳細画面のモデルを対応させる', 'show', '詳細画面へオル1人を渡す。行数と住所は変わらない。', villagers, villagers, 'GET /villagers/2'),
  'GET /villagers/2 でこの show が動いた。全員が登録済みで、主キーは id。画面に渡る @villager は？', 'id=2 のオル1人',
  [['id=1 のユナ1人', 'find は先頭の行を返すのではなく、params[:id]（ここでは 2）の番号で探します。'],
   ['3人全員の集まり', '全員を取り出すのは Villager.all です。find に番号を1つ渡すと1件が返ります。'],
   ['保存されていない空の村人', '空の村人を作るのは Villager.new です。find はDBにある行を探します。']],
  'URL の 2 が params[:id] に入り、Villager.find(params[:id]) で id=2 のオルが取り出される。find は探すだけで、登録も書き換えもしない。',
  `class VillagersController < ApplicationController
  def show
    @villager = Villager.find(params[:id])
  end
end`, controller);
lesson('ledger-read-missing', 'intermediate', 'data-read',
  'Read 4/5：探しても見つからないことがある。名前を読む前に、結果を確かめて分岐しよう。',
  study('存在しない検索結果を扱う', 'show', 'find_by(id: 99)はnil。分岐で「見つかりません」を返し、保存や削除は行わない。'),
  'id=99 の村人はいない。villager_name(99) が返す文字列は？', '見つかりません',
  [['ユナ', 'find_by は見つからないとき、先頭の行を返しません。nil を返します。'],
   ['99番の村人が自動で登録される', 'find_by は探すだけで、新しい行を登録しません。'],
   ['空の名前（""）', '空の村人ができるのではなく、villager が nil なので「見つかりません」の分岐に入ります。']],
  'find_by は見つからないと nil を返すため、if villager.nil? の分岐に入る。先頭の村人や空の村人を返したり、自動で登録したりはしない。中身を読む前に存在を確かめよう。',
  `${ledgerCode}def villager_name(id)
  villager = Villager.find_by(id: id)
  return "見つかりません" if villager.nil?

  villager.name
end`);
lesson('resource-read-not-found', 'intermediate', 'data-read',
  'find と find_by は、見つからないときの振る舞いが違う。ない番号を開いたらどうなるか考えよう。',
  study('findの不在時の扱いを読む', 'show', '見つからないことを404で伝える。DBには何も追加しない。', villagers, villagers, 'GET /villagers/99'),
  'GET /villagers/99 を開いた。id=99 の村人はいない。rescue_from などの独自の例外処理はなく、本番環境の標準設定とする。どうなる？', '404 Not Found になり、詳細画面は表示されない',
  [['名前が空の詳細画面が表示される', 'find は空の村人を作りません。見つからなければ例外を起こします。'],
   ['id=99 の行が自動で登録される', 'find は探すだけで、新しい行を登録しません。'],
   ['先頭の村人の詳細に置き換わる', '別の行に置き換える処理はありません。']],
  'find は見つからないと ActiveRecord::RecordNotFound を起こす。Rails は標準でこの例外を 404 Not Found として返すので、show の画面には進まない（開発環境では原因を示すエラー画面が出る）。',
  `class VillagersController < ApplicationController
  def show
    @villager = Villager.find(params[:id])
  end
end`, controller);
lesson('ledger-read-no-write', 'intermediate', 'data-read', checkpointIntro,
  study('検索結果とDB本体を区別する', 'index', '検索結果だけを絞っても、DBには3行とも残る。'),
  '読み取りだけを実行したあと、DBの名簿はどうなる？', '3行のまま、各行の内容も変わらない',
  [['東通りの2行だけが残る', '条件外の行を消すには destroy などの書き込みが必要です。where は読むだけです。'],
   ['東通りの2行が新しく追加される', 'save や create がないので、行は増えません。'],
   ['3行とも住所が東通りに変わる', 'update がないので、住所は書き換わりません。']],
  'where と to_a は読み取りの条件と取得だけを行う。行を消すには destroy、増やすには save や create、住所を変えるには update が必要。検索結果とDB本体を区別しよう。',
  `${ledgerCode}villagers = Villager.where(address: "東通り").to_a  # to_a は結果を配列にするだけ`);
lesson('resource-read-transfer', 'intermediate', 'resource-actions', checkpointIntro,
  study('新しい題材でも一覧と詳細を判断する', 'show', '赤い鉱石の在庫3が表示される。どの在庫も変わらない。', material, material),
  '倉庫アプリの routes.rb に resources :materials がある。一覧から「赤い鉱石」（id=42）の詳細を開く。標準のリクエストとアクションは？', 'GET /materials/42 → show',
  [['GET /materials → index', '番号のない GET は一覧の index です。1件の詳細ではありません。'],
   ['GET /materials/new → new', 'new は新しい鉱石を登録するフォームの表示です。'],
   ['PATCH /materials/42 → update', 'PATCH は既存の行を書き換える update です。見るだけなら書き換えは要りません。']],
  '1件の詳細は番号付きの GET と show。番号なしの GET は一覧、/new は新規登録フォーム、PATCH は既存行の変更。詳細を見るために在庫を書き換える必要はない。');

// ── Create：創生の工房 ──
lesson('create-family', 'beginner', 'crud-concepts',
  'Create 1/5：控えが読めた。次は名簿に新しい村人を加えよう。必要な入力も確かめよう。 五つの封印を解き、奥の祭壇で欠片を手に入れよう。',
  study('新規行の追加を理解する', undefined, 'CRUDのCreateは新規作成。resources では new が登録フォームの表示、create が入力の保存を担当する。'),
  '名簿に新しい村人ソラを加えるため、Villager.create(name: "ソラ", address: "南通り") を使う。これは CRUD のどれ？', 'Create（作成）',
  [['Read（読み取り）', '読むだけでは名簿の行は増えません。'],
   ['Update（更新）', 'Update はすでにいる村人の値を書き換える操作です。新しい村人を加えるのとは違います。'],
   ['Delete（削除）', '行を消す操作ではありません。']],
  'Villager.create は新しい村人を作り、DBへ保存する。今までなかった行が1行増えるので Create。既存の行を書き換える Update と区別しよう。');
lesson('resource-create-form-role', 'beginner', 'resource-actions',
  'Create の記憶には二つの仕事がある。入力フォームを見せる仕事と、送られた入力を保存する仕事じゃ。Rails でそれぞれ何と呼ぶか確かめよう。',
  study('newが行の保存ではなく登録画面の表示だと理解する', undefined, 'new が空の登録フォームを表示する。DBの名簿は3人のまま。', villagers, villagers, 'GET /villagers/new'),
  'resources :villagers がある。まだ何も入力していない新規登録フォームを開く。動くアクションと、DBへの影響は？', 'new：フォームを表示するだけで、行は増えない',
  [['create：フォームを表示するだけで、行は増えない', 'Rails の create は、送られた入力を保存するアクションです。フォームの表示は new です。'],
   ['new：フォームを開いた時点で空の行が保存される', 'new アクションは画面を返すだけです。Villager.new もまだ保存しません。'],
   ['edit：登録フォームを表示して既存の行を書き換える', 'edit は既存の行を直すフォームの表示です。新規登録ではなく、表示だけで書き換えもしません。']],
  'new アクションは Villager.new で空のモデルを作り、フォームに渡すだけ。Villager.new はDBに保存しないので名簿は3人のまま。送信された入力を保存するのは create アクション。',
  `class VillagersController < ApplicationController
  def new
    @villager = Villager.new
  end
end`, controller);
lesson('resource-create-submit-route', 'intermediate', 'resource-actions',
  'フォームを開くリクエストと、入力を送るリクエストは別じゃ。URL と HTTP メソッドの組で見分けよう。',
  study('フォーム表示GETと新規送信POSTを区別する', undefined, 'create へ入力を送る。受け取っただけなので、モデルを作って保存する実装が必要。'),
  '「ソラ・南通り」を入力して登録ボタンを押した。resources :villagers の標準で、保存の処理へ届くのは？', 'POST /villagers → create',
  [['GET /villagers/new → new', 'new は入力前のフォームを表示するだけです。'],
   ['PATCH /villagers/2 → update', 'update は既存の id=2 を書き換えます。新しい村人の保存ではありません。'],
   ['GET /villagers → index', 'index は一覧の表示です。']],
  '新しい行の送り先は番号なしの POST /villagers で、create アクションに届く。new は入力前の画面、update は既存行の変更、index は一覧表示。',
  routesCode, 'config/routes.rb');
lesson('ledger-create-save', 'intermediate', 'data-create',
  'Create 2/5：新しい家族を登録しよう。新しいモデルを作り、値を入れて保存する流れを読もう。',
  study('新規モデルの保存を判断する', undefined, 'ソラの行が1件増え、4人になる。次の自動採番が4である例。既存の3人はそのまま。', villagers, added),
  '3人の名簿に対し、このコードを実行した結果は？', 'ソラの行が追加され、合計4行になる',
  [['id=1 の名前だけがソラになる', '既存の行を find で取り出していないので、id=1 の書き換えではありません。'],
   ['全員の住所が南通りになる', '全員を書き換える update_all などはありません。'],
   ['保存されず3行のままになる', '最後に save を呼んでいるので、新しい行が保存されます。']],
  'Villager.new は新しい村人のモデルを作り、その save は新しい行を INSERT する。既存の行を取り出していないので更新ではない。new だけでなく save まで実行した点も確かめよう。',
  `${ledgerCode}villager = Villager.new
villager.name = "ソラ"
villager.address = "南通り"
villager.save
# id は自動採番。検証のルールはなく、保存は成功する。`);
lesson('resource-create-store-flow', 'intermediate', 'data-create',
  'この実習では必要な列は name と address だけで、次の id は 4 として自動採番する。',
  study('新規モデル・保存・画面移動を順に読む', undefined, '名簿は4人へ増える。画面移動とDBへの保存は別の役割。', villagers, added, 'POST /villagers'),
  'name=ソラ、address=南通り を送信した。save は成功する。この処理の結果は？', 'ソラが1行追加され、一覧への移動を返す',
  [['一覧へ移動するだけで、新しい行は保存されない', 'redirect_to の前に @villager.save があり、成功しているので保存されます。'],
   ['既存の全員がソラに書き換わる', 'Villager.new で新しいモデルを作っています。既存の行を書き換える処理はありません。'],
   ['ソラが1行追加され、既存の3行は消える', 'destroy などの削除の処理はありません。既存の3行は残ります。']],
  '許可した入力で新しいモデルを作り、save が成功したら redirect_to で一覧への移動を返す。保存と画面移動は別の仕事で、どちらもこのコードにある。既存行の更新や削除はない。入力を絞る villager_params は、Rails 8 では params.expect(villager: [:name, :address]) とも書く。',
  `class VillagersController < ApplicationController
  def create
    @villager = Villager.new(villager_params)
    if @villager.save
      redirect_to villagers_path
    else
      render :new, status: :unprocessable_entity
    end
  end

  private

  def villager_params
    params.require(:villager).permit(:name, :address)
  end
end`, controller);
lesson('ledger-create-validate', 'intermediate', 'validation',
  'Create 3/5：名簿に空の名前を入れたくない。Rails ではその決まりをモデルに書いておける。',
  study('検証の失敗で新規保存を止める', undefined, 'name の presence 検証に失敗するため保存されず、3人のまま。'),
  'name が空文字の村人を保存しようとした。新しい行は追加される？', '検証に失敗し、save が false を返して追加されない',
  [['空の名前の行が追加される', 'presence: true は空文字を受け付けません。検証に失敗した行は保存されません。'],
   ['住所だけの行が追加される', '一部の列だけを保存することはありません。検証に失敗すると行ごと保存されません。'],
   ['既存の全員の名前が空になる', '新しいモデルの save です。既存の行を書き換える処理はありません。']],
  'validates :name, presence: true は空文字や空白だけの名前を受け付けない。save は保存の前に検証を動かし、失敗すると false を返して INSERT を行わない。',
  `# app/models/villager.rb
class Villager < ApplicationRecord
  validates :name, presence: true
  validates :address, presence: true
end

# どこかの処理の中
villager = Villager.new(name: "", address: "南通り")
villager.save`);
lesson('resource-create-validation-scope', 'intermediate', 'security',
  '送られてくる値は、利用者が書き換えられる。保存に使う入力を、コントローラで決めた項目だけに絞ろう。',
  study('許可した入力と送信された全データを区別する', undefined, '保存に使う入力を限定する。絞り込んだだけではDBの行は増えない。', villagers, villagers, 'POST /villagers'),
  'フォームから name・address に加え、is_admin=true が送られてきた（villagers テーブルには is_admin 列もあるとする）。villager_params が返す項目は？', 'name と address',
  [['name・address・is_admin の全部', 'permit に書いていないキーは取り除かれます。送られてきたものが全部残るわけではありません。'],
   ['is_admin だけ', 'permit に書いたのは name と address です。is_admin は残りません。'],
   ['id だけが自動で入る', 'permit が id を自動で足すことはありません。']],
  'params.require(:villager).permit(:name, :address) は、許可した name と address だけを残す（strong parameters）。permit に書いていない is_admin は取り除かれ、Villager.new(villager_params) に渡っても使われない。Rails 8 では params.expect(villager: [:name, :address]) とも書く。',
  `class VillagersController < ApplicationController
  private

  def villager_params
    params.require(:villager).permit(:name, :address)
  end
end`, controller);
lesson('ledger-create-unpersisted', 'intermediate', 'data-create',
  'Create 4/5：モデルを作る、値を入れる、DBへ保存する、は別の段階じゃ。どこまで実行されたか追ってみよう。',
  study('オブジェクト作成と保存を区別する', undefined, 'Villager.new と代入だけではDBには追加されない。ソラを保存するには save が必要。'),
  'この時点でDBにソラの行はある？', 'このコードでは追加されていない',
  [['name の代入で追加されている', '値を代入しても、手元のモデルが変わるだけです。'],
   ['address の代入で追加されている', '最後の代入も手元のモデルを変えるだけで、DBには書き込みません。'],
   ['Villager.new の時点で追加されている', 'new はまだ保存していないモデルを作るだけです。作って保存までするのは Villager.create です。']],
  'Villager.new と値の代入だけではDBへの書き込みは起きない。save（または最初から Villager.create）を呼んで初めて新しい行が保存される。モデルを作ることと保存することを分けて考えよう。',
  `${ledgerCode}villager = Villager.new
villager.name = "ソラ"
villager.address = "南通り"
# save はまだ呼んでいない。`);
lesson('resource-create-redirect-only', 'intermediate', 'data-create',
  'アクションの名前が create でも、中のコードが保存するとは限らない。画面が進んだことだけで判断しないことじゃ。',
  study('createという名前や移動だけでは保存されないと判断する', undefined, '一覧に戻っても名簿は3人のまま。保存の処理が必要と分かる。', villagers, villagers, 'POST /villagers'),
  'フォームから送信し、一覧へ戻れた。この create だけで新しい行は保存される？', '保存されない。モデルを作って save する処理がない',
  [['アクション名が create なので自動で保存される', 'アクションの名前に保存の働きはありません。中に保存のコードが必要です。'],
   ['移動先の index で自動で保存される', 'index は一覧を表示するだけで、送られた入力を保存しません。'],
   ['POST なので Rails が入力を全部自動で保存する', 'POST というメソッドにも自動保存の働きはありません。']],
  'create という名前、POST というメソッド、redirect_to のどれにも保存の働きはない。Villager.new(villager_params) を作って save する処理が必要。画面の移動に成功しても、DBへの保存に成功したとは限らない。',
  `class VillagersController < ApplicationController
  def create
    redirect_to villagers_path
  end
end`, controller);
lesson('ledger-create-vs-schema', 'intermediate', 'data-create', checkpointIntro,
  study('行の追加とテーブル構造の変更を区別する', undefined, '構造は足りているので新しい行を保存する。ここでは次の自動採番を4とした例。', villagers, added),
  'villagers テーブルには name と address の列がすでにある。ソラの行を1件登録するのに必要なのは？', 'Villager.create(name: "ソラ", address: "南通り") で新しい行を保存する',
  [['名前用の列を足すマイグレーションを作る', 'マイグレーションはテーブルの構造を変えるものです。name の列はすでにあります。'],
   ['Villager.update_all(name: "ソラ") で全員の名前を変える', '全員の名前がソラに書き換わるだけで、新しい行は増えません。'],
   ['bin/rails db:reset で名簿を作り直す', 'DBを作り直すので既存の名簿を失います。新しい1行を足す操作ではありません。']],
  'テーブルの構造はすでに足りているので、Villager.create で新しい行を保存する。マイグレーションは列などの構造の変更、update_all は既存行の一括変更、db:reset はDBの作り直し。');
lesson('resource-create-transfer', 'intermediate', 'resource-actions', checkpointIntro,
  study('別題材でもフォーム表示と新規保存を対にする', undefined, 'フォームを表示しただけでは申込は増えない。その後の create で保存が成功し、id=12のルナが追加されてDBは2行になる。',
    table(['id', 'name'], [['11', 'リオ']]), table(['id', 'name'], [['11', 'リオ'], ['12', 'ルナ']])),
  '祭りの参加申込アプリの routes.rb に resources :entries がある。「申込フォームを開く」→「ルナの名前を入れて送信し、新しく保存する」。標準の順序は？', 'GET /entries/new → new、その後 POST /entries → create',
  [['POST /entries → create、その後 GET /entries/new → new', '順序が逆です。入力する前に保存へ進んでしまいます。'],
   ['GET /entries → index、その後 GET /entries/1 → show', '一覧と詳細を見る組み合わせで、新しい申込は保存されません。'],
   ['GET /entries/1/edit → edit、その後 PATCH /entries/1 → update', '既存の申込を直す組み合わせです。新しい申込ではありません。']],
  '新しい申込は new でフォームを表示し、create で新しい行を保存する。index・show は閲覧、edit・update は既存行の修正の組み合わせ。');

// ── Update：改変の回廊 ──
lesson('update-address', 'beginner', 'crud-concepts',
  'Update 1/5：新しい村人を登録できた。次は既存の村人の住所を直そう。行の数がどうなるかにも気をつけるのじゃ。 五つの封印を解き、奥の祭壇で欠片を手に入れよう。',
  study('既存行の変更を理解する', 'update', 'Updateは既存行の値を変更する仕事。resources では edit がフォームを表示し、update が変更を保存する。'),
  'オルの住所を西通りから北通りに直すため、villager.update(address: "北通り") を使う。これは CRUD のどれ？', 'Update（更新）',
  [['Create（作成）', '新しい行を増やすのではなく、すでにいるオルの値を変えます。'],
   ['Read（読み取り）', '読むだけでなく、住所を書き換えて保存します。'],
   ['Delete（削除）', 'オルの行は消えません。住所の値だけが変わります。']],
  'update は既存の行の値を書き換えて保存する。行は増えも減りもせず、オルの住所だけが変わる。新しい行を加える Create と区別しよう。');
lesson('resource-update-edit-role', 'beginner', 'resource-actions',
  '住所を直すには、まず今の値が入ったフォームを開き、それから変更を送る。表示と保存は別のアクションじゃ。',
  study('編集画面の表示と更新保存を区別する', 'edit', '編集欄に西通りが表示される。この時点ではDBも西通り。'),
  'オルの住所を直すため、今の「西通り」が入った編集フォームを開く。resources :villagers で動くアクションは？', 'edit',
  [['update', 'update は送信された変更を保存するアクションです。フォームを開く段階ではありません。'],
   ['new', 'new は新規登録用の空のフォームです。今の値は入っていません。'],
   ['create', 'create は新しい行を保存するアクションです。']],
  '既存の行を直すフォームは edit。update は送信後の保存を担当する。new は新規登録のフォーム、create は新しい行の保存なので、住所の編集画面とは役割が違う。');
lesson('resource-update-edit-route', 'intermediate', 'resource-actions',
  '編集画面を開くのも GET じゃ。番号があっても、GET は保存の送信ではない。',
  study('既存IDの編集画面に対応するGETを選ぶ', 'edit', 'オルの編集フォームを開く。名簿の値はまだ元のまま。'),
  'resources :villagers で、id=2 の編集フォームを表示する対応は？', 'GET /villagers/2/edit → edit',
  [['GET /villagers/2 → show', '末尾に /edit のない番号付き GET は、詳細を見る show です。'],
   ['PATCH /villagers/2 → update', 'PATCH は変更を保存する送信です。フォームを表示するものではありません。'],
   ['POST /villagers → create', '番号なしの POST は新しい行の保存です。']],
  '末尾が /edit の GET が編集フォームの表示。番号付き GET だけなら show、PATCH は変更の保存、番号なし POST は新規保存。編集ページを開く段階では名簿は変わらない。',
  routesCode, 'config/routes.rb');
lesson('ledger-update-target', 'intermediate', 'data-update',
  'Update 2/5：find で取り出したモデルは、名簿のその1行を表す。値を変えて保存してみよう。以降、独自のコールバックなどはないものとする。',
  study('1件を特定して住所を保存する', 'update', 'id=2の住所だけ北通りになる。名前・他の行・行数は変わらない。', villagers, corrected),
  '正常に実行できたとき、変更される行と値は？', 'id=2 の住所だけが北通りになる',
  [['全員の住所が北通りになる', 'find(2) で取り出した1行だけを変えています。全員を変える update_all ではありません。'],
   ['id=2 の名前が北通りになる', '代入しているのは address です。name は変わりません。'],
   ['北通りの村人が1行追加される', '既存の行を取り出して save しているので、新しい行は増えません。']],
  'find(2) で id=2 の既存の行を取り出し、address を変えて save している。既存のモデルの save は UPDATE になり、他の行や name は変わらず、行も増えない。',
  `${ledgerCode}villager = Villager.find(2)
villager.address = "北通り"
villager.save`);
lesson('resource-update-http', 'intermediate', 'resource-actions',
  '既存の行の変更を保存する送信には、決まった HTTP メソッドがある。ここでは住所だけを変える。',
  study('保存リクエストの対象IDとHTTPメソッドを対応させる', 'update', '更新処理で保存が成功した場合、id=2の住所だけ北通りになる。', villagers, corrected),
  'id=2 の住所を「北通り」に変えて保存する。resources :villagers の標準で送るのは？', 'PATCH /villagers/2 → update',
  [['GET /villagers/2/edit → edit', 'edit は編集フォームを表示するだけです。変更を保存する送信ではありません。'],
   ['POST /villagers → create', 'create は新しい行を保存します。既存のオルの住所は変わりません。'],
   ['DELETE /villagers/2 → destroy', 'destroy は id=2 を削除します。住所を直すのとは違います。']],
  'PATCH（または PUT）と対象の番号の組で update に届く。GET の edit は画面表示、POST の create は新規保存、DELETE の destroy は削除なので、住所の修正の送信とは違う。');
lesson('ledger-update-save', 'intermediate', 'data-update',
  'Update 3/5：手元のモデルとDBは同じものではない。変えた値を保存したか確かめよう。',
  study('手元の代入とDBの保存を区別する', 'update', 'モデルの値に代入しただけで save はない。DBのid=1の住所は東通りのまま。'),
  'このコードだけを実行した直後、DBに保存されている id=1 の住所は？', '東通り',
  [['北通り', '代入で変わったのは手元のモデルだけです。save していないのでDBには届いていません。'],
   ['空欄', '空の値を保存する処理はありません。'],
   ['id=1 の行がなくなる', 'destroy などの削除の処理はありません。']],
  '代入で変わるのは取り出したモデル（メモリ上）の値だけ。save や update を呼んでいないので、DBには元の東通りが残る。',
  `${ledgerCode}villager = Villager.find(1)
villager.address = "北通り"
# ここで処理終了。save は呼んでいない。`);
lesson('resource-update-redirect', 'intermediate', 'data-update',
  'redirect_to は、次に開く場所をブラウザへ伝えるだけじゃ。保存とは別の仕事。',
  study('保存とリダイレクトの役割を分ける', 'update', '画面は移るが変更は保存されていない。DBは西通り。', villagers, villagers, 'PATCH /villagers/2'),
  'PATCH /villagers/2 でこの update が動き、一覧へ移動した。DBのオルの住所は？', '西通りのまま',
  [['北通りに保存されている', 'address に代入しただけで、save も update も呼んでいません。redirect_to は保存しません。'],
   ['オルの行が削除されている', '削除の処理はありません。'],
   ['北通りのオルが1行増えている', '新しい行を作って保存する処理はありません。']],
  'address への代入は手元のモデルだけを変える。save を呼んでいないので、redirect_to で画面が移ってもDBは西通りのまま。redirect_to は更新・削除・新規登録のどれもしない。',
  `class VillagersController < ApplicationController
  def update
    @villager = Villager.find(params[:id])
    @villager.address = "北通り"
    redirect_to villagers_path
  end
end`, controller);
lesson('ledger-update-scope', 'intermediate', 'data-update',
  'Update 4/5：書き換える前に対象を絞ろう。条件を付けない一括の更新は、名簿の全員に届く。',
  study('更新する範囲を主キーで限定する', 'update', 'id=2に絞った更新ならオルの住所だけを直せる。条件なしでは全行が対象。', villagers, corrected),
  'id=2 の住所だけを北通りに直したい。条件に合うコードはどれ？', 'Villager.find(2).update(address: "北通り")',
  [['Villager.where(address: "東通り").update_all(address: "北通り")', '住所が東通りのユナとミナが書き換わります。オルは対象に入りません。'],
   ['Villager.update_all(address: "北通り")', '条件がないので、名簿の全員の住所が北通りになります。'],
   ['Villager.find(2).destroy', 'destroy はオルの行を削除します。住所を直すのではありません。']],
  'find(2) で主キー id=2 の1行に絞り、update で住所を変えて保存する。条件なしの update_all は全行、住所の条件ではユナとミナが対象になる。destroy は行の削除。',
  ledgerCode);
lesson('resource-update-validation', 'intermediate', 'validation',
  '更新でも入力は検証される。検証に失敗したら、変更は保存されない。',
  study('更新時も検証が保存前に動くと判断する', 'update', '空の住所は受け付けない。書き直して再送信できるよう、元の住所を守る。', villagers, villagers, 'PATCH /villagers/2'),
  'PATCH /villagers/2（オル）で address に空文字を送った。この処理のあとのDBは？', '検証に失敗し、オルの住所は西通りのまま',
  [['オルの住所が空文字で保存される', 'presence: true は空文字を受け付けません。update は検証に失敗すると保存しません。'],
   ['オルだけが名簿から消える', '削除の処理はありません。失敗したら編集画面を表示し直すだけです。'],
   ['全員の住所が空文字になる', 'find で取り出したオル1人の update です。全行を変える処理ではありません。']],
  'update は値を入れてから保存の前に検証を動かす。address の presence 検証に失敗すると false を返して UPDATE を行わず、else の側で編集画面を表示し直す。DBのオルは西通りのまま。',
  `# app/models/villager.rb に validates :address, presence: true がある。
# villager_params は name と address だけを許可する。
class VillagersController < ApplicationController
  def update
    @villager = Villager.find(params[:id])
    if @villager.update(villager_params)
      redirect_to villagers_path
    else
      render :edit, status: :unprocessable_entity
    end
  end
end`, controller);
lesson('ledger-update-count', 'intermediate', 'data-update', checkpointIntro,
  study('更新後の値と行数を分けて確認する', 'update', '既存1行の住所だけ修正され、行数は3のまま。', villagers, corrected),
  '正常に住所を修正したあと、名簿の行数は？', '3行',
  [['2行', '2行になるのは削除したときです。このコードに destroy はありません。'],
   ['4行', '4行になるのは新しい行を保存したときです。既存の行の save は行を増やしません。'],
   ['0行', '全員を消す処理はありません。']],
  '既存の行の更新は値を変えるだけで、行数は変えない。2行なら削除、4行なら追加、0行なら全削除が起きたことになる。行数だけでは住所の正しさまで分からないので、変えた値も読み直そう。',
  `${ledgerCode}villager = Villager.find(2)
villager.address = "北通り"
villager.save`);
lesson('resource-update-transfer', 'intermediate', 'data-update', checkpointIntro,
  study('別の題材でも既存1件の更新結果を読める', 'update', '既存の赤い鉱石の在庫だけが変わる。行数は2のまま。', material,
    table(material.columns, [['41', '青い鉱石', '6'], ['42', '赤い鉱石', '5']]), 'PATCH /materials/42'),
  '倉庫の在庫を直す。update は成功し、独自のコールバックはない。このコードのあとの在庫は？', '青い鉱石は6、赤い鉱石は5で、2行のまま',
  [['両方の鉱石が5で、2行のまま', 'find(42) で取り出した赤い鉱石だけを変えています。全行を変える update_all ではありません。'],
   ['赤い鉱石の行を追加して3行になる', '既存の行の update なので、行は増えません。'],
   ['赤い鉱石が削除され1行になる', '削除の処理はありません。']],
  'id=42 の既存の行を取り出して stock だけを update するので、赤い鉱石だけが5になる。全行の更新でも、新しい行の追加でも、削除でもない。',
  `# materials テーブル（id は主キー）
# id | name     | stock
# 41 | 青い鉱石 | 6
# 42 | 赤い鉱石 | 3
material = Material.find(42)
material.update(stock: 5)`);

// ── Delete：忘却の墓所 ──
lesson('delete-duplicate', 'beginner', 'crud-concepts',
  'Delete 1/5：住所が直った。最後は不要な重複だけを消そう。消す前に、対象と影響を確かめるのじゃ。 五つの封印を解き、奥の祭壇で欠片を手に入れよう。',
  study('不要な行を取り除く操作を理解する', 'destroy', 'CRUDのDeleteは削除。resources では destroy が対象の削除を担当する。', duplicate),
  '誤って2回登録されたソラの片方を取り除くため、villager.destroy を使う。これは CRUD のどれ？', 'Delete（削除）',
  [['Create（作成）', '行を増やすのではなく、取り除きます。'],
   ['Read（読み取り）', '読むだけでなく、行をDBから消します。'],
   ['Update（更新）', '値を書き換えるのではなく、行そのものを取り除きます。']],
  'destroy は対象の行をDBから取り除く。行が1つ減るので Delete。名前を直す Update とは違い、行そのものがなくなる。');
lesson('resource-delete-http', 'beginner', 'resource-actions',
  '削除の送信にも決まった HTTP メソッドがある。詳細を見るための GET とは分けるのじゃ。ここでは削除フラグなどは使わず、行をDBから消す。',
  study('標準の削除リクエストを識別する', 'destroy', 'destroy が対象を削除すれば、id=8だけが消える。', duplicate, deduplicated),
  '照合済みの誤登録 id=8 を削除する。resources :villagers の標準の対応は？', 'DELETE /villagers/8 → destroy',
  [['GET /villagers/8 → show', 'GET の show は詳細を見るだけです。削除はしません。'],
   ['PATCH /villagers/8 → update', 'PATCH の update は値の書き換えです。行は消えません。'],
   ['POST /villagers → create', 'POST の create は新しい行の保存です。']],
  'DELETE と対象の番号の組が destroy に届く。GET の show は閲覧、PATCH の update は値の変更、POST の create は新規保存。表示のリクエストを削除の意味で使わない。');
lesson('resource-delete-get-safe', 'intermediate', 'resource-actions',
  '「詳しく見る」リンクは GET で show へ進む。リンクを開いただけで消える作りにはしないのじゃ。',
  study('リンクで詳細を見る動作と削除の送信を区別する', 'show', '誤登録を画面で確かめられる。確かめただけでは削除しない。', duplicate, duplicate, 'GET /villagers/8'),
  'resources :villagers で GET /villagers/8 を開いた。show アクションに削除のコードはない。この時点のDBは？', 'id=8 を含む3行がそのまま残る',
  [['id=8 だけが削除され2行になる', 'GET は show に届きます。destroy は呼ばれません。'],
   ['同名のソラが2行とも削除される', '削除の処理はどこにもありません。'],
   ['id=8 の名前が空に変わる', '書き換えの処理もありません。']],
  'この GET は詳細の show。読み取りだけで、DELETE の destroy は呼ばれない。対象の削除、同名の全行の削除、名前の書き換えのどれもしないので、DBは変わらない。',
  routesCode, 'config/routes.rb');
lesson('ledger-delete-target', 'intermediate', 'data-delete',
  'Delete 2/5：名前が同じでも別の行じゃ。控えと照合して、削除する id を確定しよう。',
  study('同名の正しい行を残して対象だけ削除する', 'destroy', '照合済みのid=8だけを消す。名前で絞ると正しいid=7も消してしまう。', duplicate, deduplicated),
  '正しい id=7 を残し、誤登録の id=8 だけを削除するには？', 'Villager.find(8).destroy',
  [['Villager.where(name: "ソラ").destroy_all', '名前で絞ると、正しい id=7 のソラも消えてしまいます。'],
   ['Villager.destroy_all', '条件がないので、名簿の全行が消えます。'],
   ['Villager.find(7).destroy', '残すべき id=7 を消してしまいます。']],
  '主キー id=8 で1行に絞れば、誤登録だけを削除できる。名前で絞ると正しい id=7 も対象になる。条件なしの destroy_all は全行、find(7) は残すべき行を消す。',
  duplicateCode);
lesson('resource-delete-authorization', 'intermediate', 'data-delete',
  'ソラという名前の行が id=7 と id=8 の二つある。誤登録は id=8 だけじゃ。消した行は戻らない。',
  study('同名の行から主キーで対象を1件に絞って削除する', 'destroy', '主キーで照合したid=8だけが消え、正しいソラ（id=7）とミナが残る。', duplicate, deduplicated, 'DELETE /villagers/8'),
  'DELETE /villagers/8 を受けた。destroy アクションでの正しい処理は？', '主キー id=8（params[:id]）に一致する1件だけを削除する',
  [['name が「ソラ」の行をすべて削除する', '同じ名前でも別の行です。正しい id=7 まで消えてしまいます。'],
   ['条件を付けずに名簿の全行を削除する', '関係のないミナまで消えてしまいます。'],
   ['id=7 を削除して id=8 を残す', '照合の取り違えです。正しい行を消し、誤登録が残ります。']],
  '消す1行は、URL から params[:id] に入った主キーで決める。名前で絞ると正しい id=7 まで消え、条件なしでは全行が消える。消した行は戻らないので、対象を主キーで確かめよう。',
  `${duplicateCode}# DELETE /villagers/8 を受けた。params[:id] は "8"。
# まだ削除の処理は書いていない。`);
lesson('ledger-delete-result', 'intermediate', 'data-delete',
  'Delete 3/5：削除のあとに残る行を予測しよう。ここでは削除フラグ（論理削除）は使わず、行をDBから消す。',
  study('削除後に残る主キーを確かめる', 'destroy', 'id=8だけが削除され、id=7と9が残る。論理削除は使わない。', duplicate, deduplicated),
  'この削除が正常に終わったあと、残る id は？', '7 と 9',
  [['7・8・9 すべて', 'destroy でDBから行を消しています。8は残りません。'],
   ['8 と 9', '消す対象を取り違えています。find(8) なので消えるのは8です。'],
   ['9 だけ', '名前のソラでまとめて消したときの結果です。ここでは id=8 だけを消しています。']],
  'find(8) で取り出した1行だけを destroy するので、残るのは id=7 と9。8と9なら対象の取り違え、9だけなら名前でまとめて消した場合。論理削除を使わないので、8はDBから消える。',
  `${duplicateCode}Villager.find(8).destroy
# 削除フラグ（論理削除）は使っていない。`);
lesson('resource-delete-redirect', 'intermediate', 'data-delete',
  '削除は成功するとする。destroy と redirect_to の役割を分けて読もう。',
  study('対象の削除と画面移動の二つの結果を読む', 'destroy', '誤登録の1行だけが消え、正しいソラとミナが残る。', duplicate, deduplicated, 'DELETE /villagers/8'),
  'DELETE /villagers/8 でこの destroy が成功した。DBと画面の動きは？', 'id=7 と 9 が残り、一覧への移動を返す',
  [['id=7・8・9 が残り、一覧への移動を返す', '@villager.destroy で id=8 は消えています。redirect_to は削除を取り消しません。'],
   ['id=9 だけが残り、一覧への移動を返す', '同じ名前の id=7 まで消す処理はありません。消えるのは find で取り出した id=8 だけです。'],
   ['全行が削除され、一覧への移動を返す', '条件なしの destroy_all ではありません。']],
  'find(params[:id]) で取り出した id=8 だけを destroy する。redirect_to は画面の移動先を返すだけで、削除を取り消したり同名の行まで消したりはしない。',
  `${duplicateCode}class VillagersController < ApplicationController
  def destroy
    @villager = Villager.find(params[:id])
    @villager.destroy
    redirect_to villagers_path, status: :see_other
  end
end`, controller);
lesson('ledger-delete-preview', 'intermediate', 'data-delete',
  'Delete 4/5：削除の前に対象の中身を読み、控えと照合するのじゃ。確かめる操作そのものではデータを変えない。',
  study('削除前の照合と実際の削除を分ける', 'show', 'find(8)は確かめるだけ。まだ削除していないので3行とも残る。', duplicate),
  'まだ削除はしない。削除予定の id=8 の中身だけを確かめる操作は？', 'Villager.find(8)',
  [['Villager.find(8).update(address: "北通り")', '住所を書き換えて保存してしまいます。確かめるだけではありません。'],
   ['Villager.destroy_all', '確かめる前に全行を消してしまいます。'],
   ['Villager.find(8).destroy', '確かめる前に削除してしまいます。']],
  'find(8) は対象を読み取るだけなので、削除前の照合に使える。destroy は確かめる前の削除、update は住所の書き換え、destroy_all は全行の削除になる。読み取りと書き込みを区別しよう。',
  duplicateCode);
lesson('resource-delete-confirmation', 'intermediate', 'data-delete',
  '詳細画面に削除ボタンを置くことはできる。だが、画面で確かめることと、サーバーで消すことは別の仕事じゃ。',
  study('確認画面を見たこととサーバーで削除を実行することを区別する', 'destroy', '照合のあと削除する。確認画面を見ただけの時点では3行とも残る。', duplicate),
  'show の画面で id=8 が誤登録だと確かめた。その1件だけを削除するために、次に必要な流れは？', 'id=8 を DELETE で送り、destroy でその1件だけを消す',
  [['show を開いた時点で削除済みと扱う', 'show は読み取りだけです。DBの行はまだ残っています。'],
   ['画面で行を隠し、DBも消えたと扱う', '画面から隠してもDBの行は変わりません。'],
   ['同じ名前の行を全部消してから照合する', '照合する前に消すと、正しい id=7 も失います。']],
  '確かめるのは読み取り。実際に消すには、照合した対象の番号を DELETE で送り、サーバーの destroy でその1件だけを削除する。画面から隠すだけではDBは変わらず、同名の一括削除では正しい行も失う。');
lesson('resource-delete-transfer', 'intermediate', 'data-delete', checkpointIntro,
  study('別題材の削除でも主キーと対象の範囲を確認する', 'destroy', '指定した不要な登録だけが消える。ほかの鉱石の在庫は守られる。', material,
    table(material.columns, [['41', '青い鉱石', '6']]), 'DELETE /materials/42'),
  '倉庫の重複した登録を片付ける。削除フラグ（論理削除）はなく、このコードは成功した。残るのは？', 'id=41 の青い鉱石だけ',
  [['id=42 の赤い鉱石だけ', '消す対象を取り違えています。find(42) なので消えるのは42です。'],
   ['id=41 と 42 の両方', 'destroy で id=42 はDBから消えています。'],
   ['どちらも残らない', '全行を消す destroy_all ではありません。']],
  'find(42) で取り出した1行だけを destroy するので、id=41 は残る。42が残るなら対象の取り違え、両方残るなら削除していない。全行を消すコードでもない。',
  `# materials テーブル（id は主キー）
# id | name     | stock
# 41 | 青い鉱石 | 6
# 42 | 赤い鉱石 | 3
material = Material.find(42)
material.destroy`);

export const chapterTwoLessons: QuestStep[] = laravelLessons.map(step => {
  if (step.trigger.type !== 'question-answered') return step;
  const lesson = lessons[step.id];
  if (!lesson) throw new Error(`Rails chapter two has no lesson for step ${step.id}`);
  return {
    ...step,
    questionIntro: lesson.intro,
    study: { ...lesson.study, mode: step.study?.mode },
    trigger: { ...step.trigger, questionId: lesson.question.id },
  };
});
const unused = Object.keys(lessons).filter(id => !laravelLessons.some(step => step.id === id));
if (unused.length) throw new Error(`Rails chapter two lessons without a step: ${unused.join(', ')}`);
export const chapterTwoQuestions: Question[] = Object.values(lessons).map(l => l.question);
