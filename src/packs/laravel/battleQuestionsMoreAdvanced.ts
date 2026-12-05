import type { Difficulty, Question } from '../../content';

// 正解をoptions[0]に書き、slotで表示位置を指定する（バッチ内で正解位置を分散させるため）。
const choice = (
  id: string, difficulty: Difficulty, topic: Question['topic'], prompt: string,
  options: [string, string, string, string], slot: number, explanation: string,
  extra: Partial<Question> = {},
): Question => {
  const shuffled: [string, string, string, string] = [...options];
  [shuffled[0], shuffled[slot]] = [shuffled[slot], shuffled[0]];
  return { id, difficulty, topic, kind: 'choice', prompt, options: shuffled, answer: slot, reveal: shuffled[slot], explanation, ...extra };
};
export const battleQuestionsMoreAdvanced: Question[] = [

  // Laravel（l-a-4〜l-a-9に対応）
  choice('bma2-l-1', 'advanced', 'laravel', '開発中はN+1になる遅延読み込みにすぐ気づきたいが、本番では利用者にエラーを見せたくない。AppServiceProviderのbootに書く設定は？', [
    'Model::preventLazyLoading(! $this->app->isProduction())',
    'Model::preventLazyLoading(true)を常に有効にする',
    '一覧のループ内で各投稿に$post->load(\'comments\')を呼ぶ',
    "Post::with('*')を全クエリに付ける",
  ], 3, 'preventLazyLoadingは遅延読み込みを例外にします。本番以外でだけ有効にすると、開発中に気づけて本番は止まりません。常に有効だと本番で見落とした箇所が例外になります。ループ内のloadは投稿ごとにクエリを発行し、N+1が残ります。with("*")のような全関連の一括指定はありません。'),
  choice('bma2-l-2', 'advanced', 'laravel', 'PostPolicyで、管理者はすべての操作を許可し、それ以外の利用者は各メソッドの判定に任せたい。適切な実装は？', [
    'before()で管理者ならtrue、それ以外はnullを返す',
    'before()で管理者ならtrue、それ以外はfalseを返す',
    'update()にだけ管理者の条件を足す',
    'ルートにauthミドルウェアだけを付ける',
  ], 0, 'Policyのbeforeがnullを返すと、通常のメソッドで判定が続きます。falseを返すと管理者以外はすべて拒否されます。updateだけに条件を足しても、deleteなど他の操作には効きません。authミドルウェアはログインの有無だけを確認し、誰の投稿かは判断しません。'),
  choice('bma2-l-3', 'advanced', 'laravel', 'DB::transactionの中で投稿を保存し、通知ジョブも投入する。トランザクションがロールバックしたら通知を送らないようにしたい。方法は？', [
    'ジョブをafterCommit()付きでdispatchする',
    'トランザクション内で通知メールを同期送信する',
    'トランザクションの前に通知ジョブを投入する',
    '例外をtry/catchで握りつぶしてコミットさせる',
  ], 1, 'afterCommitを付けると、ジョブは開いているトランザクションがすべてコミットされた後に投入され、ロールバック時は破棄されます。同期送信や事前の投入では、保存が取り消されても通知は送られます。例外を握りつぶすと不完全なデータを残す恐れがあります。'),
  choice('bma2-l-4', 'advanced', 'laravel', '投稿をログイン中の利用者のものとして保存したい。user_idを利用者の入力から変えられないようにする保存方法は？', [
    '$request->user()->posts()->create($request->validated())',
    'user_idをfillableに含めてPost::create($request->all())',
    'フォームのhidden入力でuser_idを送る',
    '$guarded = []にしてPost::create($request->all())',
  ], 2, 'リレーション経由のcreateはuser_idをログイン中の利用者から設定します。検証ルールに含めない項目はvalidated()に入りません。all()やhidden入力の値は送信者が書き換えられるため、他人のIDで投稿される恐れがあります。$guarded = []は一括代入の保護を外します。'),
  choice('bma2-l-5', 'advanced', 'laravel', '承認済みコメントが1件以上ある投稿だけを、DB側で絞り込んで取得したい。適切なのは？', [
    "Post::whereHas('comments', fn ($q) => $q->where('approved', true))->get()",
    "Post::has('comments')->get()",
    "Post::with(['comments' => fn ($q) => $q->where('approved', true)])->get()",
    "Post::all()->filter(fn ($p) => $p->comments->where('approved', true)->isNotEmpty())",
  ], 3, 'whereHasは関連の条件で親の投稿を絞り込みます。hasは承認条件を見ないため、未承認コメントだけの投稿も含みます。withの条件は読み込むコメントを絞るだけで、投稿は全件返ります。all()の後のfilterは全件をPHPへ読み込み、投稿ごとの追加クエリも発生します。'),
  choice('bma2-l-6', 'advanced', 'laravel', 'SoftDeletesで削除した投稿を復元するルートを作った。暗黙のルートモデル結合で404になる。どうする？', [
    'ルート定義に->withTrashed()を付ける',
    'コントローラで$post->forceDelete()を呼ぶ',
    'Post::find($id)で取得し直す',
    'deleted_at列をマイグレーションから削除する',
  ], 0, 'ルートモデル結合は論理削除済みのモデルを除外するため、復元用のルートではwithTrashedで含めます。forceDeleteは完全に削除し、復元できなくなります。Post::findも通常は論理削除済みを除外します。deleted_atを消すと論理削除自体が使えません。'),
];

