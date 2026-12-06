import type { Question } from '../../content';

// Ruby on Rails パックの初級の追加（4択30問・穴埋め選択20問）。Rails 7.1 以降の書き方。
// ジャンルは docs/architecture/question-genres/genres.json の id。
type Wrong = [option: string, reason: string];
let ordinal = 0;
const reasons: Record<string, Record<string, string>> = {};
const genres: Record<string, string> = {};
const choices = (id: string, genre: string, correct: string, wrongs: [Wrong, Wrong, Wrong]) => {
  genres[id] = genre;
  const options = [correct, ...wrongs.map(([option]) => option)];
  const answer = ordinal++ % 4;
  options.splice(answer, 0, options.shift()!);
  reasons[id] = Object.fromEntries(wrongs);
  return { options: options as [string, string, string, string], answer };
};
const q = (
  id: string, genre: string, prompt: string, correct: string, wrongs: [Wrong, Wrong, Wrong],
  explanation: string, code?: string, filename?: string,
): Question => ({
  id, difficulty: 'beginner', topic: 'rails', kind: 'choice', prompt, reveal: correct, explanation,
  ...choices(id, genre, correct, wrongs), ...(code ? { code, filename: filename ?? 'Rails' } : {}),
});
const fc = (
  id: string, genre: string, prompt: string, code: string, filename: string, correct: string, wrongs: [Wrong, Wrong, Wrong],
  explanation: string,
): Question => ({
  id, difficulty: 'beginner', topic: 'rails', kind: 'fill-choice', prompt, reveal: correct, explanation, code, filename,
  ...choices(id, genre, correct, wrongs),
});

