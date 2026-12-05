import type { Difficulty, Question } from '../../content';

// 正解位置を0→1→2→3の順に回し、バッチ内で偏らないようにする。
let ordinal = 16;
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

  // Inertia
  choice('bmi2-i-i-1', 'intermediate', 'connection', '既存の投稿7のtitleをuseFormで部分更新して送るには？', ["form.patch('/posts/7')", "form.post('/posts')", "form.get('/posts/7')", "form.delete('/posts/7')"], 0, 'useFormにはpatchがあり、既存リソースの部分更新を送れます。POST /postsは新規作成、GETは取得、DELETEは削除の要求です。', { inertia: true }),
  choice('bmi2-i-i-2', 'intermediate', 'connection', '入力が初期値から変わったときだけ「未保存の変更があります」と表示したい。useFormで参照するのは？', ['form.isDirty', 'form.processing', 'form.hasErrors', 'form.wasSuccessful'], 0, 'isDirtyはフォームの値が初期値から変わっているかを表します。processingは送信中、hasErrorsは検証エラーの有無、wasSuccessfulは直前の送信の成功を表します。', { inertia: true }),
  choice('bmi2-i-i-3', 'intermediate', 'connection', 'InertiaのLinkで投稿7の削除要求を送るには？', ['<Link href="/posts/7" method="delete">', '<Link href="/posts/7">', '<Link href="/posts/7" method="post">', '<a href="/posts/7" method="delete">'], 0, 'Linkのmethodにdeleteを指定するとDELETE要求になり、GET以外ではbutton要素として描画されます。method省略はGET、postは別の要求です。普通のa要素はmethod属性を解釈しません。', { inertia: true }),
  choice('bmi2-i-i-4', 'intermediate', 'connection', '画像付き投稿のアップロード中に進捗率を表示したい。useFormで参照するのは？', ['form.progress.percentage', 'form.processing', 'form.recentlySuccessful', 'form.errors.image'], 0, 'ファイル送信中はprogressに進捗が入り、percentageで割合を表示できます。processingは送信中かどうかの真偽値だけで割合は分かりません。', { inertia: true }),
  choice('bmi2-i-i-5', 'intermediate', 'connection', 'titleの入力を直し始めたら、titleの検証エラーだけを消したい。適切な呼び出しは？', ["form.clearErrors('title')", "form.reset('title')", 'form.cancel()', 'form.errors = {}'], 0, "clearErrors('title')は指定した項目のエラーだけを消します。reset('title')は入力値を初期値へ戻すもので、入力中の値まで消えます。cancel()は送信の中止です。", { inertia: true }),
];

export const battleQuestionsMoreIntermediateReasons: Record<string, Record<string, string>> = {
  'bmi2-i-i-1': {
    "form.post('/posts')": 'POST /postsは新しい投稿の作成です。投稿7は更新されず、別の投稿が増えます。',
    "form.get('/posts/7')": 'GETは取得の要求で、保存処理には届きません。',
    "form.delete('/posts/7')": 'DELETEは投稿7を削除する要求です。titleは更新されません。',
  },
  'bmi2-i-i-2': {
    'form.processing': 'processingは送信中かどうかを表します。入力が変わったかは分かりません。',
    'form.hasErrors': 'hasErrorsは検証エラーの有無です。未保存の変更があるかとは別の情報です。',
    'form.wasSuccessful': 'wasSuccessfulは直前の送信が成功したかを表します。入力の変化は追いません。',
  },
  'bmi2-i-i-3': {
    '<Link href="/posts/7">': 'methodを省略するとGETで移動するだけで、削除は要求されません。',
    '<Link href="/posts/7" method="post">': 'methodがpostなのでPOST要求になります。resourceルートの削除はDELETEで受け付けます。',
    '<a href="/posts/7" method="delete">': '普通のa要素はmethod属性を解釈しません。ブラウザはGETで移動するだけです。',
  },
  'bmi2-i-i-4': {
    'form.processing': 'processingは送信中かどうかの真偽値です。何パーセント進んだかは分かりません。',
    'form.recentlySuccessful': 'recentlySuccessfulは送信が成功した直後を示す値です。アップロードの進み具合ではありません。',
    'form.errors.image': 'errors.imageは画像の検証エラー文です。進捗の情報は入りません。',
  },
  'bmi2-i-i-5': {
    "form.reset('title')": 'reset()は入力値を初期値に戻します。エラーを消すためのものではなく、入力中のtitleまで失われます。',
    'form.cancel()': 'cancel()は送信中の要求を中止します。表示中のエラーは消えません。',
    'form.errors = {}': 'errorsを丸ごと置き換えるとtitle以外のエラーも消えます。消し方としてもclearErrorsを使うのが基本です。',
  },
};
