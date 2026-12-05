import type { Question } from '../../content';

// 第四章 四天王・機巧侍ステータス（仮）戦。HTTPステータスコードの読み分けと、Laravelの認可（abort・authorize・Gate・Policy）。
// 柱は「401＝誰か分からない」「403＝誰か分かったうえで駄目」の区別。Snippets are not executed. Format follows clownBattleQuestions.ts.
type Wrong = [option: string, reason: string];
let ordinal = 0;
const reasons: Record<string, Record<string, string>> = {};
const battle = (
  id: string, prompt: string, correct: string, wrongs: [Wrong, Wrong, Wrong],
  explanation: string, code: string, difficulty: Question['difficulty'] = 'intermediate',
): Question => {
  const options = [correct, ...wrongs.map(([option]) => option)];
  const answer = ordinal++ % 4;
  options.splice(answer, 0, options.shift()!);
  reasons[id] = Object.fromEntries(wrongs);
  return {
    id, difficulty, topic: 'laravel', kind: 'choice', prompt,
    options: options as [string, string, string, string], answer, reveal: correct, explanation,
    code, filename: '機巧侍戦 / Laravel',
  };
};

export const samuraiBattleQuestions: Question[] = [
  battle('samurai-1',
    '「401……名乗らぬ者に、斬る価値なし」。401 Unauthorized が表すのは？',
    'ログインしておらず、誰なのかが分からない（認証されていない）',
    [
      ['ログインしているが、その操作をする権限がない', 'それは 403 Forbidden です。誰かは分かったうえで「駄目」と言うのが 403、誰か分からないのが 401 です。'],
      ['頼まれたページが存在しない', 'それは 404 Not Found です。'],
      ['サーバーの中で処理が失敗した', 'それは 500 Internal Server Error です。'],
    ],
    '401は「名乗っていない（認証前）」、403は「名乗ったが許されていない（認可で拒否）」。',
    "// 未ログインで API を叩いた\nGET /api/quests\n→ HTTP/1.1 ???",
    'beginner'),
  battle('samurai-2',
    '「403 FORBIDDEN〈禁ジラレシ門〉」。ログイン済みの村人 Rio が、他人の依頼を消そうとした。返すべきステータスは？',
    '403 Forbidden',
    [
      ['401 Unauthorized', 'Rio はログイン済みで、誰かは分かっています。分かったうえで許さないのは 403 です。'],
      ['404 Not Found', '依頼は存在します。（存在自体を隠したい特別な場合を除き）権限がないことは 403 で伝えます。'],
      ['200 OK', '200 は成功です。消してはいけないものを消したことになってしまいます。'],
    ],
    '認証済みで権限がない操作は 403。',
    "// Rio（id: 3）が、Lia（id: 7）の依頼を削除しようとした\nDELETE /quests/42   // quests.villager_id = 7",
    'beginner'),
  battle('samurai-3',
    '「我が名は……404 NOT FOUND」。存在しない番号の依頼を開いたとき、自動で 404 を返す書き方は？',
    'Quest::findOrFail($id)',
    [
      ['Quest::find($id)', 'find は見つからないと null を返すだけです。そのまま使うと null のプロパティを読もうとして 500 になります。'],
      ['Quest::where(\'id\', $id)->get()', 'get は空のコレクションを返すだけで、404 にはなりません。'],
      ['Quest::first()', 'first は条件なしだと先頭の1件を返します。番号の指定すらしていません。'],
    ],
    'findOrFail は見つからなければ ModelNotFoundException を投げ、Laravel が 404 に変換する。',
    "public function show($id)\n{\n    $quest = ???;\n    return view('quests.show', compact('quest'));\n}"),
  battle('samurai-4',
    '「……200。」新しい依頼を API で作成し、成功したことを正確に伝えたい。ふさわしいステータスは？',
    '201 Created',
    [
      ['200 OK', '200 でも動きますが、「新しく作った」ことを伝える専用のコードは 201 です。'],
      ['204 No Content', '204 は本文なしの成功で、削除などで使います。作った依頼を返すなら 201 です。'],
      ['302 Found', '302 は別の場所へのリダイレクトです。API で作成結果を返す用途ではありません。'],
    ],
    '作成に成功したら 201。Laravel ではモデルを返すと作成直後なら 201 になる。',
    "public function store(Request $request)\n{\n    $quest = Quest::create($request->validated());\n    return response()->json($quest, ???);\n}"),
  battle('samurai-5',
    '「301。拙者は、恒久的に移動する」。301 と 302 の違いは？',
    '301 は恒久的な移動、302 は一時的な移動',
    [
      ['301 は成功、302 は失敗', 'どちらも3xx（リダイレクト）で、失敗ではありません。'],
      ['301 はログイン必須、302 は不要', 'ログインは関係ありません。移動が恒久的か一時的かの違いです。'],
      ['違いはなく、どちらも同じ意味', 'ブラウザや検索エンジンは 301 を「住所が変わった」と覚えます。意味が違います。'],
    ],
    'Laravel の redirect() は既定で 302。旧URLを恒久的に移したときは 301。',
    "// 旧住所 /old-guild を /guild へ\nRoute::redirect('/old-guild', '/guild', ???);"),
  battle('samurai-6',
    'コントローラで「持ち主でなければ 403 で門前払い」したい。最も素直な一行は？',
    'abort_if($quest->villager_id !== $request->user()->id, 403);',
    [
      ['abort_if($quest->villager_id !== $request->user()->id, 401);', '相手はログイン済みで誰かは分かっています。持ち主でないことは 403 です。'],
      ['return redirect(\'/\');', '黙ってトップへ戻すだけでは、権限がないことが伝わりません。'],
      ['abort_if($quest->villager_id === $request->user()->id, 403);', '条件が逆です。持ち主のほうを追い返してしまいます。'],
    ],
    'abort_if(条件, 403) で条件が真なら 403 を返して処理を止める。',
    "public function destroy(Request $request, Quest $quest)\n{\n    ???\n    $quest->delete();\n}"),
  battle('samurai-7',
    '「誰が何をしてよいか」をモデルごとにまとめる Laravel の仕組みは？',
    'Policy（ポリシー）',
    [
      ['Middleware の auth', 'auth はログインしているか（認証）を確かめるだけです。誰が何をしてよいか（認可）までは決めません。'],
      ['Validation（バリデーション）', 'バリデーションは入力の形が正しいかを確かめる仕組みで、権限は判定しません。'],
      ['Migration（マイグレーション）', 'マイグレーションはテーブルの設計図です。'],
    ],
    'Policy は QuestPolicy の update/delete などのメソッドに「許すか」を書き、モデルに結びつける。',
    "// php artisan make:policy QuestPolicy --model=Quest\nclass QuestPolicy\n{\n    public function delete(Villager $user, Quest $quest): bool\n    {\n        return $user->id === $quest->villager_id;\n    }\n}"),
  battle('samurai-8',
    'QuestPolicy の delete を使い、許されなければ自動で 403 を返す。コントローラの一行は？',
    '$this->authorize(\'delete\', $quest);',
    [
      ['$this->authorize(\'delete\');', '判定に使う $quest を渡していません。誰の依頼かが分からず、持ち主かどうか判定できません。'],
      ['Gate::allows(\'delete\', $quest);', 'allows は true/false を返すだけで、止めてはくれません。結果を使わなければ素通りです。'],
      ['$quest->delete(\'authorize\');', 'これは依頼を消す命令です。権限の確認になっていません。'],
    ],
    'authorize は許されなければ AuthorizationException を投げ、Laravel が 403 に変換する。',
    "public function destroy(Quest $quest)\n{\n    ???\n    $quest->delete();\n    return redirect('/quests');\n}"),
  battle('samurai-9',
    '依頼の登録で、必須の title を空のまま API に送った。Laravel のバリデーションが返すのは？',
    '422 Unprocessable Content',
    [
      ['403 Forbidden', '権限の問題ではありません。入力の中身が規則を満たしていないので 422 です。'],
      ['404 Not Found', '送り先は存在します。中身が正しくないことは 422 で伝えます。'],
      ['500 Internal Server Error', 'サーバーの故障ではありません。入力の誤りは利用者側の 4xx です。'],
    ],
    'API（JSONを求めるリクエスト）で validate に失敗すると、エラー内容つきの 422。',
    "$request->validate([\n    'title' => 'required|max:50',\n]);\n// 送信: { \"title\": \"\" }"),
  battle('samurai-10',
    '「500……内なる刃が、乱れておる……」。500 が表すのは？',
    'サーバー側のコードで想定外のエラーが起きた',
    [
      ['利用者の入力が間違っている', '入力の誤りは 422 など 4xx です。5xx はサーバー側の問題です。'],
      ['ログインしていない', 'それは 401 です。'],
      ['ページが見つからない', 'それは 404 です。'],
    ],
    '4xx は「頼み方が悪い（利用者側）」、5xx は「受け手が壊れた（サーバー側）」。',
    "public function show($id)\n{\n    $quest = Quest::find($id);   // 見つからず null\n    return $quest->title;         // null のプロパティを読む\n}",
    'beginner'),
];

export const samuraiBattleSet: string[] = samuraiBattleQuestions.map(({ id }) => id);
export const samuraiBattleReasons: Record<string, Record<string, string>> = reasons;