export const battleQuestionsMoreAdvancedReasons: Record<string, Record<string, string>> = {
  'bma2-l-1': {
    'Model::preventLazyLoading(true)を常に有効にする': '本番でも有効になるので、見落とした遅延読み込みが利用者の前で例外になります。',
    "一覧のループ内で各投稿に$post->load('comments')を呼ぶ": '投稿ごとにクエリが発行され、N+1は残ります。問題を検出する設定でもありません。',
    "Post::with('*')を全クエリに付ける": "with('*')で全関連を一括で読み込む指定はありません。必要な関連は名前で指定します。",
  },
  'bma2-l-2': {
    'before()で管理者ならtrue、それ以外はfalseを返す': 'falseを返すと、その時点で拒否が確定します。管理者以外は自分の投稿も操作できなくなります。',
    'update()にだけ管理者の条件を足す': '効くのは更新だけで、削除など他の操作には管理者の許可が及びません。',
    'ルートにauthミドルウェアだけを付ける': 'authが確認するのはログインしているかどうかだけです。誰の投稿か、管理者かは判断しません。',
  },
  'bma2-l-3': {
    'トランザクション内で通知メールを同期送信する': '送ったメールはロールバックしても取り消せません。保存が失敗しても通知だけ届きます。',
    'トランザクションの前に通知ジョブを投入する': '保存の成否より先に通知が確定します。ロールバックしても通知は送られます。',
    '例外をtry/catchで握りつぶしてコミットさせる': '失敗を隠して途中までの状態をコミットするので、不完全なデータが残る恐れがあります。',
  },
  'bma2-l-4': {
    'user_idをfillableに含めてPost::create($request->all())': 'all()は送信された値をすべて使うので、user_idを書き換えて他人の投稿にできます。',
    'フォームのhidden入力でuser_idを送る': 'hidden入力も送信者が書き換えられます。ログイン中の利用者を信頼できる情報源から決める必要があります。',
    '$guarded = []にしてPost::create($request->all())': '一括代入の保護を外すので、user_idを含めどの列でも入力から書き換えられます。',
  },
  'bma2-l-5': {
    "Post::has('comments')->get()": 'hasはコメントが1件以上あるかだけを見ます。未承認のコメントしかない投稿も含まれます。',
    "Post::with(['comments' => fn ($q) => $q->where('approved', true)])->get()": 'withの条件は読み込むコメントを絞るだけです。投稿は全件返ります。',
    "Post::all()->filter(fn ($p) => $p->comments->where('approved', true)->isNotEmpty())": '全投稿をPHPへ読み込んでから絞るので、DB側の絞り込みになりません。投稿ごとの追加クエリも発生します。',
  },
  'bma2-l-6': {
    'コントローラで$post->forceDelete()を呼ぶ': 'forceDeleteは完全に削除するので、復元できなくなります。そもそも404でコントローラまで届きません。',
    'Post::find($id)で取得し直す': 'findも通常は論理削除済みの行を除外します。復元対象は見つかりません。',
    'deleted_at列をマイグレーションから削除する': 'deleted_atがないと論理削除そのものが使えなくなります。復元の問題を解決しません。',
  },
};