export const beginnerMoreQuestions: Question[] = [
  // ---- 4択 ----
  q('rails-e-1', 'views', 'すべてのページに共通の見出しとメニューを、1か所に書いておきたい。Rails の標準で置くファイルは？', 'app/views/layouts/application.html.erb',
    [['app/views/quests/index.html.erb', '依頼の一覧ページだけのテンプレートです。ほかのページには出ません。'],
     ['app/helpers/application_helper.rb', 'ヘルパーは、ビューから呼べる Ruby のメソッドを書く場所です。ページの外枠の HTML は置きません。'],
     ['config/routes.rb', 'URL とアクションの対応を書くファイルで、画面の見た目は書きません。']],
    'app/views/layouts/application.html.erb（レイアウト）が全ページの外枠になる。各アクションのテンプレートの中身は、レイアウトの <%= yield %> の位置に入る。'),
  q('rails-e-2', 'views', '村の人口を、ビューで <%= number_with_delimiter(1234567) %> と表示した。画面に出るのは？', '1,234,567',
    [['1234567', 'number_with_delimiter は3桁ごとに区切りを入れるヘルパーです。そのままの数字にはなりません。'],
     ['1.234.567', '既定の区切りはカンマです。ピリオドにするには delimiter: "." を指定します。'],
     ['$1,234,567.00', '通貨の形にするのは number_to_currency です。number_with_delimiter は区切りを入れるだけです。']],
    'number_with_delimiter は数字を3桁ごとにカンマで区切って読みやすくする、ビュー用のヘルパー。'),
  q('rails-e-3', 'views', '保存に成功したあと redirect_to @quest, notice: "依頼を登録しました" と書いた。このメッセージを表示できるのは？', '移った先の画面（次の1回の表示）だけ',
    [['保存する前の入力フォームの画面', 'notice はリダイレクトしたあとの、次の要求で読めるようになります。'],
     ['このあと開くすべての画面', 'flash は次の要求で使われたら消えます。ずっと残るものではありません。'],
     ['サーバのログだけ', 'ログ用の値ではありません。ビューで notice（flash[:notice]）として表示します。']],
    'notice: は flash[:notice] の短い書き方。flash は次の要求まで残り、そのあと消える。レイアウトに <%= notice %> を置いておくと、移った先の画面に1回だけ出せる。'),
  q('rails-e-4', 'views', 'ビューのファイル名 index.html.erb の「.erb」は何を表す？', 'HTML の中に Ruby を埋め込める ERB のテンプレート',
    [['Ruby だけで書かれたプログラムのファイル', 'Ruby だけのファイルは .rb です。.erb は HTML の中に <% %> で Ruby を書きます。'],
     ['ブラウザがそのまま読む HTML ファイル', 'Ruby の部分はサーバで先に実行されます。ブラウザに届くのは、結果の HTML だけです。'],
     ['画面の色や配置を決めるスタイルのファイル', '見た目のスタイルは CSS（.css）に書きます。']],
    'index.html.erb は「ERB で書いて、HTML を作る」という意味。<%= %> の結果が埋め込まれた HTML がブラウザへ返る。'),
  q('rails-e-5', 'data-read', 'Quest.count が返すのは？', '保存されている依頼の件数（整数）',
    [['保存されている依頼すべての集まり', '依頼の集まりを取り出すのは Quest.all です。'],
     ['次に作る依頼に付く id の番号', 'count は件数を数えるだけです。依頼を消したことがあれば、件数と id の番号はずれます。'],
     ['最後に作った依頼1件', '最後の1件は Quest.last です。']],
    'count はデータベースで行の数を数える（SELECT COUNT(*)）。読み取りなので、データは変わらない。'),
  q('rails-e-6', 'model-basics', 'quests テーブルを t.timestamps 付きで作った。新しい依頼を save したとき、created_at と updated_at に値を入れるのは？', 'Rails が、保存のときに今の日時を自動で入れる',
    [['コントローラで quest.created_at = Time.current と書く必要がある', '自分で書かなくても、Rails が保存のときに入れます。'],
     ['空のまま（nil）で、あとから自分で入れる', 't.timestamps の列には、作成時に Rails が自動で日時を入れます。'],
     ['ブラウザから送られたフォームの値が入る', '日時はサーバ側で決まります。フォームの値は使いません。']],
    'created_at は作ったときの日時、updated_at は作ったときと書き換えたときの日時。どちらも Rails が自動で入れる。'),
  q('rails-e-7', 'model-basics', 'quests テーブルに title 列がある。モデルには class Quest < ApplicationRecord と end だけを書いた。quest = Quest.first のあと quest.title は？', 'その依頼の title 列の値を返す',
    [['NoMethodError になる（モデルに def title を書く必要がある）', 'Rails はテーブルの列を読み取り、列と同じ名前のメソッドを自動で用意します。'],
     ['attr_accessor :title を書かないと nil になる', 'attr_accessor は不要です。書くと列の値を読む仕組みを上書きしてしまいます。'],
     ['Quest.title と書かないと読めない', 'title は1件ごとの値なので、1件の依頼（quest）に対して呼びます。']],
    'Active Record ではテーブルの各列がモデルの属性になる。列を足せば、モデルに書き足さなくても quest.列名 で読める。'),
  q('rails-e-8', 'model-basics', 'この Quest で、quest が受付中（open）かどうかを true / false で知りたい。書き方は？', 'quest.open?',
    [['quest.open!', '! 付きは、状態を open に書き換えて保存するメソッドです。確かめるだけではありません。'],
     ['Quest.open', 'Quest.open は、受付中の依頼の集まりを返すスコープです。1件が受付中かどうかは分かりません。'],
     ['quest.status == :open', 'quest.status は文字列 "open" を返します。記号 :open とは等しくならず、常に false です。']],
    'enum を書くと、値ごとに open?（確かめる）、open!（書き換えて保存する）、Quest.open（絞り込み）が自動でできる。',
    'class Quest < ApplicationRecord\n  enum :status, { open: 0, closed: 1 }\nend', 'app/models/quest.rb'),
  q('rails-e-9', 'relations', 'Villager has_many :quests がある。村人 rio が出した依頼の件数を知りたい。書き方は？', 'rio.quests.count',
    [['Quest.count', '全村人の依頼を数えてしまいます。rio の分だけを数えるには rio.quests から数えます。'],
     ['rio.quest.count', 'has_many :quests でできるのは複数形の quests です。単数の quest というメソッドはありません。'],
     ['rio.quests_count', 'そういうメソッドは自動ではできません。件数を列に覚えておく仕組み（counter_cache）を自分で用意したときの列名です。']],
    'rio.quests は「villager_id が rio の番号の依頼」の集まり。count を付けると、その件数だけを数える。'),
  q('rails-e-10', 'relations', 'Quest belongs_to :villager がある。quest.villager が返すのは？', 'その依頼を出した村人1人（Villager のオブジェクト）',
    [['村人の番号（villager_id の数値）', '番号そのものは quest.villager_id で読めます。villager は、その番号の村人を取り出します。'],
     ['村人全員の集まり', 'belongs_to の相手は1人だけです。集まりは返りません。'],
     ['村人の名前の文字列', '名前は村人の属性なので、quest.villager.name と、もう一段たどります。']],
    'belongs_to は「自分の外部キーが指す相手を1件」たどる。単数形の名前（villager）で書き、返るのも1件。'),
  q('rails-e-11', 'migrations', 'create_table :quests の中に t.references :villager, foreign_key: true と書いた。quests テーブルに作られる列は？', 'villager_id',
    [['villager', '関連の相手を指す列には、名前のあとに _id が付きます。'],
     ['villagers_id', '1件の村人を指すので、単数形の villager に _id を付けます。'],
     ['villager_name', '名前は villagers テーブルの列です。quests には相手を指す番号だけを持ちます。']],
    't.references :villager は villager_id 列と、その列の索引を作る。foreign_key: true でデータベースの外部キー制約も付く。モデルの belongs_to :villager はこの列を使う。'),
  q('rails-e-12', 'validation', 'Villager に validates :name, presence: true がある。name に空白だけの "   " を入れて save すると？', '空とみなされ、保存されずに false が返る',
    [['空白も文字なので、そのまま保存される', 'presence は blank? で確かめます。空白だけの文字列は「空」と判定されます。'],
     ['空白が自動で取り除かれて "" で保存される', '検証は値を書き換えません。空白は残ったまま、検証に失敗します。'],
     ['例外が起きて止まる', 'save は検証に失敗すると false を返すだけです。例外を起こすのは save! です。']],
    'presence: true は nil、空文字 ""、空白だけの "   " をすべて「空」として拒む。'),
  q('rails-e-13', 'validation', 'モデルに書いた検証（validates）が実行されるのはいつ？', 'save・create・update で保存しようとしたとき',
    [['Quest.new で作った瞬間', 'new は値を入れた入れ物を作るだけです。検証は保存しようとしたときに動きます。'],
     ['find でデータベースから読み出したとき', '読み出しでは検証しません。すでに保存されている値は、そのまま読めます。'],
     ['bin/rails db:migrate を実行したとき', 'マイグレーションはテーブルの形を変えるもので、モデルの検証は動きません。']],
    '検証は save・create・update で保存する直前に動き、失敗すれば保存しない。ほかに valid? を呼んだときも動き、検証だけを実行して true / false を返す。'),
  q('rails-e-14', 'validation', 'validates :title, :reward, presence: true の1行が確かめることは？', 'title と reward の両方が空でないこと',
    [['title か reward のどちらか一方が入っていること', '並べた項目は、1つずつ同じ検証を受けます。どちらかが空なら失敗します。'],
     ['title だけが空でないこと', ':reward も検証の対象です。並べた項目すべてに presence がかかります。'],
     ['title と reward が同じ値でないこと', 'presence は空かどうかを見るだけで、項目どうしを比べません。']],
    'validates に項目を並べると、どの項目にも同じ規則がかかる。それぞれのエラーは errors に項目ごとに入る。'),
  q('rails-e-15', 'security', 'form_with で作ったフォームには、自動で authenticity_token という隠し項目が入る。何のため？', 'ほかのサイトから勝手に送らせる攻撃（CSRF）を見分けるため',
    [['パスワードを暗号化して送るため', '通信の暗号化は HTTPS の役割です。このトークンは値を暗号化しません。'],
     ['ログイン中の人を覚えておくため', 'ログイン中の人を覚えておくのは session です。'],
     ['入力が空でないかを確かめるため', '入力の中身を確かめるのは、モデルの検証（validates）です。']],
    'Rails は GET 以外の要求で、自分のフォームに入れたトークンと照らし合わせる。ほかのサイトのフォームは正しいトークンを持てないので、はじかれる。'),
  q('rails-e-16', 'authz', 'ログインした人の id を、次の要求（別のページを開いたとき）でも覚えておきたい。Rails で使う入れ物は？', 'session（session[:user_id] など）',
    [['@current_user などのインスタンス変数', 'インスタンス変数は1回の要求が終わると消えます。次の要求には残りません。'],
     ['flash', 'flash は次の1回の要求で使われると消える、メッセージ用の入れ物です。'],
     ['params', 'params は、その要求で送られてきた値だけです。次の要求には引き継がれません。']],
    'session は複数の要求にまたがって値を覚えておく入れ物で、既定ではブラウザの Cookie に暗号化して保存される。Rails 8 の認証ジェネレータは、Session モデルの id を署名付き Cookie に入れる形で同じことをする。'),
  q('rails-e-17', 'security', 'ログイン画面から送られた値が、サーバのログに password: "[FILTERED]" と出ていた。なぜ？', 'パスワードなどの値をログに残さないよう、設定で隠しているから',
    [['パスワードが空のまま送られたから', '空なら空の値が記録されます。[FILTERED] は値を隠した印です。'],
     ['ブラウザが送る前にパスワードを消したから', 'パスワードはサーバに届いています。ログに書くときだけ隠されます。'],
     ['データベースに保存できなかったから', '保存の成否とは関係ありません。ログへの書き方の設定です。']],
    'config/initializers/filter_parameter_logging.rb の filter_parameters に書いた名前（:passw、:secret、:token など）を含む値は、ログで [FILTERED] に置き換わる。'),
  q('rails-e-18', 'security', '外部の決済サービスの API キーを使う。Git に入れても中身が読めない形で、Rails 標準の仕組みに保存する場所は？', 'config/credentials.yml.enc（bin/rails credentials:edit で編集する）',
    [['config/routes.rb に定数として書く', 'ルートのファイルは誰でも読める平文で、Git の履歴にもキーが残ります。'],
     ['app/models/payment.rb に直接書く', 'コードに直接書くと、リポジトリを見た人にキーが知られてしまいます。'],
     ['db/seeds.rb に書く', 'seeds.rb は初期データを入れるためのファイルで、秘密を隠す仕組みはありません。']],
    'credentials.yml.enc は暗号化されていて、鍵 config/master.key がないと読めない。master.key は Git に入れない。'),
  q('rails-e-19', 'testing', 'Rails アプリの test フォルダにあるテストを実行するコマンドは？', 'bin/rails test',
    [['bin/rails generate test', 'generate はファイルを作るコマンドです。テストは実行しません。'],
     ['bin/rails server', 'server はアプリを起動するコマンドです。テストは動きません。'],
     ['bin/rails console --sandbox', 'その場でコードを試す画面が開くだけです。テストは実行しません。']],
    'bin/rails test で test フォルダのテストがまとめて動く。ブラウザを使う system テストは bin/rails test:system で動かす。'),
  q('rails-e-20', 'testing', 'Quest モデルのテストを書くファイルは、Rails の標準ではどこ？', 'test/models/quest_test.rb',
    [['app/models/quest_test.rb', 'app はアプリ本体のフォルダです。テストは test フォルダに置きます。'],
     ['test/fixtures/quests.yml', 'fixtures はテストで使う初期データの置き場で、テストそのものは書きません。'],
     ['spec/models/quest_spec.rb', 'spec フォルダは RSpec という別の gem の書き方です。Rails 標準のテストは test フォルダです。']],
    'Rails 標準（Minitest）では、モデルのテストは test/models、コントローラのテストは test/controllers に置く。'),
  q('rails-e-21', 'testing', '開発中の画面で依頼を3件登録した。そのあと bin/rails test でテストが依頼を作ったり消したりした。開発用の3件は？', '変わらない（テストは別のテスト用データベースを使う）',
    [['テストで消した分だけ減る', 'テストは開発用とは別のデータベースで動きます。開発用の行には触れません。'],
     ['テストの前に全部消される', '消されるのはテスト用データベースの中身です。開発用はそのままです。'],
     ['テストで作った依頼が開発用にも増える', 'テストで作った行はテスト用データベースに入り、テストごとに取り消されます。']],
    'config/database.yml には development と test の別々のデータベースがある。テストはテスト用で動き、各テストの変更はトランザクションで取り消される。'),
  q('rails-e-22', 'routing', 'routes.rb に get "about", to: "pages#about" と書いた。GET /about で動くのは？', 'PagesController の about アクション',
    [['AboutController の pages アクション', 'to: は「コントローラ#アクション」の順です。# の前がコントローラです。'],
     ['PagesController の index アクション', 'to: で about アクションを指定しているので、index ではありません。'],
     ['app/views/about.html.erb がコントローラを通らずに表示される', 'ルートは必ずコントローラのアクションへつなぎます。表示されるのは pages/about.html.erb です。']],
    'to: "pages#about" は PagesController の about アクションという意味。何も render しなければ app/views/pages/about.html.erb が表示される。'),
  q('rails-e-23', 'routing', 'routes.rb の resources :quests の1行で、QuestsController のいくつのアクションへのルートができる？', '7つ',
    [['4つ', 'CRUD は4種類ですが、フォーム表示の new・edit と、一覧の index・詳細の show が分かれるので7つです。'],
     ['1つ', 'resources は1行で、決まった名前のルートをまとめて作ります。'],
     ['2つ（GET と POST）', 'PATCH（PUT）や DELETE のルートもでき、GET も一覧・詳細・フォームに分かれます。']],
    'resources は index・show・new・create・edit・update・destroy の7つのアクションへのルートを作る。一部だけにするなら only: を使う。'),
  q('rails-e-24', 'routing', 'resources :quests があるとき、new_quest_path が返すパスは？', '/quests/new',
    [['/quests', '/quests は一覧の quests_path です。'],
     ['/new/quests', 'new はリソース名のあとに付きます。'],
     ['/quests/create', '保存は POST /quests で、パスに create は入りません。']],
    'new_quest_path は登録フォーム（new アクション）へのパス。名前付きルートは bin/rails routes の Prefix 列に _path を付けた名前で呼べる。'),
  q('rails-e-25', 'migrations', '依頼の詳しい説明（何行にもなる長い文章）を入れる列を作る。向いている書き方は？', 't.text :description',
    [['t.string :description', 'string は名前や題名のような短い文字列向けです。長い文章には text を使います。'],
     ['t.integer :description', 'integer は整数の列です。文章は入りません。'],
     ['t.boolean :description', 'boolean は true / false だけを入れる列です。']],
    '短い文字列は string、長い文章は text。どちらも Ruby では文字列として読める。'),
  q('rails-e-26', 'migrations', 'マイグレーションの t.string :title, null: false の「null: false」の意味は？', 'title が空（NULL）の行は、データベースが保存させない',
    [['title の初期値が false になる', '初期値（既定値）を決めるのは default: です。'],
     ['title に 0 を入れられない', 'NULL は「値がない」ことで、0 とは別のものです。'],
     ['title 列をあとで削除できなくなる', '列の削除は別のマイグレーションでできます。null: false は値の有無の決まりです。']],
    'null: false はデータベース側の NOT NULL 制約。モデルの presence 検証と組み合わせると、画面ではエラー表示、データベースでは最後の守りになる。'),
  q('rails-e-27', 'migrations', 'マイグレーションのファイル db/migrate/20261206120000_create_quests.rb の先頭の数字は、何に使われる？', '作った日時で、実行する順番と、実行済みかどうかの記録に使う',
    [['quests テーブルに入れられる行の数', '行の数の上限ではありません。ファイルを作った日時です。'],
     ['quests の id の始まりの番号', 'id は 1 から自動で付きます。ファイル名の数字とは関係ありません。'],
     ['使っている Rails のバージョン', 'バージョンはクラスの ActiveRecord::Migration[7.1] のほうに書かれます。']],
    'Rails はこの数字の順にマイグレーションを実行し、実行したものの数字を schema_migrations テーブルに記録する。db:migrate は記録にないものだけを実行する。'),
  q('rails-e-28', 'http-semantics', '状態コードが400番台（400〜499）のとき、表しているのは？', '送られた要求の側に問題がある（ページがない・権限がないなど）',
    [['要求が成功した', '成功は200番台（200 OK、201 Created など）です。'],
     ['別の URL へ移るように伝えている', '移動（リダイレクト）は300番台です。'],
     ['サーバ側のコードで想定外の不具合が起きた', 'サーバ側の不具合は500番台です。']],
    '2xx は成功、3xx は移動、4xx は要求側の問題（404 Not Found、403 Forbidden、422 など）、5xx はサーバ側の問題。'),
  q('rails-e-29', 'http-semantics', 'コントローラで redirect_to quests_path を実行した。ブラウザとのやりとりは？', '302 と移動先を返し、ブラウザが続けて GET /quests を送る',
    [['サーバの中で一覧のテンプレートを表示し、200 を返す', 'それは render に近い動きです。redirect_to はブラウザに「別の URL を開き直して」と伝えます。'],
     ['404 を返す', '404 はページが見つからないときの状態コードです。'],
     ['ブラウザが、直前と同じ POST をもう一度送る', 'リダイレクトのあと、ブラウザは移動先を GET で開きます。']],
    'redirect_to は既定で 302 Found と移動先（Location）を返す。ブラウザはそれを受けて、新しい要求を送り直す。'),
  q('rails-e-30', 'project-cli', 'Gemfile に gem "kaminari" を1行書き足した。その gem を入れるために実行するコマンドは？', 'bundle install',
    [['bin/rails db:migrate', 'マイグレーションをデータベースに反映するコマンドです。gem は入りません。'],
     ['bin/rails generate gem kaminari', 'generate はアプリの中にファイルを作るコマンドで、gem を入れる働きはありません。'],
     ['bin/rails server', 'サーバを起動しても gem は入りません。入っていない gem があると起動に失敗します。']],
    'Gemfile に書いた gem は bundle install で入り、入った版が Gemfile.lock に記録される。'),

  // ---- 穴埋め選択 ----
  fc('rails-e-31', 'views', '依頼を1件ずつ繰り返して表示する。each の行そのものは、画面に何も出さない。①に入るのは？',
`<h1>依頼の一覧</h1>

<ul>
  【①】 @quests.each do |quest| %>
    <li>
      <%= quest.title %>
      （報酬 <%= quest.reward %> ゴールド）
    </li>
  <% end %>
</ul>

<p>依頼は全部で <%= @quests.size %> 件</p>`, 'app/views/quests/index.html.erb', '<%',
    [['<%=', '<%= は結果を画面に出します。each の結果（依頼の集まり）まで、一覧のあとに文字として出てしまいます。'],
     ['<%#', '<%# はコメントです。each の行が実行されず、残った <% end %> と対応が取れなくなります。'],
     ['<%==', '<%== はエスケープせずに出すので、each の結果（集まり）が文字として出てしまいます。']],
    '<% %> は Ruby を実行するだけで、画面には出さない。each・if・end の行は <% %>、表示したい値は <%= %> で書く。'),
  fc('rails-e-32', 'views', '依頼ごとに、詳細ページ（GET /quests/:id）へのリンクを出す。①に入るのは？',
`<h1>依頼の一覧</h1>

<% @quests.each do |quest| %>
  <div class="quest">
    <h2><%= quest.title %></h2>
    <p>報酬：<%= quest.reward %> ゴールド</p>
    <%= 【①】 "詳しく見る", quest_path(quest) %>
  </div>
<% end %>

<p>掲示板は毎朝、ギルドの係が貼り替えます。</p>`, 'app/views/quests/index.html.erb', 'link_to',
    [['button_to', 'button_to は POST で送るボタン付きのフォームを作ります。POST /quests/:id のルートはないので、詳細は開けません。'],
     ['redirect_to', 'redirect_to はコントローラで使う、別の URL へ移す命令です。ビューでリンクは作りません。'],
     ['render', 'render はテンプレートを読み込んで表示するもので、リンクは作りません。']],
    'link_to "文字", パス は <a href="パス">文字</a> を作る。リンクを押すとブラウザが GET で開く。'),
  fc('rails-e-33', 'views', '検証に失敗したときだけ、エラーの一覧を枠で囲んで出す。①に入るのは？',
`<%= form_with model: quest do |form| %>
  <% if quest.errors.【①】 %>
    <div class="error">
      <p>入力に誤りがあります：</p>
      <ul>
        <% quest.errors.full_messages.each do |message| %>
          <li><%= message %></li>
        <% end %>
      </ul>
    </div>
  <% end %>

  <%= form.label :title, "依頼の題名" %>
  <%= form.text_field :title %>

  <%= form.submit "登録する" %>
<% end %>`, 'app/views/quests/_form.html.erb', 'any?',
    [['empty?', 'empty? はエラーがないときに true です。逆に、入力に誤りがないときだけ枠が出てしまいます。'],
     ['nil?', 'errors はエラーがなくても空の入れ物として存在し、nil にはなりません。枠が一度も出ません。'],
     ['valid?', 'valid? はモデル（quest.valid?）のメソッドです。errors に対しては呼べません。']],
    'errors.any? はエラーが1つ以上あれば true。検証に失敗して render :new で表示し直したときだけ、枠とメッセージが出る。'),
  fc('rails-e-34', 'views', '部分テンプレート _form.html.erb の中身を、この画面に差し込む。①に入るのは？',
`<h1>新しい依頼を出す</h1>

<p>
  依頼の題名と、払える報酬を書いてください。
  ギルドの係が確かめてから掲示板に貼り出します。
</p>

<%= 【①】 "form", quest: @quest %>

<p>
  <%= link_to "依頼の一覧へ戻る", quests_path %>
</p>`, 'app/views/quests/new.html.erb', 'render',
    [['link_to', 'link_to は "form" という文字のリンクを作るだけで、テンプレートは読み込みません。'],
     ['yield', 'yield はレイアウトで、各ページの中身を入れる位置に書くものです。部分テンプレートは読み込みません。'],
     ['redirect_to', 'redirect_to はコントローラで別の URL へ移す命令です。ビューでテンプレートは読み込みません。']],
    'render "form" は同じフォルダの _form.html.erb を読み込む。quest: @quest と書くと、部分テンプレートの中で quest という名前で使える。'),
  fc('rails-e-35', 'routing', 'コメントの7つのルートを1行で作る。①に入るのは？',
`Rails.application.routes.draw do
  # 依頼の一覧・詳細・登録・編集・削除のルートをまとめて作る
  # GET    /quests      → index
  # GET    /quests/:id  → show
  # POST   /quests      → create
  # PATCH  /quests/:id  → update
  # DELETE /quests/:id  → destroy
  # （ほかに new と edit のフォーム表示も含めて7つ）
  【①】 :quests

  root "quests#index"
end`, 'config/routes.rb', 'resources',
    [['resource', '単数の resource は「1つしかないもの」用です。一覧の index も、:id の入ったパスも作りません。'],
     ['get', 'get は1つの GET ルートを書くメソッドです。POST・PATCH・DELETE のルートはできません。'],
     ['namespace', 'namespace は URL の前に /quests/ を付けてルートをまとめる入れ物で、アクションへのルートは作りません。ブロックなしで書くとエラーになります。']],
    'resources :quests は7つのアクションへのルートと、quests_path・quest_path などの名前付きルートをまとめて作る。'),
  fc('rails-e-36', 'routing', 'routes.rb に resources :quests がある。詳細ページから、一覧（GET /quests）へ戻るリンクを作る。①に入るのは？',
`<h1><%= @quest.title %></h1>

<p>報酬：<%= @quest.reward %> ゴールド</p>
<p>期限：<%= @quest.deadline %></p>

<p>
  <%= link_to "この依頼を直す", edit_quest_path(@quest) %>
</p>

<p>
  <%= link_to "依頼の一覧へ戻る", 【①】 %>
</p>`, 'app/views/quests/show.html.erb', 'quests_path',
    [['quest_path', '単数の quest_path は1件の詳細（/quests/:id）へのパスです。一覧には戻りません。'],
     ['new_quest_path', 'new_quest_path は登録フォーム（/quests/new）へのパスです。'],
     ['"quests#index"', '「コントローラ#アクション」の文字列は routes.rb の to: で使う書き方です。link_to に渡すと、その文字列がそのままリンク先になります。']],
    '一覧は複数形の quests_path（/quests）、1件は単数形の quest_path(quest)（/quests/:id）。'),
  fc('rails-e-37', 'mvc-roles', 'show・edit・destroy の各アクションの前に、URL の id から依頼を探す set_quest を呼ぶ。①に入るのは？',
`class QuestsController < ApplicationController
  【①】 :set_quest, only: %i[ show edit destroy ]

  def show
  end

  def edit
  end

  def destroy
    @quest.destroy
    redirect_to quests_path, status: :see_other
  end

  private

  def set_quest
    @quest = Quest.find(params[:id])
  end
end`, 'app/controllers/quests_controller.rb', 'before_action',
    [['after_action', 'after_action はアクションのあとに動きます。show の中では、まだ @quest が用意されていません。'],
     ['skip_before_action', 'skip_before_action は登録済みの before_action を外す指定です。set_quest はまだ登録されていないので、外そうとした時点でエラーになります。'],
     ['helper_method', 'helper_method はコントローラのメソッドをビューから呼べるようにするだけで、アクションの前に自動では呼びません。']],
    'before_action はアクションの前に指定したメソッドを呼ぶ。同じ準備を各アクションに書かずに1か所にまとめられ、only: で対象のアクションを絞れる。'),
  fc('rails-e-38', 'data-create', '保存に成功したら、登録した依頼の詳細ページへ移る。①に入るのは？',
`class QuestsController < ApplicationController
  def new
    @quest = Quest.new
  end

  def create
    @quest = Quest.new(quest_params)

    if @quest.save
      【①】 @quest, notice: "依頼を登録しました"
    else
      render :new, status: :unprocessable_entity
    end
  end

  private

  def quest_params
    params.require(:quest).permit(:title, :reward)
  end
end`, 'app/controllers/quests_controller.rb', 'redirect_to',
    [['render', 'render は移動せずにテンプレートを表示します。URL は POST /quests のままで、詳細ページへは移りません。'],
     ['link_to', 'link_to はビューでリンクを作るヘルパーです。コントローラから別のページへは移せません。'],
     ['head', 'head は本文のない応答と状態コードだけを返すものです。依頼を渡しても詳細ページへは移りません。']],
    'redirect_to @quest で、ブラウザは詳細ページ GET /quests/:id（show）を開き直す。保存に成功したら redirect_to、失敗したら render :new で入力を見せ直す。'),
  fc('rails-e-39', 'data-read', 'GET /quests/5 を開いたとき、URL の 5 を取り出して依頼を探す。①に入るのは？',
`class QuestsController < ApplicationController
  # GET /quests
  def index
    @quests = Quest.order(:id)
  end

  # GET /quests/:id
  # URL の :id の部分（たとえば 5）を使って1件を探す
  def show
    @quest = Quest.find(【①】[:id])
  end
end`, 'app/controllers/quests_controller.rb', 'params',
    [['session', 'session はログイン中の人などを、要求をまたいで覚えておく入れ物です。URL の :id は入っていません。'],
     ['flash', 'flash は次の画面に出すメッセージの入れ物です。URL の :id は入っていません。'],
     ['cookies', 'cookies はブラウザに保存された値です。URL の :id は入っていません。']],
    'params には URL の :id、?q= のような値、フォームから送られた値が入る。find は id で1件を探し、なければ例外になって 404 の画面が出る。'),
  fc('rails-e-40', 'relations', '村人は依頼をいくつでも出せる。rio.quests で、Rio が出した依頼の集まりを取りたい。①に入るのは？',
`# app/models/villager.rb
class Villager < ApplicationRecord
  【①】 :quests

  validates :name, presence: true
end

# app/models/quest.rb
class Quest < ApplicationRecord
  # quests テーブルに villager_id 列がある
  belongs_to :villager
end`, 'app/models/villager.rb と quest.rb', 'has_many',
    [['belongs_to', 'belongs_to は外部キーを自分が持つ側に書きます。villagers テーブルに依頼を指す列はありません。'],
     ['has_one', 'has_one は相手を1件だけたどる関連です。いくつでも出せる依頼には合いません。'],
     ['references', 'references はマイグレーションで外部キーの列を作るときの書き方です。モデルの関連は作りません。']],
    '1人の村人が複数の依頼を持つので、村人側は has_many :quests（複数形）、外部キー villager_id を持つ依頼側は belongs_to :villager（単数形）。'),
  fc('rails-e-41', 'validation', '題名が空の依頼は保存させない。①に入るのは？',
`class Quest < ApplicationRecord
  belongs_to :villager

  # 題名が空の依頼は、掲示板に貼り出せない
  validates :title, 【①】: true

  # 報酬は0以上の整数
  validates :reward, numericality: { only_integer: true, greater_than_or_equal_to: 0 }
end

# Quest.new(title: "", reward: 10, villager: rio).save
# => false（題名が空なので保存されない）`, 'app/models/quest.rb', 'presence',
    [['uniqueness', 'uniqueness はほかの依頼と同じ題名を禁じる検証です。空の題名でも、ほかに空の題名がなければ通ります。'],
     ['confirmation', 'confirmation は確認用の欄（title_confirmation）と一致するかを見る検証で、空かどうかは確かめません。'],
     ['required', 'required という検証はありません。Unknown validator のエラーになります。']],
    'presence: true は値が空（nil・""・空白だけ）なら検証に失敗させる。失敗すると save は false を返し、errors にメッセージが入る。'),
  fc('rails-e-42', 'migrations', 'まだない quests テーブルを新しく作るマイグレーション。①に入るのは？',
`class CreateQuests < ActiveRecord::Migration[7.1]
  def change
    【①】 :quests do |t|
      t.string :title, null: false
      t.text :description
      t.integer :reward, default: 0
      t.references :villager, null: false, foreign_key: true

      t.timestamps
    end
  end
end`, 'db/migrate/20261206120000_create_quests.rb', 'create_table',
    [['change_table', 'change_table はすでにあるテーブルの列を変えるものです。quests はまだないのでエラーになります。'],
     ['add_column', 'add_column は既存のテーブルに列を1つ足す書き方で、ブロックで列をまとめて作りません。'],
     ['drop_table', 'drop_table はテーブルを消すメソッドです。新しく作りません。']],
    'create_table のブロックで列を並べると、テーブルを作る。id 列は自動で付き、t.timestamps で created_at と updated_at が付く。'),
  fc('rails-e-43', 'security', 'フォームから受け取ってよい項目を title と reward だけにする。①に入るのは？',
`class QuestsController < ApplicationController
  def create
    @quest = Quest.new(quest_params)

    if @quest.save
      redirect_to @quest
    else
      render :new, status: :unprocessable_entity
    end
  end

  private

  # フォームから受け取ってよい項目は title と reward だけ
  def quest_params
    params.require(:quest).【①】(:title, :reward)
  end
end`, 'app/controllers/quests_controller.rb', 'permit',
    [['require', 'require は1つの名前（か名前の配列）を受け取り、その中身を取り出すものです。このように2つの名前を並べると、引数の数が合わないエラーになります。項目の許可もしません。'],
     ['slice', 'slice は項目を選び出すだけで「許可済み」の印が付きません。Quest.new に渡すと ForbiddenAttributesError になります。'],
     ['fetch', 'fetch は1つの項目の値を取り出すもので、2つ目の引数は見つからないときの代わりの値です。許可はしません。']],
    'Strong Parameters：require(:quest) で quest の中身を取り出し、permit で受け取ってよい項目だけを残す。送られてきた is_admin のような項目は捨てられる。Rails 8 では params.expect(quest: [:title, :reward]) とも書ける。'),
  fc('rails-e-44', 'authz', 'パスワードをハッシュにして password_digest 列に保存し、authenticate で照合できるようにする。①に入るのは？',
`class User < ApplicationRecord
  # パスワードはそのまま保存しない
  # （Gemfile に gem "bcrypt" が必要）
  【①】

  has_many :quests

  validates :email_address, presence: true, uniqueness: true
end

# user = User.find_by(email_address: "rio@example.com")
# user.authenticate("合言葉")  # 合っていれば user、違えば false`, 'app/models/user.rb', 'has_secure_password',
    [['attr_accessor :password', '値を一時的に持てるだけです。ハッシュにして保存することも、authenticate もできません。'],
     ['validates :password, presence: true', '入力があるかを確かめる検証だけです。ハッシュ化も照合もしません。'],
     ['has_one :password', 'has_one は別のモデル（Password）との関連です。パスワードを扱う仕組みではありません。']],
    'has_secure_password は password= で受け取った値を BCrypt でハッシュにして password_digest 列へ入れ、authenticate で照合できるようにする。元のパスワードは保存されない。Rails 8 の認証ジェネレータが作る User モデルにも書かれている。'),
  fc('rails-e-45', 'testing', '依頼の一覧が正しく表示された（200 OK）ことを確かめる。①に入るのは？',
`require "test_helper"

# 依頼の画面のテスト（bin/rails test で実行する）
class QuestsControllerTest < ActionDispatch::IntegrationTest
  test "依頼の一覧が正しく表示される" do
    get quests_url

    assert_response 【①】
    assert_select "h1", "依頼の一覧"
  end
end`, 'test/controllers/quests_controller_test.rb', ':success',
    [[':redirect', ':redirect は300番台（別の URL へ移る応答）を確かめます。一覧の表示は 200 です。'],
     [':not_found', ':not_found は 404 を確かめます。一覧が表示できなかったことを確かめてしまいます。'],
     [':created', ':created は 201（新しく作った）だけに一致します。一覧の表示は 200 OK なので失敗します。']],
    'assert_response :success は状態コードが200番台なら通る。続く assert_select で、画面に「依頼の一覧」の見出しがあることも確かめている。'),
  fc('rails-e-46', 'testing', '題名が空の依頼は検証を通らないことを確かめる。①に入るのは？',
`require "test_helper"

class QuestTest < ActiveSupport::TestCase
  test "題名が空の依頼は、検証を通らない" do
    quest = Quest.new(title: "", reward: 10)

    assert_not quest.【①】
    assert quest.errors[:title].any?
  end
end`, 'test/models/quest_test.rb', 'valid?',
    [['persisted?', 'persisted? は保存済みかどうかです。新しい依頼は検証と関係なく false なので確かめたことにならず、検証も動かないので次の行が失敗します。'],
     ['save!', 'save! は検証に失敗すると例外を起こします。assert_not に届く前にテストがエラーになります。'],
     ['errors', 'errors はエラーの入れ物そのもので、空でも nil や false にはなりません。assert_not が失敗します。']],
    'valid? は検証を実行して true / false を返し、失敗した理由を errors に入れる。assert_not は値が false（か nil）なら通る。'),
  fc('rails-e-47', 'data-read', '受付中（status が "open"）の依頼を、すべて一覧に出す。①に入るのは？',
`# app/controllers/quests_controller.rb
class QuestsController < ApplicationController
  def index
    @quests = Quest.【①】(status: "open")
  end
end

<!-- app/views/quests/index.html.erb -->
<% @quests.each do |quest| %>
  <p><%= quest.title %></p>
<% end %>`, 'QuestsController と一覧のビュー', 'where',
    [['find_by', 'find_by は条件に合う最初の1件だけを返します。1件の依頼に each はないので、一覧になりません。'],
     ['find', 'find は id で探すメソッドです。status のような条件では探せません。'],
     ['order', 'order は並べ替えです。"open" は並べる向き（asc / desc）ではないのでエラーになります。']],
    'where は条件に合う依頼すべてを集まりで返す（0件なら空の集まり）。each で1件ずつ表示できる。'),
  fc('rails-e-48', 'data-delete', '村人を1人消す。dependent: :destroy の設定どおり、その村人の依頼も一緒に消したい。①に入るのは？',
`# app/models/villager.rb
class Villager < ApplicationRecord
  has_many :quests, dependent: :destroy
end

# app/controllers/villagers_controller.rb
class VillagersController < ApplicationController
  def destroy
    @villager = Villager.find(params[:id])
    @villager.【①】

    redirect_to villagers_path, status: :see_other
  end
end`, 'app/models/villager.rb と villagers_controller.rb', 'destroy',
    [['delete', 'delete は SQL で村人の行を消すだけで、dependent: :destroy もコールバックも動きません。依頼は消えずに残ります（外部キー制約があれば、データベースのエラーで村人も消せません）。'],
     ['destroy_all', 'destroy_all は集まりに使うメソッドです。1人の村人には呼べません。'],
     ['remove', 'Active Record のモデルに remove というメソッドはありません。']],
    'destroy はコールバックと dependent の設定を動かしてから消す。dependent: :destroy なら、村人の依頼も1件ずつ destroy される。'),
  fc('rails-e-49', 'http-semantics', '依頼をキーワードで探すフォーム。検索はデータを変えないので、URL に ?q=薬草 が残る形で送りたい。①に入るのは？',
`<h1>依頼をさがす</h1>

<%= form_with url: quests_path, method: :【①】 do |form| %>
  <%= form.label :q, "キーワード" %>
  <%= form.search_field :q %>
  <%= form.submit "さがす" %>
<% end %>

<% @quests.each do |quest| %>
  <p><%= quest.title %></p>
<% end %>`, 'app/views/quests/index.html.erb', 'get',
    [['post', 'POST /quests は create に届きます。検索ではなく、依頼の登録になってしまいます。'],
     ['patch', 'PATCH は保存済みのものを書き換えるメソッドです。/quests への PATCH のルートもありません。'],
     ['delete', 'DELETE は削除のメソッドです。検索には使いません。']],
    '読み取りだけの検索は GET で送る。値が URL（/quests?q=薬草）に残るので、ブックマークや共有ができる。GET では authenticity_token も付かない。'),
  fc('rails-e-50', 'model-basics', 'ファイル app/models/quest_board.rb で、テーブル quest_boards を扱うモデルを作る。①に入るクラス名は？',
`# テーブル quest_boards（ギルドの掲示板）を扱うモデル
class 【①】 < ApplicationRecord
  has_many :quests

  validates :name, presence: true
  validates :location, presence: true

  def open_quests_count
    quests.where(status: "open").count
  end
end`, 'app/models/quest_board.rb', 'QuestBoard',
    [['QuestBoards', 'モデルのクラス名は単数形です。複数形はテーブル名（quest_boards）のほうです。'],
     ['Quest_board', 'クラス名はアンダースコアでつながず、単語の頭を大文字にします。quest_board.rb から探されるのは QuestBoard です。'],
     ['Questboard', 'Questboard なら、ファイル名は questboard.rb、テーブル名は questboards になります。']],
    'クラス名は単語の頭を大文字にした単数形（QuestBoard）、ファイル名は小文字とアンダースコア（quest_board.rb）、テーブル名は複数形（quest_boards）。'),
];

export const beginnerMoreReasons: Record<string, Record<string, string>> = reasons;
export const beginnerMoreGenres: Record<string, string> = genres;
