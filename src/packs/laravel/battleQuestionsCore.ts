import type { Difficulty, Question } from '../../content';

const choice = (id: string, difficulty: Difficulty, topic: Question['topic'], prompt: string, options: [string, string, string, string], answer: number, explanation: string, extra: Partial<Question> = {}): Question => ({ id, difficulty, topic, kind: 'choice', prompt, options, answer, reveal: options[answer], explanation, ...extra });
export const battleQuestionsCore: Question[] = [

  // Laravel 初級（l-b-1〜3に対応）
  choice('bc2-l-b-1', 'beginner', 'laravel', 'ブラウザで開く画面（セッションを使う）のルートを書く一般的なファイルは？', ['routes/web.php', 'routes/api.php', 'routes/console.php', 'config/app.php'], 0, 'routes/web.phpのルートにはセッションなど画面向けのミドルウェアが付きます。routes/api.phpはセッションを持たないAPI向け、console.phpはArtisanコマンド用、config/app.phpは設定ファイルです。'),
  choice('bc2-l-b-2', 'beginner', 'laravel', '指定した投稿が見つからないとき、コントローラの処理をそこで止めて「見つからない」（404）の応答を返したい。呼ぶ関数は？', ["redirect('/posts')", 'abort(404)', 'response()->json([])', 'dd($post)'], 1, 'abort(404)はその場で処理を止め、404 Not Foundの応答を返します。redirectは別のURLへの移動、response()->json([])は空のデータを成功として返し、ddは値を表示して止めるデバッグ用の関数です。'),
  choice('bc2-l-b-3', 'beginner', 'laravel', 'コントローラで $request->validate([...]) を呼んだ次の行に保存処理がある。入力が検証に失敗したら、どうなる？', ['検証は失敗するが、そのまま次の行で保存される', '失敗した項目だけ空にして保存される', 'validate()の行で止まり、保存せずにエラーを返す', 'ブラウザが入力を自動で直してから保存される'], 2, 'validate()は失敗すると例外を投げるので、次の行の保存処理は実行されません。Laravelはエラーを返し、画面からのフォーム送信なら元の画面へ戻してエラーを渡し、APIなら422のJSONを返します。値を空にしたり、ブラウザが直したりはしません。'),

  // Laravel 中級（l-i-1〜3に対応）
  choice('bc2-l-i-1', 'intermediate', 'laravel', 'Post::create($data) で配列から一括保存するとき、代入を許す列を指定するモデルのプロパティは？', ['$hidden', '$casts', '$table', '$fillable'], 3, '$fillableに書いた列だけが一括代入されます。意図しない列が書き換えられるのを防ぐためです。$hiddenはJSONに出さない列、$castsは型変換、$tableはテーブル名の指定です。'),
  choice('bc2-l-i-2', 'intermediate', 'laravel', "マイグレーションで、未入力（NULL）を許すsubtitle列にする書き方は？", ["$table->string('subtitle')->nullable()", "$table->string('subtitle')->unique()", "$table->string('subtitle')->index()", "$table->string('subtitle')"], 0, '列は既定でNULLを許さないので、許す場合はnullable()を付けます。unique()は重複の禁止、index()は検索用の索引で、どちらもNULL可にはしません。'),
  choice('bc2-l-i-3', 'intermediate', 'laravel', 'このルートのURLを、名前から作る式は？', ["url('posts.index')", "route('posts.index')", "view('posts.index')", "redirect('posts.index')"], 1, 'route()はルート名からURL（/posts）を作ります。url()は渡した文字列をそのままパスとして扱うので「/posts.index」になります。viewはテンプレートの描画、redirectは移動の応答です。', { code: "Route::get('/posts', [PostController::class, 'index'])->name('posts.index');" }),

  // Laravel 上級（l-a-1〜3に対応）
  choice('bc2-l-a-1', 'advanced', 'laravel', 'ログイン済みでも、同じ人が短時間に大量の投稿を送るのを防ぎたい。ルートに付けるミドルウェアは？', ['auth', 'guest', 'throttle', 'signed'], 2, 'throttleは一定時間あたりのリクエスト回数を制限します。authはログインの確認だけで回数は制限しません。guestは未ログイン専用、signedは署名付きURLの検証です。'),
  choice('bc2-l-a-2', 'advanced', 'laravel', 'UserモデルをJSONで返すとき、passwordを出力から除くモデルのプロパティは？', ['$guarded', '$fillable', '$casts', '$hidden'], 3, '$hiddenに書いた属性は配列やJSONへの変換から除かれます。$guardedと$fillableは一括代入の制御で、出力には影響しません。$castsは型変換です。'),
  choice('bc2-l-a-3', 'advanced', 'laravel', 'ログイン中のユーザー自身の投稿だけを取得し、他人の投稿のIDなら404にしたい。適切な取得は？', ['$request->user()->posts()->findOrFail($id)', 'Post::findOrFail($id)', "Post::where('id', $id)->first()", 'Post::all()->find($id)'], 0, 'リレーション経由で探すとuser_idの条件が付き、他人の投稿は見つからずに404になります。Post::findOrFailは他人の投稿も返し、firstは見つからないとnullで404になりません。allは全件を読み込みます。'),
];

