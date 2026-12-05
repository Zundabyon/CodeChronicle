import type { Difficulty, Question } from '../../content';

// 正解位置を0→1→2→3の順に回し、バッチ内で偏らないようにする。
let ordinal = 10;
const choice = (
  id: string, difficulty: Difficulty, topic: Question['topic'], prompt: string,
  options: [string, string, string, string], answer: number, explanation: string,
  extra: Partial<Question> = {},
): Question => {
  const slot = ordinal++ % 4;
  const shuffled: [string, string, string, string] = [...options];
  [shuffled[answer], shuffled[slot]] = [shuffled[slot], shuffled[answer]];
  return { id, difficulty, topic, kind: 'choice', prompt, options: shuffled, answer: slot, reveal: shuffled[slot], explanation, ...extra };
};
export const battleQuestionsMoreIntermediate: Question[] = [

  // Laravel
  choice('bmi2-l-i-1', 'intermediate', 'laravel', '投稿一覧を作成日時の新しい順に全件取得したい。適切な呼び出しは？', ['Post::latest()->get()', 'Post::oldest()->get()', 'Post::latest()->first()', 'Post::get()'], 0, 'latest()は既定でcreated_atの降順に並べ、get()で該当する全件を取得します。oldest()は古い順、first()は最初の1件だけです。並び順を指定しないget()では新しい順が保証されません。'),
  choice('bmi2-l-i-2', 'intermediate', 'laravel', 'Route::resourceで登録済み。投稿を更新したあと、その投稿の詳細ページへ移動させるには？', ["redirect()->route('posts.show', $post)", "redirect()->route('posts.index')", "redirect()->route('posts.edit', $post)", "redirect()->route('posts.update', $post)"], 0, 'resourceルートの詳細表示はposts.showという名前になります。posts.indexは一覧、posts.editは編集フォームです。posts.updateはPUT/PATCHの送信先で、リダイレクト先として開くページではありません。'),
  choice('bmi2-l-i-3', 'intermediate', 'laravel', 'Laravel既定のミドルウェア構成（空文字をnullに変換するConvertEmptyStringsToNullが有効）。投稿の本文は空で送ってもよいが、入力されたら文字列であってほしい。適切な規則は？', ["'body' => ['nullable', 'string']", "'body' => ['required', 'string']", "'body' => ['string']", "'body' => ['nullable', 'integer']"], 0, 'Laravelは既定で空文字をnullに変換するため、空を許すにはnullableが必要です。stringだけではnullが失敗し、requiredは空を許しません。integerは文字列の本文に合いません。'),
  choice('bmi2-l-i-4', 'intermediate', 'laravel', 'この定義で登録されるルートは？', ['GET /posts と GET /posts/{post} だけ', 'GET /posts だけ', 'indexとshow以外のすべて', 'resourceの全ルート'], 0, 'only()は指定したアクションのルートだけを登録します。indexはGET /posts、showはGET /posts/{post}です。指定したものを除くのはexcept()です。', { code: "Route::resource('posts', PostController::class)->only(['index', 'show']);" }),
  choice('bmi2-l-i-5', 'intermediate', 'laravel', 'GET /posts?page=2 でこのコードを実行した。返る投稿は？', ['11〜20件目', '1〜10件目', '2件目だけ', '全件'], 0, 'paginateはリクエストのpageパラメータを読み、そのページ分だけを取得します。1ページ10件なので2ページ目は11〜20件目です。', { code: 'return Post::orderBy(\'id\')->paginate(10);' }),
  choice('bmi2-l-i-6', 'intermediate', 'laravel', '投稿のcategory_idが、categoriesテーブルに実在するIDか確かめたい。適切な規則は？', ["['required', 'exists:categories,id']", "['required', 'unique:categories,id']", "['required', 'integer']", "['required', 'in:categories']"], 0, 'existsは指定したテーブルの列に値があることを確認します。uniqueは逆に「まだない」ことを求めます。integerは形式だけで実在は確かめず、in:categoriesは文字列"categories"との一致を見る規則です。'),
];

export const battleQuestionsMoreIntermediateReasons: Record<string, Record<string, string>> = {
  'bmi2-l-i-1': {
    'Post::oldest()->get()': 'oldest()はcreated_atの昇順、つまり古い順です。新しい順にはlatest()を使います。',
    'Post::latest()->first()': 'first()は最新の1件しか返しません。一覧には全件を返すget()を使います。',
    'Post::get()': 'orderByを付けないと並び順が保証されません。新しい順にするには順序の指定が必要です。',
  },
  'bmi2-l-i-2': {
    "redirect()->route('posts.index')": 'posts.indexは一覧ページです。更新した投稿の詳細へは戻りません。',
    "redirect()->route('posts.edit', $post)": 'posts.editは編集フォームです。保存後に詳細を見せる行き先ではありません。',
    "redirect()->route('posts.update', $post)": 'posts.updateはPUT/PATCHで送る保存先です。リダイレクトはGETで開くので、表示するページになりません。',
  },
  'bmi2-l-i-3': {
    "'body' => ['required', 'string']": 'requiredは空の入力を許しません。本文を空のまま送ると検証に失敗します。',
    "'body' => ['string']": '空文字は既定でnullに変換されます。nullableがないとnullがstringの検証に失敗します。',
    "'body' => ['nullable', 'integer']": '空は許せますが、integerは整数を求めます。文字列の本文は失敗します。',
  },
  'bmi2-l-i-4': {
    'GET /posts だけ': 'onlyにはshowも入っているので、GET /posts/{post}も登録されます。',
    'indexとshow以外のすべて': 'それはexcept()の動作です。only()は指定したアクションだけを登録します。',
    'resourceの全ルート': 'only()を付けると、指定したindexとshow以外は登録されません。',
  },
  'bmi2-l-i-5': {
    '1〜10件目': 'それは1ページ目です。paginateはpage=2を読み取り、2ページ目を返します。',
    '2件目だけ': 'pageは何件目かではなくページ番号です。1ページ10件なので2ページ目は11〜20件目です。',
    '全件': 'paginateは1ページ分だけ取得します。全件を返すのはget()などです。',
  },
  'bmi2-l-i-6': {
    "['required', 'unique:categories,id']": 'uniqueは「まだ存在しない」ことを求める規則で、目的と逆です。実在するIDは失敗します。',
    "['required', 'integer']": 'integerは形式だけを確かめます。categoriesテーブルに存在するかは見ません。',
    "['required', 'in:categories']": 'inは列挙した文字列との一致を見る規則です。テーブルの中身は調べません。',
  },
};
