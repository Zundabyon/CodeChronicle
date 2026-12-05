import type { Difficulty, Question } from '../../content';

const choice = (
  id: string, difficulty: Difficulty, topic: Question['topic'], prompt: string,
  options: [string, string, string, string], answer: number, explanation: string,
  extra: Partial<Question> = {},
  slotOverride?: number,
): Question => {
  const slot = slotOverride ?? [...id].reduce((value, character) => (value * 31 + character.charCodeAt(0)) >>> 0, 7) % 4;
  const shuffled: [string, string, string, string] = [...options];
  [shuffled[answer], shuffled[slot]] = [shuffled[slot], shuffled[answer]];
  return { id, difficulty, topic, kind: 'choice', prompt, options: shuffled, answer: slot, reveal: shuffled[slot], explanation, ...extra };
};

const cli = (
  id: string, difficulty: Difficulty, prompt: string, accepted: string[], explanation: string,
): Question => ({ id, difficulty, topic: 'laravel', kind: 'cli', prompt, accepted, reveal: accepted[0], explanation });
export const moreQuestions: Question[] = [

  // Laravel: MVC と掲示板の CRUD
  choice('l-b-4', 'beginner', 'laravel', 'MVCのViewが主に担当するのは？', ['利用者に見せる画面', 'データベース接続設定だけ', 'URLの名前付けだけ', 'サーバの起動だけ'], 0, 'Viewは表示を担当します。このゲームでは選んだReactまたはVueのページが画面を作ります。'),
  choice('l-b-5', 'beginner', 'laravel', '掲示板のPostモデルが表すものは？', ['投稿のデータとその操作', 'ボタンの色', 'ブラウザのタブ', '通信速度'], 0, 'Eloquentモデルは投稿などのデータを扱う入口です。'),
  choice('l-b-6', 'beginner', 'laravel', '新しい投稿を登録する処理の名前として、リソースコントローラで一般的なのは？', ['store', 'index', 'edit', 'show'], 0, 'storeは新しいリソースを保存する処理です。'),
  choice('l-b-7', 'beginner', 'laravel', '投稿を削除するリクエストに使うHTTPメソッドは通常どれ？', ['DELETE', 'GET', 'HEAD', 'OPTIONS'], 0, '削除操作には通常DELETEを使います。'),

  choice('l-i-4', 'intermediate', 'laravel', '投稿の一覧を返すリソースコントローラのメソッドは？', ['index', 'store', 'destroy', 'update'], 0, 'indexはリソースの一覧表示に対応します。'),
  choice('l-i-5', 'intermediate', 'laravel', '既存の投稿を更新するリソースコントローラのメソッドは？', ['update', 'create', 'index', 'show'], 0, 'updateは既存リソースの変更を保存します。'),
  choice('l-i-6', 'intermediate', 'laravel', '投稿タイトルを必須にしたい。適切なバリデーション規則は？', ["'title' => ['required', 'string']", "'title' => ['nullable']", "'title' => ['sometimes']", "'title' => ['array']"], 0, 'requiredで入力を必須とし、stringで文字列であることを確認します。'),
  choice('l-i-7', 'intermediate', 'laravel', 'この定義で追加されるルートの組み合わせは？', ['投稿の一覧・作成・表示・更新・削除など', 'GETの一覧だけ', 'DELETEだけ', 'ログイン専用ルートだけ'], 0, 'resourceルートはCRUDに必要な一連のルートを登録します。', { code: "Route::resource('posts', PostController::class);" }),

  choice('l-a-4', 'advanced', 'laravel', '投稿とコメントを一覧で表示する際、各投稿ごとの追加クエリを減らす方法は？', ["Post::with('comments')->get()", 'Post::all()の各行でcommentsを取得する', 'CSSを圧縮する', 'フォーム入力を消す'], 0, 'withで関連を先読みすると、投稿ごとの追加クエリを抑えられます。'),
  choice('l-a-5', 'advanced', 'laravel', '投稿者本人だけ編集できるルールを整理するのに適した仕組みは？', ['Policy', 'Migration', 'Seeder', 'ViewのCSS'], 0, 'Policyはモデルに関する認可ルールをまとめられます。'),
  choice('l-a-6', 'advanced', 'laravel', '投稿と監査記録を必ず両方保存したい。片方が失敗したら全体を戻すには？', ['DB::transaction', 'Post::all', 'Route::get', 'view()'], 0, 'トランザクション内の処理が失敗すると、まとめてロールバックできます。'),
  choice('l-a-7', 'advanced', 'laravel', '検証済みの投稿内容だけ保存する際に取り出す値として適切なのは？', ['$request->validated()', '$request->all()を無条件で渡す', '$_GETを直接保存', '画面のDOMを読む'], 0, 'Form Requestのvalidated()で検証済みデータを取得できます。'),

  // 石版のボス戦だけで出すCLI問題
  cli('l-b-cli-4', 'beginner', 'Postモデルを作成するArtisanコマンドを入力せよ。', ['php artisan make:model Post', 'artisan make:model Post'], 'make:modelでEloquentモデルを作成します。'),
  cli('l-b-cli-5', 'beginner', 'Postモデルと、そのテーブル用マイグレーションを同時に作るコマンドを入力せよ。', ['php artisan make:model Post -m', 'artisan make:model Post -m', 'php artisan make:model Post --migration', 'artisan make:model Post --migration'], '-m（--migration）でモデルとマイグレーションを一緒に作れます。'),
  cli('l-b-cli-6', 'beginner', '未実行のマイグレーションをデータベースへ適用するコマンドを入力せよ。', ['php artisan migrate', 'artisan migrate'], 'migrateで未実行のマイグレーションを適用します。'),

  cli('l-i-cli-4', 'intermediate', 'PostControllerをリソースコントローラとして作成するコマンドを入力せよ。', ['php artisan make:controller PostController --resource', 'artisan make:controller PostController --resource', 'php artisan make:controller PostController -r', 'artisan make:controller PostController -r'], '--resourceでCRUD用のメソッドを持つコントローラを作れます。'),
  cli('l-i-cli-5', 'intermediate', 'PostSeederを作成するArtisanコマンドを入力せよ。', ['php artisan make:seeder PostSeeder', 'artisan make:seeder PostSeeder'], 'make:seederで開発用データを投入するクラスを作れます。'),
  cli('l-i-cli-6', 'intermediate', 'PostSeederだけを実行するArtisanコマンドを入力せよ。', ['php artisan db:seed --class=PostSeeder', 'artisan db:seed --class=PostSeeder'], '--classを指定すると、選んだSeederだけを実行できます。'),

  cli('l-a-cli-4', 'advanced', 'Postモデル用のPostPolicyを作成するArtisanコマンドを入力せよ。', ['php artisan make:policy PostPolicy --model=Post', 'artisan make:policy PostPolicy --model=Post'], '--modelを指定すると、Postに対応するPolicyの雛形を作れます。'),
  cli('l-a-cli-5', 'advanced', 'PostFactoryをPostモデルに対応させて作成するコマンドを入力せよ。', ['php artisan make:factory PostFactory --model=Post', 'artisan make:factory PostFactory --model=Post'], 'Factoryはテストや開発用の投稿データを生成するのに使えます。'),
  cli('l-a-cli-6', 'advanced', 'Laravelのテストを実行するArtisanコマンドを入力せよ。', ['php artisan test', 'artisan test'], 'testでLaravelのテストスイートを実行できます。'),

  choice('l-b-8', 'beginner', 'laravel', '投稿1件の詳細を表示するリソースコントローラのメソッドは？', ['show', 'index', 'store', 'destroy'], 0, 'showは指定した1件のリソースを表示する処理です。'),
  choice('l-b-9', 'beginner', 'laravel', '投稿を登録するテーブルにtitle列を追加する場所は？', ['マイグレーション', 'CSS', 'Reactのkey', 'ブラウザの履歴'], 0, 'マイグレーションでテーブルの列を定義します。'),
  choice('l-i-8', 'intermediate', 'laravel', '投稿を1ページ10件ずつ取得するEloquentの呼び出しは？', ['Post::paginate(10)', 'Post::all(10)', 'Post::destroy(10)', 'Post::create(10)'], 0, 'paginate(10)で投稿をページに分けて取得できます。'),
  choice('l-i-9', 'intermediate', 'laravel', '投稿タイトルを100文字以内の文字列にしたい。適切な検証規則は？', ["['required', 'string', 'max:100']", "['required', 'array', 'max:100']", "['nullable', 'string']", "['integer', 'min:100']"], 0, 'requiredで必須、stringで文字列、max:100で最大100文字を指定します。', {}, 3),
  choice('l-a-8', 'advanced', 'laravel', '投稿一覧に各投稿のコメント数だけ追加して取得するEloquentの呼び出しは？', ["Post::withCount('comments')->get()", "Post::with('comments')->count()", 'Post::count()で各投稿の数を得る', 'Post::pluck("comments")'], 0, 'withCountは関連件数を各モデルの属性として取得できます。'),
  choice('l-a-9', 'advanced', 'laravel', '投稿を後から復元できる削除にしたい。Eloquentで使う仕組みは？', ['SoftDeletes', 'Seeder', 'Route::view', 'Blade'], 0, 'SoftDeletesを使い、deleted_at列も用意すると論理削除と復元ができます。'),

  cli('l-b-cli-7', 'beginner', '投稿テーブルを作るマイグレーションの雛形を生成するArtisanコマンドを入力せよ。', ['php artisan make:migration create_posts_table', 'artisan make:migration create_posts_table'], 'make:migrationでテーブル構造を定義するファイルを作ります。'),
  cli('l-i-cli-7', 'intermediate', '投稿更新用のUpdatePostRequestを作成するArtisanコマンドを入力せよ。', ['php artisan make:request UpdatePostRequest', 'artisan make:request UpdatePostRequest'], 'make:requestで更新時の検証をまとめるForm Requestを作れます。'),
  cli('l-a-cli-7', 'advanced', 'マイグレーションを1段階だけ戻すArtisanコマンドを入力せよ。', ['php artisan migrate:rollback --step=1', 'artisan migrate:rollback --step=1'], '--step=1で直近のマイグレーションを1件だけ戻せます。'),
];
