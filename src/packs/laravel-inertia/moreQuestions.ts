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

  // Inertiaを選んだ場合の接続
  choice('i-b-3', 'beginner', 'connection', '投稿一覧ページをLaravelから開くときに返すものは？', ["Inertia::render('Posts/Index', ['posts' => $posts])", 'JSONだけをechoする', 'CSSファイル名だけを返す', 'Artisanコマンドを表示する'], 0, 'ページ名とpropsをInertiaレスポンスとして返します。', { inertia: true }),
  choice('i-b-4', 'beginner', 'connection', 'InertiaのページでLaravelから渡された投稿一覧を受け取る場所は？', ['ページのprops', 'マイグレーション', 'CSSの変数', 'ブラウザのCookieだけ'], 0, 'コントローラが渡した投稿一覧はページのpropsで受け取れます。', { inertia: true }),
  choice('i-b-5', 'beginner', 'connection', 'Inertia内のページへ移動するリンクに使うコンポーネントは？', ['Link', 'Migration', 'Seeder', 'Controller'], 0, 'InertiaのLinkを使ってページ間を移動できます。', { inertia: true }),

  choice('i-i-3', 'intermediate', 'connection', '投稿フォームをInertiaのuseFormで送信するときの操作は？', ["form.post('/posts')", "form.get('/posts')で保存", 'propsを直接変更する', 'HTMLを直接書き換える'], 0, '新規投稿の送信にはuseFormのpostを使えます。', { inertia: true }),
  choice('i-i-4', 'intermediate', 'connection', '投稿フォームの検証エラーを入力欄の下に表示したい。参照するものは？', ['form.errors.title', 'form.processingだけ', 'post.idだけ', 'window.locationだけ'], 0, 'useFormのerrorsに、入力名ごとの検証エラーが入ります。', { inertia: true }),
  choice('i-i-5', 'intermediate', 'connection', '投稿削除をInertiaで送るときのメソッドは？', ["router.delete('/posts/7')", "router.get('/posts/7')", "router.post('/posts/7')で取得", 'LinkでCSSを削除'], 0, 'Inertia routerのdeleteで削除リクエストを送れます。', { inertia: true }),

  choice('i-a-3', 'advanced', 'connection', 'Inertiaの検証失敗後、フォームのエラーを返すLaravelの一般的な流れは？', ['リダイレクトしてエラーをセッション経由で渡す', '必ずAPI用JSON 422だけを返す', '入力を無条件で保存する', '画面の型をanyにする'], 0, 'Inertiaの通常のフォーム処理では、Laravelのリダイレクトとエラー共有を利用します。', { inertia: true }),
  choice('i-a-4', 'advanced', 'connection', '一覧へ戻るとき、スクロール位置を保ちたい。Inertia訪問の設定は？', ['preserveScroll: true', 'forceScroll: true', 'scroll: null', 'reloadPage: false'], 0, 'preserveScrollでページ訪問後のスクロール位置を維持できます。', { inertia: true }),
  choice('i-a-5', 'advanced', 'connection', '同じ投稿一覧ページでpostsだけを再取得したい。部分的な再読み込みの指定は？', ["router.reload({ only: ['posts'] })", "router.reload({ all: true })", 'postsをDOMから読み取る', '全propsを手動でnullにする'], 0, 'onlyで更新が必要なpropsを指定できます。', { inertia: true }),

  choice('i-b-6', 'beginner', 'connection', 'InertiaのLinkで投稿詳細へ移動するとき、行き先を渡す属性は？', ['href', 'src', 'actionだけ', 'methodだけ'], 0, 'Linkのhrefに移動先URLを指定します。', { inertia: true }),
  choice('i-b-7', 'beginner', 'connection', '投稿を保存したあと一覧ページを表示したい。Laravel側で一般的な応答は？', ['一覧へのリダイレクト', 'CSS文字列だけを返す', 'JavaScriptのstateを直接変更', 'マイグレーションを返す'], 0, '保存後のリダイレクト先のInertiaページが、更新された投稿を表示します。', { inertia: true }),
  choice('i-i-6', 'intermediate', 'connection', 'InertiaのuseFormで送信中か調べるプロパティは？', ['form.processing', 'form.loading', 'form.pending', 'form.waiting'], 0, 'processingを使って送信中の表示やボタンの無効化ができます。', { inertia: true }),
  choice('i-i-7', 'intermediate', 'connection', '投稿が保存できた後、useFormの入力を初期値に戻すメソッドは？', ['form.reset()', 'form.clear()', 'form.reload()', 'form.destroy()'], 0, 'reset()はフォームの値を初期値に戻します。', { inertia: true }),
  choice('i-a-6', 'advanced', 'connection', '投稿保存が成功した場合だけ入力を戻したい。form.postのオプションは？', ['onSuccess: () => form.reset()', 'onError: () => form.reset()', 'preserveScroll: falseだけ', 'only: ["title"]'], 0, 'onSuccessで成功時の処理を指定できます。', { inertia: true }),
  choice('i-a-7', 'advanced', 'connection', '入力エラーが出たときだけスクロール位置を残したい。訪問オプションは？', ["preserveScroll: 'errors'", 'preserveScroll: false', 'only: ["errors"]', 'resetScroll: true'], 0, "preserveScroll: 'errors'は検証エラーがある訪問でスクロールを保ちます。", { inertia: true }, 3),
];
