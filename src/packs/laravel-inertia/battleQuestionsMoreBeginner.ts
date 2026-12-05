import type { Difficulty, Question } from '../../content';

// options[0]を正解として書き、slotで表示位置を指定する（バッチ内で0〜3を均等に分散）。
const choice = (
  id: string, difficulty: Difficulty, topic: Question['topic'], prompt: string,
  options: [string, string, string, string], explanation: string,
  extra: Partial<Question>, slot: number,
): Question => {
  const shuffled: [string, string, string, string] = [...options];
  [shuffled[0], shuffled[slot]] = [shuffled[slot], shuffled[0]];
  return { id, difficulty, topic, kind: 'choice', prompt, options: shuffled, answer: slot, reveal: shuffled[slot], explanation, ...extra };
};
export const battleQuestionsMoreBeginner: Question[] = [

  // Inertia（i-b-3〜i-b-7に対応）
  choice('bmb2-i-b-3', 'beginner', 'connection', "Inertia::render('Posts/Show', ['post' => $post]) の場合、ページ側で投稿を受け取るpropsの名前は？", ['post', 'Post', '$post', 'Posts/Show'], '配列のキー名が、そのままページのprops名になります。Postはモデル名、$postはPHPの変数名、Posts/Showはページコンポーネント名です。', { inertia: true }, 1),
  choice('bmb2-i-b-4', 'beginner', 'connection', 'LaravelからInertia::renderでページへ渡したpropsの値について、正しいのは？', ['ブラウザへ送られるので、利用者も中身を見られる', 'サーバの中だけで使われ、ブラウザには届かない', '画面に表示した項目だけがブラウザへ送られる', '自動で暗号化され、利用者には読めない'], 'propsはページのHTMLや通信の応答に入ってブラウザへ届くため、開発者ツールで誰でも中身を見られます。画面に表示していない項目も送られるので、見せてはいけない値をpropsに入れないようにします。', { inertia: true }, 2),
  choice('bmb2-i-b-5', 'beginner', 'connection', 'Inertiaのページ間の移動に、通常の<a>ではなくLinkを使うと何が変わる？', ['ページ全体を読み込み直さずに移動できる', 'サーバへ問い合わせずに移動できる', 'URLを指定しなくてよくなる', 'データベースが自動で作られる'], 'Linkはクリック時に通信でページのデータを受け取り、ページ全体を読み込み直さずに画面を切り替えます。サーバへの問い合わせはなくならず、移動先のhrefも必要です。', { inertia: true }, 3),
  choice('bmb2-i-b-6', 'beginner', 'connection', 'Inertiaのページで、現在のURLや共通のpropsを読み取るときに使う関数は？', ['usePage', 'useForm', 'useState', 'Link'], 'usePageで現在のページのURLやpropsを読み取れます。useFormはフォームの入力と送信、useStateはReactのstate、Linkは移動用のコンポーネントです。', { inertia: true }, 0),
  choice('bmb2-i-b-7', 'beginner', 'connection', '投稿を保存したあと、一覧へリダイレクトして「投稿しました」を一度だけ表示したい。Laravel側で使う方法は？', ["->with('message', '投稿しました')でセッションへ一時保存する", 'マイグレーションに文言を書く', 'CSSのcontentに文言を書く', 'リダイレクトせずJSONだけを返す'], 'with()でセッションに入れた値は次のリクエストまでだけ残るフラッシュデータです。共通のpropsとして渡せば、一覧ページで一度だけ表示できます。JSONだけを返すと、Inertiaのページ遷移として扱えません。', { inertia: true }, 1),
];

export const battleQuestionsMoreBeginnerReasons: Record<string, Record<string, string>> = {
  'bmb2-i-b-3': { 'Post': 'Postはモデルのクラス名です。ページのprops名は配列のキー名であるpostになります。', '$post': '$postはPHP側の変数名です。ページ側では配列のキー名postでpropsとして受け取ります。', 'Posts/Show': "'Posts/Show'は表示するページコンポーネントの名前で、props名ではありません。" },
  'bmb2-i-b-4': { 'サーバの中だけで使われ、ブラウザには届かない': 'propsはページを表示するためにブラウザへ送られます。サーバの中だけに留まる値ではありません。', '画面に表示した項目だけがブラウザへ送られる': '画面に使っていない項目も、propsに入れればすべてブラウザへ送られます。', '自動で暗号化され、利用者には読めない': 'propsは暗号化されず、開発者ツールで中身を読めます。見せてはいけない値は入れないようにします。' },
  'bmb2-i-b-5': { 'サーバへ問い合わせずに移動できる': 'Linkでもクリック時にサーバへ問い合わせ、次のページのデータを受け取ります。変わるのはページ全体を読み込み直さない点です。', 'URLを指定しなくてよくなる': 'Linkでも移動先はhrefで指定する必要があります。', 'データベースが自動で作られる': 'Linkはページ間の移動のためのもので、データベースとは関係ありません。' },
  'bmb2-i-b-6': { 'useForm': 'useFormはフォームの入力値や送信を扱うための関数です。現在のURLやpropsを読むのはusePageです。', 'useState': 'useStateはReactのstateを作る関数で、Inertiaのページ情報は返しません。', 'Link': 'Linkはページ間を移動するためのコンポーネントで、現在のページ情報を読み取る関数ではありません。' },
  'bmb2-i-b-7': { 'マイグレーションに文言を書く': 'マイグレーションはテーブル構造の定義で、一度だけ表示するメッセージを渡す仕組みではありません。', 'CSSのcontentに文言を書く': 'CSSに書いた文言は常に表示され、保存の結果に応じて一度だけ出すことはできません。', 'リダイレクトせずJSONだけを返す': 'InertiaのページリクエストへJSONだけを返すと、ページ遷移として扱えません。リダイレクトとフラッシュデータを使います。' },
};