export const battleQuestionsCoreReasons: Record<string, Record<string, string>> = {
  'bc2-l-b-1': { 'routes/api.php': 'api.phpはセッションを持たないAPI向けのルートです。画面のルートはweb.phpに書きます。', 'routes/console.php': 'console.phpはArtisanコマンドを定義するファイルです。ブラウザのルートは書きません。', 'config/app.php': 'config/app.phpはアプリの設定ファイルで、URLと処理の対応は書きません。' },
  'bc2-l-b-2': { "redirect('/posts')": 'redirectは別のURLへ移動させる応答です。「見つからない」ことを表す404にはなりません。', 'response()->json([])': '空の配列を成功（200）として返すだけで、見つからないことは伝わりません。', 'dd($post)': 'ddは値を表示して処理を止めるデバッグ用の関数です。404の応答を返すためのものではありません。' },
  'bc2-l-b-3': { '検証は失敗するが、そのまま次の行で保存される': 'validate()は失敗すると例外を投げて処理を止めるため、次の行の保存までは進みません。', '失敗した項目だけ空にして保存される': 'Laravelが値を空にして保存を続けることはありません。保存せずにエラーを返します。', 'ブラウザが入力を自動で直してから保存される': '入力を直すのは利用者です。Laravelはエラーを返し、どこを直すべきかを伝えます。' },
  'bc2-l-i-1': { '$hidden': '$hiddenはJSONへの出力から除く列の指定で、一括代入は許可しません。', '$casts': '$castsは値の型変換の指定です。代入できる列を決めるものではありません。', '$table': '$tableはモデルが使うテーブル名の指定です。一括代入の許可には$fillableを使います。' },
  'bc2-l-i-2': { "$table->string('subtitle')->unique()": 'unique()は重複を禁止する制約で、NULLを許す指定ではありません。', "$table->string('subtitle')->index()": 'index()は検索を速くする索引の追加です。NULLを許すかどうかは変わりません。', "$table->string('subtitle')": '修飾がない列はNULLを許しません。未入力を許すにはnullable()を付けます。' },
  'bc2-l-i-3': { "url('posts.index')": 'url()は渡した文字列をパスとして扱うため、/posts.index になります。名前からURLを作るのはroute()です。', "view('posts.index')": 'viewはテンプレートを描画する関数で、ルートのURLは作りません。', "redirect('posts.index')": 'redirectは移動の応答を返します。しかも引数はパスとして扱われ、名前からは解決されません。' },
  'bc2-l-a-1': { 'auth': 'authはログイン済みかどうかを確認するだけです。リクエストの回数は制限しません。', 'guest': 'guestは未ログインの人だけを通すミドルウェアで、送信の回数とは関係ありません。', 'signed': 'signedは署名付きURLが改ざんされていないかを確認します。連続送信は防げません。' },
  'bc2-l-a-2': { '$guarded': '$guardedは一括代入を禁止する列の指定です。JSONへの出力は変わりません。', '$fillable': '$fillableは一括代入を許す列の指定で、出力から隠す働きはありません。', '$casts': '$castsは型変換の指定です。passwordを出力から除くには$hiddenを使います。' },
  'bc2-l-a-3': { 'Post::findOrFail($id)': '持ち主を確認しないため、他人の投稿のIDでも取得できてしまいます。', "Post::where('id', $id)->first()": '持ち主の条件がなく、見つからないときもnullを返すだけで404にはなりません。', 'Post::all()->find($id)': '全件を読み込んでから探すので無駄が大きく、持ち主の確認もありません。' },
};
