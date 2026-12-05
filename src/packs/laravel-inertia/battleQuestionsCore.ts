import type { Difficulty, Question } from '../../content';

const choice = (id: string, difficulty: Difficulty, topic: Question['topic'], prompt: string, options: [string, string, string, string], answer: number, explanation: string, extra: Partial<Question> = {}): Question => ({ id, difficulty, topic, kind: 'choice', prompt, options, answer, reveal: options[answer], explanation, ...extra });
export const battleQuestionsCore: Question[] = [

  // Inertia 初級（i-b-1〜2に対応）
  choice('bc2-i-b-1', 'beginner', 'connection', 'Inertiaのページがpropsで受け取る投稿一覧は、どうやってブラウザへ届く？', ['ブラウザがデータベースへ直接つないで読む', 'Laravelのコントローラが取得し、応答に含めて送る', 'ページのファイルに投稿が書き込まれて配られる', 'ブラウザが前回の表示を保存しておき、そのまま使う'], 1, 'Inertiaでは、Laravelのコントローラがデータベースから投稿を取得し、Inertia::renderのpropsとして応答に含めます。ブラウザはデータベースへ直接つながりません。ページのファイルは画面の作り方だけを持ち、投稿のデータは訪問のたびにLaravelから受け取ります。', { inertia: true }),
  choice('bc2-i-b-2', 'beginner', 'connection', 'Inertiaで、全ページ共通のヘッダーをページごとに書き写さずにまとめる方法は？', ['各ページへ同じヘッダーを書き写す', 'マイグレーションにヘッダーを書く', 'レイアウトの部品でページを包む', 'CSSファイルにHTMLを書く'], 2, '共通のヘッダーなどはレイアウトの部品にまとめ、各ページをそれで包みます。マイグレーションはDBの構造、CSSは見た目を扱い、HTMLの部品を共有する場所ではありません。', { inertia: true }),

  // Inertia 中級（i-i-1〜2に対応）
  choice('bc2-i-i-1', 'intermediate', 'connection', 'ログイン中のユーザー名を、全ページの応答に毎回含めたい。Laravel側で書く場所は？', ['各コントローラのInertia::renderすべて', '.envファイル', 'マイグレーション', 'HandleInertiaRequestsのshare()'], 3, 'HandleInertiaRequestsミドルウェアのshare()で返した値は、すべてのページのpropsに含まれます。各renderへ書き足すと漏れが起きやすく、.envやマイグレーションは応答のデータを作る場所ではありません。', { inertia: true }),
  choice('bc2-i-i-2', 'intermediate', 'connection', 'Inertiaの訪問で、ブラウザ履歴に新しい項目を増やさず今の項目を置き換えるオプションは？', ['replace: true', 'preserveState: true', 'preserveScroll: true', "only: ['posts']"], 0, 'replace: trueは履歴を置き換えるので、戻るボタンで直前の状態に戻りません。preserveStateは部品の状態、preserveScrollはスクロール位置を保ち、onlyは再取得するpropsを絞ります。', { inertia: true }),

  // Inertia 上級（i-a-1〜2に対応）
  choice('bc2-i-a-1', 'advanced', 'connection', 'Inertia 2以降。重い集計statsを最初の表示では計算せず、部分再読み込みで求められたときだけ計算したい。propsの書き方は？', ["'stats' => fn () => $this->stats()", "'stats' => Inertia::optional(fn () => $this->stats())", "'stats' => $this->stats()", "'stats' => Inertia::always($this->stats())"], 1, 'Inertia::optionalは通常の訪問では含まれず、onlyで指定されたときだけ評価されます。クロージャだけでは、最初の訪問では評価されて含まれます。値を直接渡すと常に計算され、alwaysは部分再読み込みでも常に含めます。', { inertia: true }),
  choice('bc2-i-a-2', 'advanced', 'connection', '1ページに投稿フォームとコメントフォームがあり、どちらにもbody項目がある。エラーの取り違えを防ぐには？', ['両方の欄に同じエラーを表示する', 'preserveScrollを付ける', '送信ごとにerrorBagを指定してエラーを分ける', '検証をフロントだけで行う'], 2, 'errorBagを指定すると、エラーがその名前の下に分けて返るため、同じ項目名でもフォームごとに区別できます。preserveScrollはスクロール位置を保つだけで、フロントだけの検証は迂回できます。', { inertia: true }),
];

export const battleQuestionsCoreReasons: Record<string, Record<string, string>> = {
  'bc2-i-b-1': { 'ブラウザがデータベースへ直接つないで読む': 'ブラウザはデータベースへ直接つながりません。Laravelが取得した結果をpropsとして受け取ります。', 'ページのファイルに投稿が書き込まれて配られる': 'ページのファイルは画面の作り方だけを持ちます。投稿のデータは訪問のたびにLaravelの応答で届きます。', 'ブラウザが前回の表示を保存しておき、そのまま使う': 'propsは訪問のたびにLaravelから受け取ります。前回の表示を使い回すのではありません。' },
  'bc2-i-b-2': { '各ページへ同じヘッダーを書き写す': '書き写すと、修正のたびにすべてのページを直す必要があります。共通部分はレイアウトにまとめます。', 'マイグレーションにヘッダーを書く': 'マイグレーションはDBの構造を管理するもので、画面の部品は書きません。', 'CSSファイルにHTMLを書く': 'CSSは見た目の指定です。HTMLの部品は共有できません。' },
  'bc2-i-i-1': { '各コントローラのInertia::renderすべて': '書けば動きますが、全ページに書き足す必要があり漏れが出ます。共通の値はshare()にまとめます。', '.envファイル': '.envは環境設定の値を置く場所です。リクエストごとのユーザー名は入れられません。', 'マイグレーション': 'マイグレーションはDBの構造の変更で、応答のpropsは作りません。' },
  'bc2-i-i-2': { 'preserveState: true': 'preserveStateはページの部品の状態を保つ指定です。履歴の項目は増えます。', 'preserveScroll: true': 'preserveScrollはスクロール位置を保つだけで、履歴の扱いは変わりません。', "only: ['posts']": 'onlyは再取得するpropsを絞る指定で、履歴を置き換えるものではありません。' },
  'bc2-i-a-1': { "'stats' => fn () => $this->stats()": 'クロージャにすると評価は遅らせられますが、最初の訪問では評価されて含まれます。', "'stats' => $this->stats()": '値を直接渡すと、毎回の訪問で必ず計算されます。', "'stats' => Inertia::always($this->stats())": 'alwaysは部分再読み込みでも常に含める指定で、目的とは逆です。' },
  'bc2-i-a-2': { '両方の欄に同じエラーを表示する': 'どちらのフォームのエラーか分からなくなり、取り違えが起きたままです。', 'preserveScrollを付ける': 'preserveScrollはスクロール位置を保つだけで、エラーは分けられません。', '検証をフロントだけで行う': 'フロントの検証は迂回できるので、サーバーの検証は必要です。エラーの区別にもなりません。' },
};
