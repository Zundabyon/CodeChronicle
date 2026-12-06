import type { Question } from '../../content';

// 第四章 四天王・機巧侍ステータス（仮）戦（Rails 版）。HTTPステータスコードの読み分けと、Rails の認可
// （before_action・current_user で絞った find・head :forbidden・rescue_from）。柱は「401＝誰か分からない」「403＝誰か分かったうえで駄目」。
// 手本は ../laravel/samuraiBattleQuestions.ts。Rails 7.1 以降。Snippets are not executed.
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
    id, difficulty, topic: 'rails', kind: 'choice', prompt,
    options: options as [string, string, string, string], answer, reveal: correct, explanation,
    code, filename: '機巧侍戦 / Rails',
  };
};

export const samuraiBattleQuestions: Question[] = [
  battle('rails-samurai-1',
    '「401……名乗らぬ者に、斬る価値なし」。401 Unauthorized が表すのは？',
    'ログインしておらず、誰なのかが分からない（認証されていない）',
    [
      ['ログインしているが、その操作をする権限がない', 'それは 403 Forbidden です。誰かは分かったうえで「駄目」と言うのが 403、誰か分からないのが 401 です。'],
      ['頼まれたページが存在しない', 'それは 404 Not Found です。'],
      ['サーバーの中で処理が失敗した', 'それは 500 Internal Server Error です。'],
    ],
    '401は「名乗っていない（認証前）」、403は「名乗ったが許されていない（認可で拒否）」。Rails では head :unauthorized で 401 を返せる。',
    '# 未ログインで API を呼んだ\nGET /api/quests\n→ HTTP/1.1 401 Unauthorized',
    'beginner'),
  battle('rails-samurai-2',
    '「403 FORBIDDEN〈禁ジラレシ門〉」。ログイン済みの村人 Rio が、村長しか入れない倉庫の管理画面を開こうとした。返すべきステータスは？',
    '403 Forbidden',
    [
      ['401 Unauthorized', 'Rio はログイン済みで、誰かは分かっています。分かったうえで許さないのは 403 です。'],
      ['404 Not Found', '管理画面は存在します。（存在自体を隠したい特別な場合を除き）権限がないことは 403 で伝えます。'],
      ['200 OK', '200 は成功です。入ってはいけない画面を見せたことになってしまいます。'],
    ],
    '認証済み（誰か分かっている）で権限がない操作は 403。Rails では head :forbidden で返せる。',
    '# Rio（村人）がログイン済みで開いた。管理画面は村長だけのもの\nGET /admin/storehouse',
    'beginner'),
  battle('rails-samurai-3',
    '依頼の登録 API で、必須の title を空のまま送った。モデルの検証で保存に失敗したとき、返すべきステータスは？',
    '422 Unprocessable Content（:unprocessable_entity）',
    [
      ['403 Forbidden（:forbidden）', '権限の問題ではありません。入力の中身が規則を満たしていないので 422 です。'],
      ['404 Not Found（:not_found）', '送り先は存在します。中身が正しくないことは 422 で伝えます。'],
      ['500 Internal Server Error（:internal_server_error）', 'サーバーの故障ではありません。入力の誤りは利用者側の 4xx です。'],
    ],
    '検証に失敗したら、エラー内容を付けて 422 を返す。Rails 7 の雛形は :unprocessable_entity と書く。新しい Rails（Rack 3.1 以降）では同じ 422 を :unprocessable_content と書く。',
    '# Quest は validates :title, presence: true\ndef create\n  @quest = current_user.quests.new(quest_params)\n  if @quest.save\n    render json: @quest, status: :created\n  else\n    render json: @quest.errors, status: ???\n  end\nend'),
  battle('rails-samurai-4',
    '「……200。」新しい依頼を API で作成し、成功したことを正確に伝えたい。??? に入るのは？',
    ':created（201 Created）',
    [
      [':ok（200 OK）', '200 でも動きますが、「新しく作った」ことを伝える専用のコードは 201 です。'],
      [':no_content（204 No Content）', '204 は本文なしの成功で、削除などで使います。作った依頼を返すなら 201 です。'],
      [':see_other（303 See Other）', '303 は「別の場所を GET で見に行って」というリダイレクトで、画面の削除後などで使います。作成結果を返す API の用途ではありません。'],
    ],
    '作成に成功したら 201。render json: @quest, status: :created と書く。status を省くと 200 になる。',
    'def create\n  @quest = current_user.quests.create!(quest_params)\n  render json: @quest, status: ???\nend'),
  battle('rails-samurai-5',
    '「301。拙者は、恒久的に移動する」。301 と 302 の違いは？',
    '301 は恒久的な移動、302 は一時的な移動',
    [
      ['301 は成功、302 は失敗', 'どちらも3xx（リダイレクト）で、失敗ではありません。'],
      ['301 はログイン必須、302 は不要', 'ログインは関係ありません。移動が恒久的か一時的かの違いです。'],
      ['違いはなく、どちらも同じ意味', 'ブラウザや検索エンジンは 301 を「住所が変わった」と覚えます。意味が違います。'],
    ],
    'コントローラの redirect_to は既定で 302（一時的）。routes.rb の redirect(...) は既定で 301（恒久的）。旧URLを恒久的に移したときは 301。',
    '# config/routes.rb：旧住所 /old-guild を /guild へ（既定で 301）\nget "/old-guild", to: redirect("/guild")\n\n# コントローラ：保存のあと詳細へ（既定で 302）\nredirect_to @quest'),
  battle('rails-samurai-6',
    'edit・update・destroy の前に、自分の依頼だけを取り出したい。他人の依頼に手を出させない ??? は？',
    'current_user.quests.find(params[:id])',
    [
      ['Quest.find(params[:id])', '番号さえ合えば誰の依頼でも取り出せます。URL の番号を書き換えれば他人の依頼を消せてしまいます。'],
      ['current_user.quests.find_by(id: params[:id])', '自分の依頼に絞れていますが、見つからないと nil を返すだけで止まりません。後の @quest.destroy で nil に命令して 500 になります。'],
      ['current_user.quests', '自分の依頼の集まり全体で、1件に絞っていません。@quest.update などが1件の依頼として動きません。'],
    ],
    'current_user.quests から find すると、自分の依頼の中だけを探す。他人の依頼の番号なら見つからず ActiveRecord::RecordNotFound になり、処理はそこで止まる。before_action で edit・update・destroy の前に通す。',
    'class QuestsController < ApplicationController\n  before_action :require_login\n  before_action :set_quest, only: %i[edit update destroy]\n\n  private\n\n  def set_quest\n    @quest = ???\n  end\nend'),
  battle('rails-samurai-7',
    'ログイン済みの Rio が、Lia の依頼42番の編集画面を開いた。set_quest がこのとき、本番環境で Rio に返るステータスは？',
    '404 Not Found（他人の依頼は「見つからない」扱いになる）',
    [
      ['403 Forbidden', '403 を返すには、見つけたうえで持ち主を確かめ head :forbidden などと書く必要があります。ここでは Rio の依頼の中から探すので、そもそも見つかりません。'],
      ['401 Unauthorized', 'Rio はログイン済みで、require_login も通っています。誰か分からないわけではありません。'],
      ['200 OK', 'Rio の依頼の中に42番はないので、find は例外を起こし、編集画面は表示されません。'],
    ],
    'find が見つけられないと ActiveRecord::RecordNotFound が起き、本番環境の Rails はこれを 404 として返す（開発環境ではエラー画面が出る）。他人の依頼が「あること」自体を隠せる。存在は見せて権限がないと伝えたいなら 403 を選ぶ。',
    '# quests: 42番の持ち主は Lia\ndef set_quest\n  @quest = current_user.quests.find(params[:id])\nend\n\n# Rio が開いた\nGET /quests/42/edit'),
  battle('rails-samurai-8',
    '依頼があることは隠さず、持ち主でなければ 403 で門前払いしたい。??? に入る一行は？',
    'return head :forbidden unless @quest.villager_id == current_user.id',
    [
      ['head :forbidden unless @quest.villager_id == current_user.id', 'head は応答を決めるだけで処理は止まりません。そのまま destroy まで進んで他人の依頼が消え、最後の redirect_to では二重の応答としてエラーにもなります。'],
      ['return head :unauthorized unless @quest.villager_id == current_user.id', '相手はログイン済みで誰かは分かっています。持ち主でないことは 403 です。'],
      ['return head :forbidden if @quest.villager_id == current_user.id', '条件が逆です。持ち主のほうを追い返し、他人には消させてしまいます。'],
    ],
    'head :forbidden で 403 の応答を決め、return でアクションを抜ける。return を忘れると後ろの処理が動く。',
    'def destroy\n  @quest = Quest.find(params[:id])\n  ???\n  @quest.destroy\n  redirect_to quests_path, status: :see_other\nend'),
  battle('rails-samurai-9',
    'どのアクションで NotOwner が起きても、まとめて 403 を返したい。??? に入るのは？',
    'rescue_from',
    [
      ['before_action', 'before_action はアクションの前に決まったメソッドを動かすだけで、起きた例外を受け止めません。'],
      ['after_action', 'after_action はアクションが無事に終わったあとに動きます。例外で止まったときの受け皿にはなりません。'],
      ['skip_before_action', '親のクラスで決めた before_action を外すための書き方です。例外は受け止めません。'],
    ],
    'rescue_from 例外クラス, with: :メソッド名 で、コントローラのどこで起きた例外も一か所で受け止め、応答を決められる。',
    'class NotOwner < StandardError; end\n\nclass ApplicationController < ActionController::Base\n  ??? NotOwner, with: :forbidden\n\n  private\n\n  def forbidden\n    head :forbidden\n  end\nend'),
  battle('rails-samurai-10',
    '「500……内なる刃が、乱れておる……」。500 が表すのは？',
    'サーバー側のコードで想定外のエラーが起きた',
    [
      ['利用者の入力が間違っている', '入力の誤りは 422 など 4xx です。5xx はサーバー側の問題です。'],
      ['ログインしていない', 'それは 401 です。'],
      ['ページが見つからない', 'それは 404 です。'],
    ],
    '4xx は「頼み方が悪い（利用者側）」、5xx は「受け手が壊れた（サーバー側）」。このコードは find_by が nil を返したまま title を読み、NoMethodError で 500 になる。find なら見つからないとき 404 になる。',
    'def show\n  quest = Quest.find_by(id: params[:id])   # 見つからず nil\n  render plain: quest.title                 # nil に title を聞く\nend',
    'beginner'),
];

export const samuraiBattleSet: string[] = samuraiBattleQuestions.map(({ id }) => id);
export const samuraiBattleReasons: Record<string, Record<string, string>> = reasons;
export const samuraiBattleGenres: Record<string, string> = {
  'rails-samurai-1': 'authz', 'rails-samurai-2': 'authz', 'rails-samurai-3': 'http-semantics', 'rails-samurai-4': 'http-semantics',
  'rails-samurai-5': 'http-semantics', 'rails-samurai-6': 'authz', 'rails-samurai-7': 'authz', 'rails-samurai-8': 'authz',
  'rails-samurai-9': 'authz', 'rails-samurai-10': 'http-semantics',
};
