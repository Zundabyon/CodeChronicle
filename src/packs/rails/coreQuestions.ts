import type { Question } from '../../content';

// Ruby on Rails の最小パック（docs/architecture/language-packs.md）。Rails 7 以降の書き方。
// 物語のボス戦に必要な概念はまだそろっていないので、通常の戦闘と復習だけで使う。
type Wrong = [option: string, reason: string];
let ordinal = 0;
const reasons: Record<string, Record<string, string>> = {};
const q = (
  id: string, difficulty: Question['difficulty'], prompt: string, correct: string, wrongs: [Wrong, Wrong, Wrong],
  explanation: string, code?: string, filename?: string,
): Question => {
  const options = [correct, ...wrongs.map(([option]) => option)];
  const answer = ordinal++ % 4;
  options.splice(answer, 0, options.shift()!);
  reasons[id] = Object.fromEntries(wrongs);
  return {
    id, difficulty, topic: 'rails', kind: 'choice', prompt, options: options as [string, string, string, string],
    answer, reveal: correct, explanation, ...(code ? { code, filename: filename ?? 'Rails' } : {}),
  };
};

export const coreQuestions: Question[] = [
  q('rails-b-1', 'beginner', 'Railsで、新しいアプリ「blog」の雛形を作るコマンドは？', 'rails new blog',
    [['rails generate app blog', 'generate はアプリの中にモデルやコントローラを作るコマンドです。アプリそのものを作るのは new です。'],
     ['bundle new blog', 'bundle はGemの管理に使います。アプリの雛形は作りません。'],
     ['rails server blog', 'server は作ったアプリを起動するコマンドです。']],
    'rails new でアプリの雛形（フォルダ・設定・Gemfile）ができる。'),
  q('rails-b-2', 'beginner', 'Rails のモデル Book は、ふつうどのテーブルを扱う？', 'books',
    [['Book', 'テーブル名は小文字の複数形が決まりです。'],
     ['book', '単数形ではなく複数形です。'],
     ['book_table', '名前に _table は付けません。']],
    'Railsは「名前の決まり」で、モデル Book とテーブル books を結びつける。'),
  q('rails-b-3', 'beginner', 'routes.rb に resources :books と書いた。GET /books で呼ばれるアクションは？', 'index',
    [['show', 'show は番号付きの GET /books/:id、1件の詳細です。'],
     ['list', 'Rails の決まったアクション名に list はありません。一覧は index です。'],
     ['new', 'new は GET /books/new、登録フォームの表示です。']],
    '番号なしの GET は一覧の index、番号付きの GET は1件の show。'),
  q('rails-b-4', 'beginner', '作ったRailsアプリを、手元で起動して確かめるコマンドは？', 'bin/rails server',
    [['bin/rails start', 'start というコマンドはありません。'],
     ['bin/rails new', 'new は新しいアプリの雛形を作るコマンドです。'],
     ['bin/rails routes', 'routes はルートの一覧を表示するだけで、起動はしません。']],
    'bin/rails server（短く bin/rails s）で開発用のサーバが起動する。'),

  q('rails-i-1', 'intermediate', 'Rails の create アクションの役割は？', 'フォームから送られた入力を受け取り、検証して保存する',
    [['登録フォームを表示する', 'フォームの表示は new の役割です。名前が似ていても create は保存側です。'],
     ['一覧を表示する', '一覧は index の役割です。'],
     ['編集フォームを表示する', '編集フォームは edit の役割です。']],
    'Rails では new がフォーム表示、create が保存。Laravel の create（フォーム表示）とは名前の意味が逆になるので注意。',
    undefined),
  q('rails-i-2', 'intermediate', 'Author has_many :books のとき、Book モデルに書く関連は？', 'belongs_to :author',
    [['has_many :authors', '1冊の本の著者は1人です。多側の Book から1側をたどるのは belongs_to です。'],
     ['has_one :author', 'has_one は1側から相手を1件たどるときに使います。外部キーを持つ側は belongs_to です。'],
     ['belongs_to :authors', 'たどる相手は1人なので、単数形の author にします。']],
    '外部キー author_id を持つ子（books）から親をたどるのが belongs_to。',
    "class Author < ApplicationRecord\n  has_many :books\nend\n\nclass Book < ApplicationRecord\n  ???\nend", 'app/models/book.rb'),
  q('rails-i-3', 'intermediate', 'PATCH /books/5 を受けて、本の内容を書き換えるアクションは？', 'update',
    [['edit', 'edit は編集フォームを表示するだけで、書き換えはしません。'],
     ['create', 'create は新しい1件を保存するアクションです。'],
     ['save', 'save はモデルのメソッドで、ルートのアクション名ではありません。']],
    '編集フォームの表示が edit、送られた変更を保存するのが update。'),
  q('rails-i-4', 'intermediate', 'フォームの値を安全に受け取るとき、コントローラで使う書き方は？', 'params.require(:book).permit(:title, :body)',
    [['params[:book]', 'そのまま Book.new に渡すと、許可していない項目まで入るのを防ぐため ForbiddenAttributesError になります。'],
     ['params.permit!', '全項目を無条件に許可するので、書き換えられたくない項目まで受け取ってしまいます。'],
     ['Book.new(request.body)', 'リクエストの中身をそのまま渡すと、項目の絞り込みができません。']],
    'Strong Parameters：require で対象を決め、permit で受け取ってよい項目だけを残す。',
    "def book_params\n  ???\nend", 'app/controllers/books_controller.rb'),

  q('rails-a-1', 'advanced', '一覧で本ごとに著者名を表示すると、問い合わせが本の数だけ増えた。まとめて先に読み込む書き方は？', 'Book.includes(:author)',
    [['Book.all', 'all は本だけを読み、著者は1冊ごとに読みに行くので、問い合わせが増えたままです。'],
     ['Book.order(:author_id)', '並び順を変えるだけで、著者の読み込み方は変わりません。'],
     ['Book.select(:author_id)', '取り出す列を絞るだけで、著者はやはり1冊ずつ読みに行きます。']],
    'includes で関連を先に読み込めば、本の数に関係なく問い合わせの回数が一定になる（N+1 を防ぐ）。',
    "@books = ???\n# view\n<% @books.each do |book| %>\n  <%= book.author.name %>\n<% end %>", 'app/controllers/books_controller.rb'),
  q('rails-a-2', 'advanced', '保存の検証に失敗した。入力フォームを、エラーを付けて表示し直す書き方は？（Rails 7）', 'render :new, status: :unprocessable_entity',
    [['redirect_to new_book_path', 'リダイレクトすると入力とエラーが消えます。表示し直すのは render です。'],
     ['render :new', 'Rails 7 の Turbo では、失敗を示す状態コードがないと画面が更新されません。status: :unprocessable_entity を付けます。'],
     ['head :ok', '本文のない成功を返すだけで、フォームは表示されません。']],
    '失敗したら render でフォームを出し直し、422 を返す。成功したら redirect_to で別の画面へ移る。',
    "if @book.save\n  redirect_to @book\nelse\n  ???\nend", 'app/controllers/books_controller.rb'),
  q('rails-a-3', 'advanced', '本を削除したあと、一覧へ戻す書き方は？（Rails 7 の雛形と同じ形）', 'redirect_to books_path, status: :see_other',
    [['redirect_to book_path(@book)', '消した本の詳細へ移ろうとすると、見つからずにエラーになります。'],
     ['render :index', '一覧を表示するには、一覧のデータを読み直す必要があります。削除のあとはリダイレクトします。'],
     ['redirect_to books_path', 'Turbo で DELETE のあとにリダイレクトするときは、303（:see_other）を付けないと、移動先へも DELETE が送られることがあります。']],
    'destroy のあとは 303 See Other で一覧へリダイレクトする。',
    "def destroy\n  @book.destroy\n  ???\nend", 'app/controllers/books_controller.rb'),
  q('rails-a-4', 'advanced', 'ログイン済みの人が、他人の本を消そうとした。Rails で返すのにふさわしい状態コードは？', '403 Forbidden（head :forbidden）',
    [['401 Unauthorized（head :unauthorized）', '相手はログイン済みで、誰かは分かっています。分かったうえで許さないのは 403 です。'],
     ['404 Not Found（head :not_found）', '本は存在します。（存在自体を隠したい場合を除き）権限がないことは 403 で伝えます。'],
     ['200 OK（head :ok）', '200 は成功です。消してはいけないものを消したことになってしまいます。']],
    '401 は誰か分からない、403 は分かったうえで許さない。どの言語でも同じ HTTP の決まり。'),
];

export const coreReasons: Record<string, Record<string, string>> = reasons;
