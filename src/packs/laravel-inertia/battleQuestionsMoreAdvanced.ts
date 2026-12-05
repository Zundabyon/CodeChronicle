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

  // Inertia環境（i-a-3〜i-a-7に対応）
  choice('bma2-i-1', 'advanced', 'connection', '同じページの投稿フォームとコメントフォームを、どちらもrouter.postで送る。両方にbody項目があり、検証エラーが両方の欄に出る。項目名を変えずに分けるには？', [
    "送信ごとにerrorBag: 'createPost'のように別の名前を指定する",
    "only: ['errors']を指定する",
    'preserveState: falseを指定する',
    'Laravel側で検証エラーを返さないようにする',
  ], 1, 'errorBagを指定すると、エラーがその名前の下にまとめて返り、同じ項目名でも区別できます。onlyは再読み込みするpropsを絞るだけで、エラーは分かれません。preserveState: falseはコンポーネントの状態を捨てるだけです。エラーを返さないと修正箇所を示せません。なお、useFormで送るとエラーは自動でフォームごとに分かれます。', { inertia: true }),
  choice('bma2-i-2', 'advanced', 'connection', '検索欄でEnterを押すたびにrouter.getで同じ一覧ページへ訪問する。入力欄などの状態を保ち、検索のたびにブラウザ履歴を増やさないための指定は？', [
    '{ preserveState: true, replace: true }',
    '{ preserveState: false, replace: true }',
    '{ preserveState: true, replace: false }',
    '{ preserveScroll: true, replace: false }',
  ], 2, 'preserveStateは同じページコンポーネントの状態を保ち、replaceは履歴を追加せず現在の項目を置き換えます。preserveState: falseは入力欄などの状態を初期化します。replace: falseでは検索のたびに履歴が増えます。preserveScrollが保つのはスクロール位置だけです。', { inertia: true }),
  choice('bma2-i-3', 'advanced', 'connection', '一覧ページのpropsにpostsと重い集計statsがある。初回表示ではstatsも必要だが、postsだけの部分再読み込みでは集計を実行したくない。Laravel側での渡し方は？', [
    "'stats' => fn () => Stats::heavy()",
    "'stats' => Stats::heavy()",
    "'stats' => Inertia::optional(fn () => Stats::heavy())",
    "'stats' => Inertia::always(Stats::heavy())",
  ], 3, 'クロージャで渡すと、初回表示では評価され、部分再読み込みでは要求されたときだけ評価されます。値を直接渡すとpropsへ含めなくても毎回計算されます。optionalは初回表示にも含まれません。alwaysは部分再読み込みでも常に含まれ、毎回計算されます。', { inertia: true }),
  choice('bma2-i-4', 'advanced', 'connection', 'useFormのtagsは画面で配列のまま扱い、送信時だけカンマ区切りの文字列にしたい。入力値を変えない方法は？', [
    "form.transform(data => ({ ...data, tags: data.tags.join(',') })).post(url)",
    "送信前にform.tags = form.tags.join(',')と代入してからpostする",
    "form.defaults('tags', form.tags.join(','))を呼んでからpostする",
    "form.post(url, { only: ['tags'] })で送る",
  ], 0, 'transformは送信するデータだけを変換し、フォームの状態は配列のまま残します。送信前に代入するとフォームの値が文字列になり、検証エラーで戻ったときに配列として扱えません。defaultsはreset時の初期値を変えるもので、送信内容は変わりません。onlyは応答で受け取るpropsを絞る指定です。', { inertia: true }),
  choice('bma2-i-5', 'advanced', 'connection', '保存後のリダイレクト先がどのページでも、セッションのsuccessメッセージを表示したい。Laravel側の渡し方は？', [
    'HandleInertiaRequestsのshareで、セッションのsuccessを返す',
    '各コントローラのInertia::renderに毎回successを書き足す',
    'ページ表示後に各コンポーネントからメッセージ取得APIを呼ぶ',
    'メッセージをブラウザのlocalStorageへ保存して各ページで読む',
  ], 1, 'HandleInertiaRequestsのshareは全ページへ共通のpropsを渡せます。flashの値をfn () => $request->session()->get(\'success\') のようにクロージャにするとリクエストごとに現在のセッションから読みます。コントローラごとに書き足すと漏れが出ます。別APIは通信が増え、表示も遅れます。localStorageにはサーバ側のセッションの内容が届きません。', { inertia: true }),
];

export const battleQuestionsMoreAdvancedReasons: Record<string, Record<string, string>> = {
  'bma2-i-1': {
    "only: ['errors']を指定する": 'onlyは再読み込みするpropsを絞る指定です。エラーをフォームごとに分けることはできません。',
    'preserveState: falseを指定する': 'コンポーネントの状態を捨てるだけで、エラーは同じ項目名のまま返ってきます。',
    'Laravel側で検証エラーを返さないようにする': 'エラーが出ない代わりに、どこを直せばよいかを利用者に示せなくなります。',
  },
  'bma2-i-2': {
    '{ preserveState: false, replace: true }': '履歴は増えませんが、訪問のたびに入力欄などのコンポーネント状態が初期化されます。',
    '{ preserveState: true, replace: false }': '状態は保てますが、検索のたびにブラウザ履歴が1件ずつ増えます。',
    '{ preserveScroll: true, replace: false }': '保つのはスクロール位置だけで、コンポーネント状態は保ちません。履歴も増えます。',
  },
  'bma2-i-3': {
    "'stats' => Stats::heavy()": '値を直接渡すと、部分再読み込みで要求されていなくても毎回計算されます。',
    "'stats' => Inertia::optional(fn () => Stats::heavy())": 'optionalは初回表示にも含まれません。初回にstatsが必要という条件を満たしません。',
    "'stats' => Inertia::always(Stats::heavy())": 'alwaysは部分再読み込みでも常に含まれるので、postsだけ再読み込みするときも集計が走ります。',
  },
  'bma2-i-4': {
    "送信前にform.tags = form.tags.join(',')と代入してからpostする": 'フォームの値そのものが文字列に変わります。検証エラーで戻ると、配列として扱えなくなります。',
    "form.defaults('tags', form.tags.join(','))を呼んでからpostする": 'defaultsが変えるのはreset時の初期値です。送信する内容は変わりません。',
    "form.post(url, { only: ['tags'] })で送る": 'onlyは応答で受け取るpropsを絞る指定です。送信データを変換するものではありません。',
  },
  'bma2-i-5': {
    '各コントローラのInertia::renderに毎回successを書き足す': '表示はできますが、リダイレクト先のページが増えるたびに書き足す必要があり、漏れが出ます。',
    'ページ表示後に各コンポーネントからメッセージ取得APIを呼ぶ': '通信が1回増え、表示も遅れます。Inertiaの共有propsで渡せるものを別に取りに行くことになります。',
    'メッセージをブラウザのlocalStorageへ保存して各ページで読む': 'サーバ側のセッションにある内容は、localStorageへ自動では届きません。',
  },
};
