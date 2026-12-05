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

export const moreQuestions: Question[] = [

  // APIを選んだ場合の接続
  choice('api-b-3', 'beginner', 'connection', '投稿一覧をAPIから取得するfetchの基本形は？', ["fetch('/api/posts')", "fetch('/api/posts', { method: 'DELETE' })", "fetch('/api/posts', { method: 'POST' })", "fetch('/api/posts', { method: 'PATCH' })"], 0, 'fetchは省略時にGETを使うため、一覧の取得に対応します。', { inertia: false }),
  choice('api-b-4', 'beginner', 'connection', '新しい投稿をAPIへ登録するHTTPメソッドは通常どれ？', ['POST', 'GET', 'HEAD', 'OPTIONS'], 0, '新規作成には通常POSTを使います。', { inertia: false }),
  choice('api-b-5', 'beginner', 'connection', '投稿削除に成功した後、画面で行うことは？', ['一覧から対象を除くか再取得する', '失敗と表示する', '入力欄を必ず消すだけ', 'ルート定義を削除する'], 0, 'サーバの結果に合わせて表示中の投稿一覧を更新します。', { inertia: false }),

  choice('api-i-3', 'intermediate', 'connection', 'JSON本文をPOSTする際のContent-Typeは？', ['application/json', 'text/css', 'image/png', 'text/html'], 0, 'JSONを送るときはContent-Typeで本文の形式を伝えます。', { inertia: false }),
  choice('api-i-4', 'intermediate', 'connection', 'fetchでHTTP 422が返ったとき、成功かどうかの判定に使うものは？', ['response.ok', 'response.jsonだけ', 'response.urlだけ', '画面のCSS'], 0, 'fetchはHTTPエラーだけではrejectされないため、okで成功範囲か確かめます。', { inertia: false }),
  choice('api-i-5', 'intermediate', 'connection', '投稿のtitleだけを部分更新するときに適したHTTPメソッドは？', ['PATCH', 'GET', 'HEAD', 'OPTIONS'], 0, 'PATCHはリソースの一部を変更するリクエストに使います。', { inertia: false }),

  choice('api-a-3', 'advanced', 'connection', 'APIが422と入力項目ごとのエラーを返した。画面で行う処理は？', ['該当する入力欄の近くにエラーを表示する', '成功として投稿を追加する', 'エラーを無視して再送する', 'CSSを削除する'], 0, 'サーバ側の検証結果を、修正できる場所に示します。', { inertia: false }),
  choice('api-a-4', 'advanced', 'connection', 'APIが403を返した。意味として適切なのは？', ['認証済みでもその操作を許可されていない', '必ず未認証である', '投稿が必ず0件である', 'JSONの構文が必ず壊れている'], 0, '403はリクエストした操作へのアクセスが拒否されたことを表します。', { inertia: false }),
  choice('api-a-5', 'advanced', 'connection', '検索語を素早く変えたとき、古い検索結果の上書きを防ぐ方法は？', ['前のリクエストをAbortControllerで中止する', '古いレスポンスを常に最後に表示する', '全投稿を直接DOMに追加する', 'GETをDELETEへ変更する'], 0, '新しい検索時に前のリクエストを中止すると、古い結果の反映を避けやすくなります。', { inertia: false }),

  choice('api-b-6', 'beginner', 'connection', '投稿タイトルをJSONでAPIへ送るとき、本文に入れるキーは？', ['title', 'stylesheet', 'migration', 'component'], 0, 'サーバが受け取る投稿データの項目名に合わせてtitleを送ります。', { inertia: false }),
  choice('api-b-7', 'beginner', 'connection', '投稿ID 7の詳細を取得するAPIリクエストとして適切なのは？', ["GET /api/posts/7", "DELETE /api/posts/7", "POST /api/posts/7", "PATCH /api/posts/7"], 0, '1件の取得には対象のURLへGETを送ります。', { inertia: false }),
  choice('api-i-6', 'intermediate', 'connection', 'fetchでJavaScriptの投稿データをJSON本文として送る式は？', ['JSON.stringify({ title })', 'JSON.parse({ title })', 'String.parse({ title })', 'response.json({ title })'], 0, 'JSON.stringifyでオブジェクトをJSON文字列に変換してbodyへ渡します。', { inertia: false }),
  choice('api-i-7', 'intermediate', 'connection', '投稿の検索語をURLのクエリへ安全に入れるときに使うものは？', ['encodeURIComponent(query)', 'JSON.parse(query)', 'query.toUpperCase()だけ', 'document.write(query)'], 0, 'encodeURIComponentは検索語の空白や記号をURLの一部として安全に符号化します。', { inertia: false }),
  choice('api-a-6', 'advanced', 'connection', 'DELETEの応答が204 No Contentだった。本文を読む処理は？', ['JSONを読まずに成功として処理する', '必ずresponse.json()を呼ぶ', '必ず投稿を再作成する', '必ず422として扱う'], 0, '204には応答本文がないので、JSON解析を行わず成功を反映します。', { inertia: false }),
  choice('api-a-7', 'advanced', 'connection', '投稿一覧APIがページ分割されている。画面で次ページへ進むために必要なのは？', ['現在ページと次ページの情報を応答から管理する', '最初の10件を無限に複製する', '毎回DELETEを送る', 'CSSだけで残りを表示する'], 0, 'ページ番号や次ページへのリンクを管理して、必要なページを取得します。', { inertia: false }, 3),
];
