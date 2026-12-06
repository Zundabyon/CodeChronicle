import type { Question } from '../../content';

// Ruby on Rails パック：通常の敵用「データ操作と安全」（担当D）。Rails 7.1 以降の書き方。
// ジャンルは docs/architecture/question-genres.md（genres.json の id）。
type Wrong = [option: string, reason: string];
let ordinal = 0;
const reasons: Record<string, Record<string, string>> = {};
const genres: Record<string, string> = {};

const place = (id: string, correct: string, wrongs: [Wrong, Wrong, Wrong]) => {
  const options = [correct, ...wrongs.map(([option]) => option)];
  const answer = ordinal++ % 4;
  options.splice(answer, 0, options.shift()!);
  reasons[id] = Object.fromEntries(wrongs);
  return { options: options as [string, string, string, string], answer };
};
const q = (
  id: string, difficulty: Question['difficulty'], prompt: string, correct: string, wrongs: [Wrong, Wrong, Wrong],
  explanation: string, code?: string, filename?: string,
): Question => ({
  id, difficulty, topic: 'rails', kind: 'choice', prompt, ...place(id, correct, wrongs),
  reveal: correct, explanation, ...(code ? { code, filename: filename ?? 'Rails' } : {}),
});
const fc = (
  id: string, difficulty: Question['difficulty'], prompt: string, code: string, filename: string,
  correct: string, wrongs: [Wrong, Wrong, Wrong], explanation: string,
): Question => ({
  id, difficulty, topic: 'rails', kind: 'fill-choice', prompt, code, filename, ...place(id, correct, wrongs),
  reveal: correct, explanation,
});
const fi = (
  id: string, difficulty: Question['difficulty'], prompt: string, code: string, filename: string,
  answer: string, explanation: string,
): Question => ({
  id, difficulty, topic: 'rails', kind: 'fill-input', prompt, code, filename, accepted: [answer], reveal: answer, explanation,
});
const g = (genre: string, list: Question[]) => {
  for (const question of list) genres[question.id] = genre;
  return list;
};

export const dataQuestions: Question[] = [
  // ── data-read：探す・絞る・並べる ──
  ...g('data-read', [
    q('rails-d-1', 'beginner', '依頼を番号（id）の小さい順に並べたときの、最初の1件を取り出したい。書き方は？', 'Quest.first',
      [['Quest.last', 'last は番号の一番大きい、最後の1件です。'],
       ['Quest.find(1)', '番号1の依頼が消されていると例外になります。「最初の1件」とは限りません。'],
       ['Quest.all', 'all はすべての依頼の集まりで、1件ではありません。']],
      'first は主キーの順で最初の1件を返し、1件もなければ nil を返す。番号を決めて探すなら find、条件で探すなら find_by。'),
    fc('rails-d-2', 'beginner', '名前で村人を1人探す。いなければ nil を受け取って else に進みたい。①に入るのは？',
`class VillagersController < ApplicationController
  def search
    @villager = Villager.【①】(name: params[:name])

    if @villager
      redirect_to @villager
    else
      flash.now[:alert] = "その名前の村人はいません"
      render :search
    end
  end
end`, 'app/controllers/villagers_controller.rb', 'find_by',
      [['find', 'find は主キーで探すメソッドです。名前のような条件では使わず、見つからなければ例外になります。'],
       ['where', 'where は0件でも空の集まりを返します。Ruby では空の集まりも「真」なので、else に進みません。'],
       ['find_by!', 'find_by! は見つからないと例外を起こすので、nil を受け取って分岐する形になりません。']],
      'find_by は条件に合う最初の1件、なければ nil を返す。if で nil を確かめて分岐できる。'),
    q('rails-d-3', 'beginner', 'Quest.where(status: "open") が返すものは？', '条件に合う依頼の集まり（0件なら空の集まり）',
      [['条件に合う最初の1件', '最初の1件だけが欲しいときは find_by や where(...).first を使います。'],
       ['0件なら nil', 'where は0件でも nil ではなく、空の集まりを返します。'],
       ['条件に合う依頼があるかどうかの true / false', 'あるかどうかを知るには exists? を使います。']],
      'where は ActiveRecord::Relation（条件付きの集まり）を返す。each で1件ずつ取り出したり、order や limit をつなげたりできる。'),
    q('rails-d-4', 'intermediate', '「竜退治」という依頼はまだない。次のコードを実行するとどうなる？', 'quest が nil なので、title を呼んだところで NoMethodError になる',
      [['find_by の行で ActiveRecord::RecordNotFound になる', '例外を起こすのは find や find_by! です。find_by は nil を返します。'],
       ['quest.title が空の文字列 "" を返す', '空の Quest ができるわけではありません。quest そのものが nil です。'],
       ['quest.title が nil を返して、そのまま進む', 'nil に対して title は呼べません。nil の中身を読む前に止まります。']],
      'find_by は見つからないと nil。nil に title を呼ぶと NoMethodError（undefined method for nil）になる。使う前に if quest で確かめるか、必ずあるなら find_by! にする。',
      'quest = Quest.find_by(title: "竜退治")\nputs quest.title', 'bin/rails console'),
    q('rails-d-5', 'intermediate', '報酬 reward が大きい順に、上位3件の依頼を取り出したい。書き方は？', 'Quest.order(reward: :desc).limit(3)',
      [['Quest.order(:reward).limit(3)', 'order(:reward) は小さい順（昇順）です。報酬の少ない3件になります。'],
       ['Quest.order(reward: :desc).first', 'first は1件だけを返します。3件は取れません。'],
       ['Quest.maximum(:reward)', 'maximum は一番大きい報酬の「数」だけを返し、依頼は返しません。']],
      'order(列: :desc) で大きい順、limit(n) で先頭n件。SQL の ORDER BY reward DESC LIMIT 3 になる。'),
    q('rails-d-6', 'intermediate', '村人の名前だけを、文字列の配列で欲しい。書き方は？', 'Villager.pluck(:name)',
      [['Villager.select(:name)', 'select は name だけを読んだ Villager オブジェクトの集まりを返します。文字列の配列ではありません。'],
       ['Villager.all', 'all は全項目を持つ Villager オブジェクトの集まりです。'],
       ['Villager.order(:name)', 'order は並べ替えるだけで、返すのは Villager オブジェクトの集まりです。']],
      'pluck はその場で問い合わせ、指定した列の値を Ruby の配列で返す（例：["Rio", "Yuna"]）。オブジェクトを作らないぶん軽い。'),
    q('rails-d-7', 'intermediate', 'Quest.where(status: "open").where(rank: "B") の条件は？', 'status が open、かつ rank が B',
      [['status が open、または rank が B', 'where をつなげると AND になります。OR にしたいときは or を使います。'],
       ['後の where が前を上書きし、rank が B だけ', 'where は上書きせず、条件を足していきます。'],
       ['status が open の最初の1件のうち、rank が B なら返す', 'where は1件に絞りません。条件に合う全件の集まりです。']],
      'where をつなげると条件は AND で重なる。SQL は WHERE status = \'open\' AND rank = \'B\'。'),
    q('rails-d-8', 'intermediate', '詳細ページ show の Quest.find(params[:id]) に、存在しない番号が来た。開発環境と本番環境での見え方の違いは？', '開発環境では原因の分かるエラー画面、本番環境では 404 のページになる',
      [['どちらの環境でも 500 のエラーになる', 'Rails は RecordNotFound を「見つからない」として扱い、本番では 404 に変えて返します。'],
       ['開発環境では 404 のページ、本番環境では原因の分かるエラー画面になる', '逆です。原因の詳細を外の人に見せないよう、本番では 404 のページだけを出します。'],
       ['どちらの環境でも 200 OK と空のページになる', 'find は空の結果を返さず、例外を起こします。']],
      'find の RecordNotFound は、開発中は原因を調べやすいエラー画面になり、本番では public/404.html などの 404 のページになる。存在しない番号への応答を自分で書かずに済む。'),
    q('rails-d-9', 'intermediate', 'rank が A または S の依頼をまとめて取り出したい。書き方は？', 'Quest.where(rank: ["A", "S"])',
      [['Quest.where(rank: "A").where(rank: "S")', 'where をつなげると AND です。rank が A かつ S の依頼はないので0件です。'],
       ['Quest.find_by(rank: ["A", "S"])', 'find_by は最初の1件しか返しません。'],
       ['Quest.where(rank: "A" || "S")', 'Ruby が先に "A" || "S" を計算して "A" になるので、A だけを探します。']],
      'where に配列を渡すと SQL の IN になる（rank IN (\'A\', \'S\')）。'),
    q('rails-d-10', 'intermediate', '未完了の依頼が1件でもあるかを、true / false で知りたい。書き方は？', 'Quest.where(done: false).exists?',
      [['Quest.where(done: false).count', 'count は件数の数字を返します。Ruby では 0 も「真」なので、if に渡すと0件でも通ります。'],
       ['Quest.where(done: false)', '集まりそのものは、0件でも Ruby では「真」として扱われます。'],
       ['Quest.where(done: false).pluck(:id)', '配列が返ります。Ruby では空の配列も「真」です。']],
      'exists? は1件でもあれば true、なければ false を返し、1件見つけた時点で問い合わせを終える。Ruby で偽になるのは nil と false だけ、という点に注意。'),
    q('rails-d-11', 'intermediate', '名前が Rio の村人を探し、いなければ例外を起こして処理を止めたい。書き方は？', 'Villager.find_by!(name: "Rio")',
      [['Villager.find_by(name: "Rio")', 'いなければ nil を返すだけで、例外にはなりません。'],
       ['Villager.find("Rio")', 'find は主キー（id）で探します。"Rio" を番号として探すことになります。'],
       ['Villager.where(name: "Rio").first', 'いなければ nil を返すだけで、例外にはなりません。']],
      'find_by! は find_by と同じ条件で探し、見つからなければ ActiveRecord::RecordNotFound を起こす。「必ずあるはず」の場面で使う。'),
    q('rails-d-12', 'advanced', '検索画面では「該当なし」も正常な結果として表示したい。詳細ページ /villagers/:id では、ない番号なら404にしたい。組み合わせとして適切なのは？', '検索は find_by で nil を分岐し、詳細は find に任せる',
      [['検索も詳細も find を使う', '検索で該当がないと例外になり、「該当なし」を画面に出す前に404のページになります。'],
       ['検索も詳細も find_by を使う', '詳細で nil のままビューへ進むと、中身を読むところで NoMethodError になり、404ではなく500になります。'],
       ['検索は find_by!、詳細は find_by を使う', '組み合わせが逆です。検索で例外、詳細で nil になります。']],
      '「ないのが普通」なら nil を返す find_by で分岐し、「ないのは異常」なら例外を起こす find / find_by! に任せる。どちらを選ぶかは、見つからないことが正常かどうかで決める。'),
    q('rails-d-13', 'advanced', '村人が10万人いる。全員の Villager オブジェクトを1人ずつメール処理に渡したい。順番は問わないが、メモリを使いすぎたくない。書き方は？', 'Villager.find_each { |villager| ... }',
      [['Villager.all.each { |villager| ... }', 'all.each は10万人分を一度に読み込んでから回すので、メモリを大きく使います。'],
       ['Villager.pluck(:email).each { |email| ... }', 'メールアドレスの配列しか得られず、Villager オブジェクトを渡せません。'],
       ['Villager.limit(1000).each { |villager| ... }', '先頭の1000人で終わり、残りの村人に届きません。']],
      'find_each は既定で1000件ずつ読み込んで回すので、全件を一度にメモリへ載せない。代わりに主キー順で回るため、order で決めた順番は使えない。今回は順番を問わないので合う。'),
    q('rails-d-14', 'advanced', '鍛冶ギルドの村人（何万人もいる）が持つ依頼を取り出したい。問い合わせを1回で済ませ、大きな配列を Ruby 側に作りたくない。書き方は？', 'Quest.where(villager_id: Villager.where(guild: "鍛冶").select(:id))',
      [['Quest.where(villager_id: Villager.where(guild: "鍛冶").pluck(:id))', 'pluck はその場で問い合わせて、何万件の番号の配列を Ruby 側に作り、それをもう一度送ります。問い合わせは2回です。'],
       ['Quest.where(villager_id: Villager.where(guild: "鍛冶").map(&:id))', '村人のオブジェクトを全部読み込んでから番号を集めるので、さらに重くなります。'],
       ['Quest.where(villager_id: Villager.find_by(guild: "鍛冶").id)', 'find_by は1人しか返さないので、その1人の依頼だけになります。']],
      'まだ実行していない集まり（select(:id)）を where に渡すと、SQL の副問い合わせ（IN (SELECT id ...)）になり、1回で済む。pluck は「すぐ配列が欲しい」ときに使う。'),
  ]),

  // ── data-create：作って保存する ──
  ...g('data-create', [
    q('rails-d-15', 'beginner', 'quest = Quest.new(title: "薬草採り") を実行した直後の状態は？', 'まだデータベースには保存されていない',
      [['データベースに保存され、番号（id）が振られている', '保存までするのは create です。new はオブジェクトを作るだけです。'],
       ['検証が実行され、エラーがあれば例外になる', '検証が動くのは save などで保存しようとしたときです。'],
       ['quests テーブルが作られる', 'テーブルを作るのはマイグレーションです。']],
      'new はメモリ上にオブジェクトを作るだけ。save を呼んで初めて INSERT される。new + save をひとまとめにしたのが create。'),
    fi('rails-d-16', 'beginner', '①に、保存に成功すれば true、検証に失敗すれば false を返すメソッドを入れてください。',
`class QuestsController < ApplicationController
  def new
    @quest = Quest.new
  end

  def create
    @quest = Quest.new(quest_params)

    if @quest.【①】
      redirect_to @quest, notice: "依頼を出しました"
    else
      render :new, status: :unprocessable_entity
    end
  end
end`, 'app/controllers/quests_controller.rb', 'save',
      'save は検証を通れば保存して true、通らなければ保存せず false を返す。だから if で成功と失敗を分けられる。save! は失敗すると例外を起こすので、この形には合わない。新しい Rails では status: :unprocessable_content と書く（どちらも 422）。'),
    q('rails-d-17', 'beginner', '初期データを作るとき、検証に失敗したら例外にして、すぐ気づきたい。書き方は？', 'Quest.create!(title: "薬草採り")',
      [['Quest.create(title: "薬草採り")', 'create は失敗しても例外にならず、保存されていないオブジェクトを返すだけです。'],
       ['Quest.new(title: "薬草採り")', 'new は保存しません。'],
       ['Quest.save!(title: "薬草採り")', 'save! は作ったオブジェクトに呼ぶメソッドで、Quest クラスに直接は呼べません。']],
      '! の付いた create! / save! は、検証に失敗すると ActiveRecord::RecordInvalid を起こす。付かないほうは失敗を戻り値で知らせる。'),
    q('rails-d-18', 'intermediate', 'Quest に validates :title, presence: true がある。quest = Quest.create(title: "") の quest は？', '保存されていない Quest（quest.persisted? が false、quest.errors にエラーが入る）',
      [['nil', 'create は失敗しても nil ではなく、作ろうとしたオブジェクトを返します。'],
       ['false', 'false を返すのは save です。create はオブジェクトを返します。'],
       ['ActiveRecord::RecordInvalid が起きて代入されない', '例外を起こすのは create! です。']],
      'create は成否にかかわらずオブジェクトを返す。保存できたかは persisted?、理由は errors で確かめる。if Quest.create(...) と書くと、失敗しても真になるので注意。'),
    q('rails-d-19', 'intermediate', 'Rails の雛形の create アクションが、save! ではなく if @quest.save と書いている理由は？', '入力ミスによる検証の失敗は普通に起きることなので、例外にせず分岐してフォームを出し直すため',
      [['save! より save のほうが保存が速いから', '速さは変わりません。違いは失敗の知らせ方（戻り値か例外か）です。'],
       ['save は検証をしないから', 'save も検証をします。検証を飛ばすのは save(validate: false) などです。'],
       ['save! はコントローラの中では使えないから', 'どこでも使えます。ただ失敗すると例外になるので、捕まえる処理が別に要ります。']],
      '利用者の入力ミスは想定内の出来事なので、戻り値で分岐する save が合う。「失敗するはずがない」場面（初期データや、トランザクションの中）では save! / create! で失敗を見逃さない。'),
    q('rails-d-20', 'intermediate', 'Villager has_many :quests。村人 rio の依頼として、新しい依頼を保存したい。書き方は？', 'rio.quests.create(title: "薬草採り")',
      [['Quest.create(title: "薬草採り")', 'villager_id が空のままです。belongs_to :villager は既定で相手が必須なので、保存に失敗します。'],
       ['rio.quests.new(title: "薬草採り")', 'villager_id は入りますが、new なので保存はされません。'],
       ['rio.create(quests: "薬草採り")', '村人に create というメソッドはなく、依頼は作れません。']],
      '関連を通して create すると、外部キー villager_id が自動で入る。保存前に形だけ作りたいなら rio.quests.new（build も同じ）。'),
    q('rails-d-21', 'intermediate', 'quest = Quest.new(title: "薬草採り") のあと、まだ save していない。quest.id は？', 'nil',
      [['0', '番号は保存したときにデータベースが振ります。0 が入るわけではありません。'],
       ['次に使われる番号（予約される）', '保存前に番号を予約する仕組みはありません。'],
       ['ActiveRecord::RecordNotFound が起きる', 'id を読むだけで例外にはなりません。']],
      '保存前は id が nil で、new_record? が true。save に成功すると id が入り、persisted? が true になる。'),
    q('rails-d-22', 'intermediate', '1万件の品物 Item を Item.insert_all(rows) でまとめて入れた。Item の validates はどうなる？', '実行されない（検証もコールバックも飛ばして入れる）',
      [['実行され、失敗した行だけ飛ばされる', 'insert_all はモデルの検証を通さず、SQL で直接入れます。'],
       ['実行され、1件でも失敗すると全部入らない', '検証そのものが動きません。止めるのはデータベースの制約だけです。'],
       ['実行されるが、エラーは無視される', '検証は呼ばれもしません。']],
      'insert_all は速い代わりに、検証・コールバックを通らない。正しさを守れるのは NOT NULL や一意インデックスなどデータベースの制約だけになる。'),
    q('rails-d-23', 'intermediate', '名前が Yuna の村人がいれば取り出し、いなければ作って保存したい。書き方は？', 'Villager.find_or_create_by(name: "Yuna")',
      [['Villager.find_by(name: "Yuna")', 'いなければ nil を返すだけで、作りません。'],
       ['Villager.create(name: "Yuna")', 'いてもいなくても毎回作るので、同じ名前の村人が増えていきます。'],
       ['Villager.find_or_initialize_by(name: "Yuna")', 'いなければ作りますが、new と同じで保存はしません。']],
      'find_or_create_by は探して、なければ create する。保存しない版が find_or_initialize_by。'),
    q('rails-d-24', 'advanced', 'db/seeds.rb で品物 Item の初期データを1万件入れる。できるだけ速く入れたいが、空の名前や重複した名前のような誤ったデータは入れたくない。適切なのは？', 'insert_all で入れ、正しさは NOT NULL や一意インデックスなど DB の制約で守る',
      [['Item.create!(...) で1件ずつ入れる', '誤りは例外で止まりますが、1万回の INSERT と検証・コールバックを通るので遅くなります。'],
       ['insert_all で入れ、DB の制約は付けない', '速いですが、検証を通らないので誤ったデータもそのまま入ります。'],
       ['Item.create(...) で1件ずつ入れる', '遅いうえに、失敗しても例外にならず、入らなかった品物に気づけません。']],
      'insert_all は検証とコールバックを通らない代わりに速い。モデルの検証に頼れないので、正しさは DB の制約（null: false、一意インデックス）で守り、違反すれば例外で止める。件数が少なく速さが要らないなら create! で1件ずつ入れるのが分かりやすい。'),
    q('rails-d-25', 'advanced', 'ログイン中の利用者（Current.user、User has_many :quests）が依頼を出すフォーム。依頼が誰のものかを、送られてきた値で書き換えられないようにしたい。適切なのは？', 'permit に user_id を入れず、Current.user.quests.create(quest_params) で作る',
      [['permit(:title, :user_id) で受け取り、Quest.create(quest_params) で作る', 'フォームの値は送る側が自由に変えられます。user_id を書き換えれば、他人の名前で依頼を出せます。'],
       ['hidden の入力欄に user_id を入れておく', '画面に隠しても、送る値は書き換えられます。'],
       ['permit! で全部受け取り、保存後に villager_id を確かめる', '保存した時点で他人の名前の依頼ができています。permit! は受け取る項目を絞らない書き方です。']],
      '「誰のものか」は送られた値ではなく、サーバ側が知っているログイン中の利用者から決める。関連を通して作れば user_id は自動で入る。Current.user は Rails 8 の認証ジェネレータで作られる書き方（他の仕組みでは current_user などと呼ぶ）。'),
  ]),

  // ── data-update：書き換える ──
  ...g('data-update', [
    q('rails-d-26', 'beginner', 'quest.update(title: "薬草採り") が返す値は？', '保存できれば true、検証に失敗すれば false',
      [['書き換えたあとの Quest', 'update は true / false を返します。オブジェクトは quest 自身が変わっています。'],
       ['いつも true', '検証に失敗すると false です。'],
       ['失敗すると例外、成功すると nil', '例外を起こすのは update! です。']],
      'update は「値を入れて save する」のと同じ。だから save と同じく true / false を返し、if で分岐できる。'),
    q('rails-d-27', 'beginner', '編集フォームから送られた変更で依頼を保存し、成功したら詳細へ移る。??? に入るのは？', '@quest.update(quest_params)',
      [['@quest.save(quest_params)', 'save は書き換える値を受け取りません。'],
       ['Quest.update_all(quest_params)', 'すべての依頼を同じ内容に書き換えてしまいます。'],
       ['@quest.assign_attributes(quest_params)', '値を入れるだけで保存しません。']],
      'update は値を入れて保存し、成否を true / false で返す。失敗なら render :edit で入力とエラーを出し直す。新しい Rails では status: :unprocessable_content と書く（どちらも 422）。',
      'def update\n  if ???\n    redirect_to @quest\n  else\n    render :edit, status: :unprocessable_entity\n  end\nend', 'app/controllers/quests_controller.rb'),
    q('rails-d-28', 'beginner', '依頼を書き換えるとき、検証に失敗したら例外にして処理を止めたい。書き方は？', 'quest.update!(title: "薬草採り")',
      [['quest.update(title: "薬草採り")', '失敗しても false を返すだけで、例外にはなりません。'],
       ['Quest.update_all(title: "薬草採り")', '検証をせず、しかも全件を書き換えます。'],
       ['quest.update_attribute(:title, "薬草採り")', 'update_attribute は検証を飛ばして保存します。']],
      'update! は検証に失敗すると ActiveRecord::RecordInvalid を起こす。トランザクションの中など、失敗を見逃したくない場面で使う。'),
    q('rails-d-29', 'intermediate', 'Quest.where(done: false).update_all(status: "closed") について正しい説明は？', '1回の SQL でまとめて書き換え、検証もコールバックも動かない',
      [['1件ずつ読み込んで、それぞれに update を呼ぶ', '読み込まずに UPDATE 文を1回送るだけです。だから速いのです。'],
       ['検証は動くが、コールバックは動かない', '検証も動きません。'],
       ['where の条件を無視して全件を書き換える', 'where で絞った範囲だけが書き換わります。']],
      'update_all は速い代わりに、モデルの検証・コールバックを通らない。after_update で通知を送る、といった処理も動かない。'),
    q('rails-d-30', 'intermediate', '村人 rio（has_many :quests）の依頼だけを、まとめて closed にしたい。書き方は？', 'rio.quests.update_all(status: "closed")',
      [['Quest.update_all(status: "closed", villager_id: rio.id)', '条件ではなく書き換える値に villager_id を入れているので、全員の依頼が閉じたうえ、すべて rio のものになります。'],
       ['Quest.find_by(villager_id: rio.id).update(status: "closed")', 'find_by は1件しか返さないので、rio の最初の依頼しか閉じません。'],
       ['rio.update_all(status: "closed")', 'update_all は集まりに呼ぶメソッドで、1人の村人には呼べません。']],
      'update_all は呼んだ集まりの範囲を書き換える。範囲を関連（rio.quests）や where で先に絞ることが大切。絞り忘れると全件が書き換わる。'),
    q('rails-d-31', 'intermediate', '一覧を updated_at の新しい順に並べている。update_all で書き換えた依頼が、一覧の上に来なかった。理由は？', 'update_all は updated_at を自動で書き換えないから',
      [['update_all は実際には保存していないから', 'データベースには書き込まれています。updated_at だけが変わっていません。'],
       ['updated_at は作ったときにしか入らないから', 'save や update では updated_at が自動で更新されます。'],
       ['order が古い結果を覚えているから', 'order は毎回 SQL で並べ替えます。']],
      'update_all は書いた列だけを UPDATE する。updated_at も変えたいなら、渡す値に updated_at: Time.current を自分で加える。'),
    q('rails-d-32', 'intermediate', 'Quest に before_save で title の前後の空白を取り除く処理がある。この処理が動く書き方は？', 'quest.update(title: " 薬草採り ")',
      [['quest.update_column(:title, " 薬草採り ")', 'update_column は検証もコールバックも飛ばして直接書き込みます。'],
       ['quest.update_columns(title: " 薬草採り ")', 'update_columns も検証とコールバックを飛ばします。'],
       ['Quest.where(id: quest.id).update_all(title: " 薬草採り ")', 'update_all もコールバックを通りません。']],
      'update は save を通るので、検証もコールバック（before_save など）も動く。update_column(s) と update_all は飛ばすので、前後の空白が残る。'),
    q('rails-d-33', 'intermediate', 'quest = Quest.find(5) のあと quest.title = "薬草採り" とだけ書き、ほかに何もしなかった。データベースの title は？', '元のまま（save していないので書き込まれていない）',
      [['"薬草採り" に変わっている', '代入はメモリ上のオブジェクトを変えるだけです。'],
       ['空になる', '書き込み自体が起きていません。'],
       ['次に find したときに自動で保存される', '自動で保存する仕組みはありません。']],
      '代入のあとは save が必要。代入と保存を1行でするのが update。quest.changed? で、保存していない変更があるかを確かめられる。'),
    q('rails-d-34', 'intermediate', 'validates :title, presence: true がある。@quest.update(title: "") が false を返した直後、@quest.title は？', '"" のまま（データベースは元の title のまま）',
      [['元の title に戻っている', '失敗しても、メモリ上の値は書き換えようとした "" のままです。'],
       ['nil になる', '入れようとした値 "" が残っています。'],
       ['@quest 自体が nil になる', 'オブジェクトはそのままです。']],
      '失敗しても値は残るので、render :edit でフォームを出し直すと、利用者が入れた値とエラーがそのまま見える。データベースは書き換わっていない。'),
    q('rails-d-35', 'advanced', '依頼の報酬を、2人が同時に +10 することがある。読んでから書くまでの間に割り込まれて、足した分が消えるのを防ぎたい。検証やコールバックは不要。適切なのは？', 'Quest.update_counters(quest.id, reward: 10)',
      [['quest.update(reward: quest.reward + 10)', 'Ruby 側で読んだ値に足して書き戻すので、同時に動くと後の書き込みが先の分を上書きします。'],
       ['quest.reward += 10 のあと quest.save!', '同じく読んだ値に足して書き戻すので、割り込まれると足した分が消えます。'],
       ['Quest.where(id: quest.id).update_all(reward: quest.reward + 10)', '書き換える値を Ruby 側で計算しているので、割り込みの問題は同じです。']],
      'update_counters は「reward = reward + 10」を SQL で送るので、足し算がデータベースの中で一度に行われる。代わりに検証・コールバックは通らない。検証も必要なら、行をロックしてから読み書きする（with_lock）などを選ぶ。'),
    q('rails-d-36', 'advanced', '完了済みの依頼1万件を closed にしたい。依頼には、閉じたら依頼主へ通知する after_update がある。通知は必ず送る。適切なのは？', 'Quest.where(done: true).find_each { |quest| quest.update(status: "closed") }',
      [['Quest.where(done: true).update_all(status: "closed")', '速いですが、コールバックが動かないので通知が送られません。'],
       ['Quest.where(done: true).find_each { |quest| quest.update_columns(status: "closed") }', 'update_columns もコールバックを飛ばすので、通知が送られません。'],
       ['Quest.where(done: true).first.update(status: "closed")', '1件しか閉じません。']],
      'コールバックが必要なら、1件ずつ update する。find_each なら1000件ずつ読み込むのでメモリも抑えられる。代わりに update_all より遅いので、通知が要らない場面なら update_all を選ぶ。'),
  ]),

  // ── data-delete：消す ──
  ...g('data-delete', [
    q('rails-d-37', 'beginner', '依頼を1件消す。消す前に動く before_destroy も実行したい。書き方は？', '@quest.destroy',
      [['@quest.delete', 'delete はコールバックを呼ばずに、SQL で直接消します。'],
       ['Quest.delete_all', '全部の依頼を消してしまいます。'],
       ['@quest.remove', 'remove というメソッドはありません。']],
      'destroy はコールバックと、関連の dependent の設定を通して消す。delete は通らずに直接消す。'),
    q('rails-d-38', 'beginner', 'Quest.where(done: true).destroy_all で消えるのは？', '完了済みの依頼すべて（1件ずつ destroy する）',
      [['すべての依頼', 'where で絞った範囲だけが消えます。'],
       ['完了済みの最初の1件', 'destroy_all は条件に合う全件が対象です。'],
       ['quests テーブルそのもの', 'テーブルは残り、中のデータが消えます。']],
      'destroy_all は対象を読み込んで1件ずつ destroy するので、コールバックも動く。'),
    q('rails-d-39', 'beginner', 'Villager に has_many :quests, dependent: :destroy がある。村人を destroy すると、その村人の依頼は？', '一緒に destroy される',
      [['残り、villager_id が空になる', 'それは dependent: :nullify の動きです。'],
       ['依頼があると村人を消せない', 'それは dependent: :restrict_with_error などの動きです。'],
       ['SQL で一度に消され、依頼のコールバックは動かない', 'それは dependent: :delete_all の動きです。']],
      'dependent: :destroy は、親を destroy したときに子も1件ずつ destroy する。持ち主のいない依頼が残らない。'),
    q('rails-d-40', 'intermediate', '依頼が1件でも残っている村人は消させたくない。例外ではなく、errors にメッセージを入れて知らせたい。Villager の has_many :quests に付ける設定は？', 'dependent: :restrict_with_error',
      [['dependent: :restrict_with_exception', '消させない点は同じですが、例外を起こします。'],
       ['dependent: :nullify', '村人を消し、依頼の villager_id を空にします。止めません。'],
       ['dependent: :destroy', '依頼ごと消してしまいます。']],
      'restrict_with_error は子があると destroy を止め、false を返し errors にメッセージを入れる。フォームと同じように画面で伝えられる。'),
    q('rails-d-41', 'intermediate', 'マイグレーションで t.references :villager, foreign_key: true として依頼を作った。Villager の has_many :quests には dependent がない。依頼を持つ村人を destroy すると？', 'データベースの外部キー制約に止められ、ActiveRecord::InvalidForeignKey が起きる',
      [['依頼も一緒に消える', 'dependent を書いていないので、Rails は依頼に何もしません。'],
       ['依頼の villager_id が自動で空になる', '空にするのは dependent: :nullify を書いたときです。'],
       ['村人だけ消え、依頼は持ち主のいない状態で残る', '外部キー制約があるので、そうなる前にデータベースが止めます。']],
      'foreign_key: true はデータベース側で「存在しない村人を指す依頼」を許さない。Rails 側で dependent を決めておくと、消し方を自分で選べる。'),
    q('rails-d-42', 'intermediate', 'Quest に before_destroy があり、条件によって throw(:abort) で削除を止める。止められたとき quest.destroy が返す値は？', 'false',
      [['nil', '止められると false を返します。'],
       ['ActiveRecord::RecordNotDestroyed が起きる', '例外を起こすのは destroy! です。'],
       ['消されたことにした Quest', '止められると消えておらず、false が返ります。']],
      'destroy は止められると false。成功すると消したオブジェクトを返す。失敗を例外で知りたいなら destroy!。'),
    q('rails-d-43', 'intermediate', '村人を消しても依頼は残し、依頼の持ち主欄（villager_id）を空にしたい。has_many :quests に付ける設定は？', 'dependent: :nullify',
      [['dependent: :destroy', '依頼も消えてしまいます。'],
       ['dependent: :delete_all', '依頼を SQL で一度に消します。残りません。'],
       ['dependent: :restrict_with_error', '依頼があると村人を消せません。']],
      'nullify は子の外部キーを NULL にする。そのため列が NULL を許す必要がある。あとでその依頼を保存し直すなら、Quest 側の belongs_to に optional: true も要る。'),
    q('rails-d-44', 'intermediate', 'Quest に has_many :rewards, dependent: :destroy がある。Quest.where(done: true).delete_all を実行すると、報酬 rewards は？', '依頼だけが SQL で消され、dependent は動かないので報酬は残る（外部キー制約があれば失敗する）',
      [['依頼と一緒に1件ずつ destroy される', 'それは destroy_all のときです。delete_all は依頼を読み込まないので dependent も動きません。'],
       ['報酬の reward_id が空になる', '外部キーを持つのは報酬の側（quest_id）で、delete_all は報酬に何もしません。'],
       ['報酬だけ消えて依頼は残る', 'delete_all が消すのは呼んだ集まり、つまり依頼です。']],
      'delete_all は DELETE 文を1回送るだけ。コールバックも dependent も通らない。関連の後片付けが必要なら destroy_all を使う。'),
    q('rails-d-45', 'intermediate', '記録 Log にはコールバックも関連もない。30日より古い記録を、1回の SQL で消したい。書き方は？', 'Log.where("created_at < ?", 30.days.ago).delete_all',
      [['Log.where("created_at < ?", 30.days.ago).destroy_all', '消せますが、1件ずつ読み込んで destroy するので、SQL は件数分出ます。'],
       ['Log.delete_all', '条件がないので、すべての記録が消えます。'],
       ['Log.find_by("created_at < ?", 30.days.ago).delete', 'find_by は1件しか返さないので、1件しか消えません。']],
      'コールバックや関連の後片付けが要らないなら、delete_all のほうが速い。要るなら destroy_all。'),
    q('rails-d-46', 'advanced', '村人を消すと、依頼が数万件消える。依頼には before_destroy で画像ファイルを片付ける処理がある。quests.villager_id には外部キー制約を付けていない。削除のリクエストは待たせたくない（Rails 6.1 以降）。has_many :quests に付ける設定は？', 'dependent: :destroy_async',
      [['dependent: :destroy', 'その場で数万件を1件ずつ destroy するので、リクエストが長く待たされます。'],
       ['dependent: :delete_all', '速いですが、before_destroy が動かないので画像ファイルが残ります。'],
       ['dependent: :nullify', '依頼が残ってしまいます。']],
      'destroy_async は子の destroy をバックグラウンドのジョブ（Active Job）に任せるので、コールバックは動き、リクエストはすぐ返る。代わりに少しの間は子が残るので、その間に見えても困らないかを確かめる。外部キー制約がある関連では destroy_async を使えない（制約が先に削除を止める）。'),
  ]),

  // ── relations：関連 ──
  ...g('relations', [
    q('rails-d-47', 'beginner', 'Villager has_many :quests、Quest belongs_to :villager。この関連のために必要な列は？', 'quests テーブルの villager_id',
      [['villagers テーブルの quest_id', '村人は依頼を何件も持つので、1つの列には入りません。外部キーは「多」の側に置きます。'],
       ['quests テーブルの villagers_id', '外部キーの名前は単数形＋_id です。'],
       ['quests テーブルの villager', '外部キーの列は _id で終わります。']],
      'belongs_to を書いた側（Quest）のテーブルに、相手の単数形＋_id の列を置く。'),
    q('rails-d-48', 'beginner', 'Villager has_one :house。村人の家をたどる書き方は？', 'villager.house',
      [['villager.houses', '複数形は has_many のときの名前です。'],
       ['villager.house_id', '外部キー villager_id を持つのは houses の側です。村人は house_id を持ちません。'],
       ['House.villager', '特定の家ではなく House クラスに呼んでいるので、どの家か決まりません。']],
      'has_one は相手を1件たどる。外部キー（villager_id）は相手の houses テーブルにある。'),
    q('rails-d-49', 'beginner', 'Quest belongs_to :villager（Rails 5 以降の既定）。村人を決めずに Quest.create(title: "薬草採り") とすると？', '「村人が存在しない」という検証エラーで保存されない',
      [['villager_id が空のまま保存される', 'belongs_to は既定で相手を必須にするので、検証で止まります。'],
       ['最初の村人が自動で入る', '自動で選ぶことはありません。'],
       ['保存されたうえで警告が出る', '検証に失敗するので保存されません。']],
      'belongs_to は既定で相手の存在を検証する。相手なしを許したいときは optional: true を付ける。'),
    q('rails-d-50', 'intermediate', 'ギルド Guild と村人 Villager は、加入記録 Membership（guild_id と villager_id を持つ）で結ばれている。guild.villagers で村人をたどりたい。Guild に書く行は？', 'has_many :villagers, through: :memberships',
      [['has_many :villagers', 'villagers テーブルに guild_id を探しに行きます。ここでは加入記録を通るので through が要ります。'],
       ['belongs_to :villagers', 'belongs_to は外部キーを持つ側が相手を1件たどる書き方です。'],
       ['has_one :villagers, through: :memberships', 'has_one は1件だけをたどります。村人は複数です。']],
      'has_many :through は、中間のモデルを通って相手をたどる。中間を通るので、先に has_many :memberships も書いておく。',
      'class Guild < ApplicationRecord\n  has_many :memberships\n  ???\nend', 'app/models/guild.rb'),
    q('rails-d-51', 'intermediate', '依頼 quests には、依頼主の村人を指す client_id 列がある。quest.client で依頼主をたどりたい。Quest に書く行は？', 'belongs_to :client, class_name: "Villager"',
      [['belongs_to :villager', 'villager_id 列を探しに行きます。この表にあるのは client_id です。'],
       ['belongs_to :client', '名前から Client というモデルを探しに行きます。相手は Villager なので class_name が要ります。'],
       ['belongs_to :villager, foreign_key: :client_id', '列は合いますが、たどる名前が quest.villager になり、quest.client では呼べません。']],
      '関連の名前から外部キー（client_id）が決まり、class_name で相手のモデルを指定する。'),
    q('rails-d-52', 'intermediate', 'Villager に has_many :requested_quests, class_name: "Quest", foreign_key: :client_id、Quest に belongs_to :client, class_name: "Villager" がある。両方が同じ関連の表と裏だと Rails に伝えるために、Villager の has_many に足す設定は？', 'inverse_of: :client',
      [['dependent: :destroy', '消すときの動きの設定で、表裏の対応とは関係ありません。'],
       ['through: :client', 'through は中間のモデルを通ってたどる設定です。'],
       ['optional: true', '相手なしを許す設定です。']],
      'Rails は単純な関連なら表裏を自動で見つけるが、foreign_key を指定すると自動で見つけない。inverse_of で伝えると、たどった先から元へ戻るときに同じオブジェクトを使い、余計な問い合わせが減る。'),
    q('rails-d-53', 'intermediate', '保存済みの村人 rio と、保存済みの依頼 quest がある。rio.quests << quest を実行すると？', 'quest の villager_id に rio の番号が入って保存される',
      [['配列に足すだけで、データベースは変わらない', '関連の << は、相手が保存済みなら外部キーを書き換えて保存します。'],
       ['rio が保存し直される', '書き換わるのは依頼の側の villager_id です。'],
       ['quest の複製が新しく作られる', '複製はせず、その依頼の持ち主を rio にします。']],
      '関連のコレクションに << で加えると、外部キーが入って保存される。'),
    q('rails-d-54', 'advanced', 'ギルドの加入に「加入日」と「役職」も記録したい。ギルドと村人の関係の作り方として適切なのは？', 'Membership モデル（guild_id・villager_id・joined_on・role）を作り、has_many :through でつなぐ',
      [['has_and_belongs_to_many で中間テーブルだけを作る', '中間テーブルにはモデルがないので、加入日や役職を扱ったり検証したりしにくくなります。'],
       ['villagers テーブルに guild_id を置き、Villager belongs_to :guild にする', '村人が1つのギルドにしか入れなくなります。'],
       ['guilds テーブルに villager_id を置く', 'ギルドに村人が1人しか入れなくなります。']],
      '関係そのものに情報（加入日・役職）があるなら、関係をモデルにして has_many :through を使う。情報のない多対多なら has_and_belongs_to_many でも書けるが、あとから列を足したくなることが多い。'),
    q('rails-d-55', 'advanced', '下書きの依頼は、依頼主 client（Villager）を後から決める。今は belongs_to :client, class_name: "Villager" で、マイグレーションの client_id は null: false。下書きを保存できるようにする方法として適切なのは？', 'belongs_to に optional: true を付け、マイグレーションで client_id の NULL も許す',
      [['optional: true だけを付ける', 'モデルの検証は通っても、データベースの null: false に止められて保存で例外になります。'],
       ['関連を消して client_id の列だけで持つ', 'quest.client でたどれなくなり、存在しない番号を入れることも防げません。'],
       ['「未定」という仮の村人を作って入れておく', '実在しない依頼主がデータに混ざり、一覧や集計で本物と区別が要ります。']],
      'モデルの検証とデータベースの制約は両方そろえる。片方だけ緩めても、もう片方で止まる。'),
  ]),

  // ── query-efficiency：問い合わせの無駄 ──
  ...g('query-efficiency', [
    q('rails-d-56', 'beginner', '依頼の一覧で、依頼ごとに村人の名前を表示した。依頼が10件のとき、問い合わせが11回出た。この問題の呼び名と中身は？', 'N+1：依頼を1回、村人を依頼の数（N）だけ読みに行く',
      [['N+1：村人を1回、依頼を村人の数だけ読みに行く', '一覧の元は依頼です。依頼を1回読み、表示のたびに村人を読みに行っています。'],
       ['デッドロック：問い合わせ同士が待ち合って止まる', '止まってはいません。回数が多いだけです。'],
       ['SQL インジェクション：入力で SQL が書き換わる', '入力は関係ありません。読み方の問題です。']],
      'N+1 は、一覧のあとに関連を1件ずつ読むことで起きる。includes などで先にまとめて読めば、2回程度に減る。'),
    q('rails-d-57', 'intermediate', '村人の名前が Rio の依頼だけに絞り、一覧で村人の情報も表示したい。条件を付けたまま村人も読み込む書き方は？', 'Quest.eager_load(:villager).where(villagers: { name: "Rio" })',
      [['Quest.preload(:villager).where(villagers: { name: "Rio" })', 'preload は別の問い合わせで読み込むので、villagers の列を条件に使えません。'],
       ['Quest.joins(:villager).where(villagers: { name: "Rio" })', '絞り込みはできますが、村人は読み込まないので、表示のたびに読みに行きます。'],
       ['Quest.preload(:villager).where(name: "Rio")', 'quests テーブルの name を探しに行きます。村人の名前ではありません。']],
      'eager_load は LEFT OUTER JOIN で1回に読み込むので、関連の列で絞り込める。preload は関連ごとに別の問い合わせ。includes は状況に応じてどちらかを選ぶ。'),
    q('rails-d-58', 'intermediate', '@quests = Quest.where(done: false) の件数の取り方について、正しい説明は？', 'count は毎回 COUNT を出し、length は全件を読み込み、size は読み込み済みなら数えるだけ',
      [['3つとも毎回 COUNT の SQL を出す', 'length は全件を読み込みます。size は読み込み済みなら SQL を出しません。'],
       ['count は読み込み済みなら数えるだけ。size は毎回 COUNT を出す', 'count と size の動きが逆です。'],
       ['length は COUNT の SQL を出し、全件は読み込まない', 'length は配列の長さなので、全件を読み込みます。']],
      'size はまだ読み込んでいなければ COUNT を出す。あとで全件を表示するなら length や size で読み込み済みのものを数え、件数だけなら count（または size）を使う。'),
    q('rails-d-59', 'intermediate', 'villagers = Villager.select(:id, :name) のあと、villagers.first.email を読むと？', 'ActiveModel::MissingAttributeError が起きる',
      [['nil が返る', '読んでいない列は nil ではなく、エラーになります。'],
       ['email を読むためにもう一度問い合わせる', '自動で読み直しはしません。'],
       ['空の文字列 "" が返る', '読んでいない列には値がありません。']],
      'select は指定した列だけでオブジェクトを作る。軽くなる代わりに、読んでいない列を使うとエラーになる。'),
    q('rails-d-60', 'intermediate', '依頼を1件以上持つ村人を、1人1回ずつ取り出したい。書き方は？', 'Villager.joins(:quests).distinct',
      [['Villager.joins(:quests)', '依頼を3件持つ村人は、結合した行の数だけ3回出ます。'],
       ['Villager.includes(:quests)', 'includes は読み込むだけで絞り込まないので、依頼のない村人も入ります。'],
       ['Villager.left_joins(:quests)', 'LEFT OUTER JOIN なので、依頼のない村人も入ります。']],
      'joins は INNER JOIN なので相手のある村人だけが残るが、相手の数だけ行が増える。distinct で重複を除く。'),
    q('rails-d-61', 'intermediate', 'quests = Quest.strict_loading.all のあと、quests.first.villager を読むと？', 'ActiveRecord::StrictLoadingViolationError が起きる',
      [['村人を1件読みに行く', 'strict_loading は、関連をあとから1件ずつ読むことを禁止します。'],
       ['nil が返る', '読まずに nil にするのではなく、エラーで知らせます。'],
       ['自動で includes に変わる', '自動で直す仕組みではありません。']],
      'strict_loading は、先に読み込んでいない関連を使おうとするとエラーにする。開発中に N+1 を見つけるのに使う。includes(:villager) を付ければ通る。'),
    q('rails-d-62', 'advanced', '一覧には依頼のタイトルだけを表示する。依頼主の rank が S の依頼に絞りたい。もっとも無駄の少ない書き方は？', 'Quest.joins(:villager).where(villagers: { rank: "S" })',
      [['Quest.eager_load(:villager).where(villagers: { rank: "S" })', '絞り込めますが、表示しない村人の列まで全部読み込んでオブジェクトを作ります。'],
       ['Quest.preload(:villager).where(villagers: { rank: "S" })', 'preload は別の問い合わせなので、villagers の列を条件に使えません。'],
       ['Quest.all.select { |quest| quest.villager.rank == "S" }', '全件を読み込み、さらに村人を1件ずつ読みに行く N+1 になります。']],
      '関連を「絞り込みに使うだけ」なら joins、「表示にも使う」なら includes / eager_load。使わないデータを読み込まないのが一番の節約。'),
    q('rails-d-63', 'advanced', '村人の一覧で、各村人の依頼の件数を表示したい。村人は数千人いて、一覧は頻繁に開かれる。問い合わせを増やさない方法として適切なのは？', 'belongs_to :villager に counter_cache: true を付けて quests_count 列を足し、表示は villager.quests_count（または quests.size）で読む',
      [['Villager.includes(:quests) で読み、villager.quests.count を表示する', 'count は読み込み済みでも毎回 COUNT の SQL を出すので、村人の数だけ問い合わせが出ます。'],
       ['各村人で villager.quests.length を表示する', '村人ごとに依頼を全件読み込むので、問い合わせも読み込む量も増えます。'],
       ['Villager.joins(:quests) で読む', '結合するだけで、件数は数えません。依頼の数だけ村人が重複します。']],
      'counter_cache は依頼の作成・削除のたびに件数の列を更新するので、表示では列を読むだけで済む。代わりに update_all や delete_all などコールバックを飛ばす操作では件数がずれるので、その操作を使う場面では数え直しが要る。'),
  ]),

  // ── validation：検証 ──
  ...g('validation', [
    q('rails-d-64', 'beginner', 'Villager に validates :name, presence: true がある。名前を空にして villager.save すると？', '保存されず、false が返る',
      [['空の名前のまま保存される', 'presence: true は空を許さないので、保存前に止まります。'],
       ['保存されず、例外が起きる', '例外を起こすのは save! です。save は false を返します。'],
       ['名前に「名無し」が自動で入って保存される', '検証は値を補いません。止めるだけです。']],
      'validates は保存前に確かめる決まり。presence: true は「空でないこと」。'),
    q('rails-d-65', 'beginner', '検証に失敗したあと、フォームの上にエラーメッセージを一覧で出したい。メッセージの配列を取り出す書き方は？', '@villager.errors.full_messages',
      [['@villager.valid?', 'valid? は true / false を返すだけです。'],
       ['@villager.errors.count', 'エラーの「数」です。メッセージではありません。'],
       ['@villager.messages', 'messages というメソッドはありません。エラーは errors の中にあります。']],
      'errors.full_messages は「Name can\'t be blank」のように、項目名付きの文章の配列を返す。項目ごとなら errors[:name]。'),
    q('rails-d-66', 'beginner', 'villager.valid? がすることは？', '検証を実行して true / false を返す（保存はしない）',
      [['検証を実行して、通れば保存する', '保存はしません。保存まで行うのは save です。'],
       ['データベースにその村人があるかを確かめる', 'データベースの有無ではなく、値が決まりに合うかを確かめます。'],
       ['前回の保存で検証が通ったかを返す', 'その場で検証をやり直します。']],
      'valid? を呼ぶと errors が作り直され、失敗した理由が errors に入る。'),
    q('rails-d-67', 'intermediate', '依頼の title を30文字までにしたい。Quest に書く検証は？', 'validates :title, length: { maximum: 30 }',
      [['validates :title, presence: { maximum: 30 }', 'presence は空かどうかだけを確かめます。長さの指定は受け取りません。'],
       ['validates :title, length: { minimum: 30 }', 'minimum は「30文字以上」です。'],
       ['validates :title, numericality: { less_than: 30 }', 'numericality は数値かどうかと大きさを確かめます。文字数ではありません。']],
      'length は文字数を確かめる。maximum・minimum・in: 1..30 などで指定する。'),
    q('rails-d-68', 'intermediate', '利用規約への同意 terms_of_service は、登録するときだけ確かめたい。あとでプロフィールを更新するときは確かめない。書き方は？', 'validates :terms_of_service, acceptance: true, on: :create',
      [['validates :terms_of_service, acceptance: true', '作るときも更新するときも確かめます。'],
       ['validates :terms_of_service, acceptance: true, on: :update', '更新するときだけ確かめ、登録のときに確かめません。'],
       ['validates :terms_of_service, acceptance: true, if: :persisted?', 'persisted? は保存済みのときに真なので、更新のときだけになります。']],
      'on: :create で、新しく作るときだけ検証が動く。on: :update はその逆。'),
    q('rails-d-69', 'intermediate', '報酬 reward は0以上の整数だけを許したい。書き方は？', 'validates :reward, numericality: { only_integer: true, greater_than_or_equal_to: 0 }',
      [['validates :reward, numericality: { only_integer: true, greater_than: 0 }', 'greater_than: 0 は0を許しません。'],
       ['validates :reward, presence: true', '空でないことだけを確かめ、負の数や小数を止めません。'],
       ['validates :reward, length: { minimum: 0 }', 'length は文字数の検証です。値の大きさは確かめません。']],
      'numericality で数値であることと範囲を確かめる。only_integer で小数を止める。'),
    q('rails-d-70', 'intermediate', 'quest.save(validate: false) を実行すると？', '検証を飛ばして保存する',
      [['検証だけして保存しない', '検証だけしたいときは valid? を使います。'],
       ['検証に失敗しても例外を起こさない', 'save はもともと例外を起こしません。validate: false は検証そのものを飛ばします。'],
       ['保存したあとで検証する', '検証は実行されません。']],
      'validate: false は、正しくないデータでも保存してしまうので、限られた場面でだけ使う。'),
    q('rails-d-71', 'intermediate', '期限 deadline が過去の日付なら保存させない独自の検証を書く。??? に入るのは？', 'errors.add(:deadline, "は今日より後の日付にしてください")',
      [['return false', '検証メソッドの戻り値は使われません。errors に何も入らないので保存されます。'],
       ['raise "期限が過去です"', '検証の失敗ではなく例外になり、フォームにエラーとして出せません。'],
       ['self.deadline = nil', '値を消すだけで、エラーにはなりません。']],
      'validate で登録したメソッドの中で errors.add を呼ぶと、その項目のエラーになり、save は false を返す。',
      'class Quest < ApplicationRecord\n  validate :deadline_in_future\n\n  private\n    def deadline_in_future\n      return if deadline.blank?\n      ??? if deadline < Date.current\n    end\nend', 'app/models/quest.rb'),
    q('rails-d-72', 'intermediate', '村人の url は空でもよいが、入っているなら http で始まる形にしたい。書き方は？', 'validates :url, format: { with: /\\Ahttps?:\\/\\// }, allow_blank: true',
      [['validates :url, format: { with: /\\Ahttps?:\\/\\// }', '空のときも形式を確かめるので、空が許されません。'],
       ['validates :url, presence: true, format: { with: /\\Ahttps?:\\/\\// }', 'presence: true で空を許さなくなります。'],
       ['validates :url, allow_blank: true', '検証の中身がないので、Rails が検証を1つ以上指定するようエラーを出します。']],
      'allow_blank: true は、値が空なら検証を飛ばす。「任意の項目だが、入れるなら形式を守る」ときに使う。'),
    q('rails-d-73', 'advanced', '村人の email を重複させたくない。validates :email, uniqueness: true だけを書いている。同時に同じ email で2件届くことがある。適切な対応は？', '検証は残し、DB にも一意インデックスを付けて RecordNotUnique を扱う',
      [['モデルの検証だけで十分なので、何もしない', '検証は「探してから保存する」ので、同時に届くと両方が「まだない」と判断して保存できます。'],
       ['検証を消して、一意インデックスだけにする', '重複は防げますが、フォームに分かりやすいエラーを出せず、例外として扱うことになります。'],
       ['保存の直前に exists? で確かめる', '確かめてから保存するまでの間に割り込まれる点は、検証と同じです。']],
      'モデルの検証は利用者に分かりやすく伝える役、データベースの一意インデックスは最後の砦。uniqueness の検証はデータベースに制約を作らない、と Rails Guides も明記している。両方そろえる。'),
  ]),

  // ── authz：認証と認可 ──
  ...g('authz', [
    q('rails-d-74', 'beginner', '「認証」と「認可」の違いとして正しいのは？', '認証は「誰か」を確かめること、認可は「その人が何をしてよいか」を決めること',
      [['認証は「何をしてよいか」、認可は「誰か」を確かめること', '逆です。ログインで誰かを確かめるのが認証です。'],
       ['どちらもパスワードを確かめること', 'パスワードは認証の手段の一つです。認可は権限の判断です。'],
       ['認証はサーバ、認可はブラウザで行うこと', 'どちらもサーバで行います。ブラウザ側の判断は書き換えられます。']],
      'ログインできても、他人の依頼を消してよいとは限らない。認証のあとに認可が要る。'),
    q('rails-d-75', 'beginner', 'Rails 8.0 以降で、ログインの仕組み（User・Session のモデルとログイン画面）の雛形を作るコマンドは？', 'bin/rails generate authentication',
      [['bin/rails generate scaffold User', 'User の一覧・登録などの雛形はできますが、ログインやセッションの仕組みは作りません。'],
       ['bin/rails generate devise', 'Devise は別の gem です。Rails に入っているジェネレータではありません。'],
       ['bin/rails db:authenticate', 'そのようなコマンドはありません。']],
      'Rails 8 の認証ジェネレータは、User と Session のモデル、ログイン・パスワード再設定のコントローラとビュー、Authentication という concern を作る。'),
    fc('rails-d-76', 'intermediate', 'Rails 8 の認証ジェネレータを使い、ログイン中の人は Current.user で取れる。User has_many :quests。他人の依頼を編集・削除させず、他人の依頼の番号なら404にしたい。①に入るのは？',
`class QuestsController < ApplicationController
  before_action :set_quest, only: %i[ edit update destroy ]

  def update
    if @quest.update(quest_params)
      redirect_to @quest
    else
      render :edit, status: :unprocessable_entity
    end
  end

  def destroy
    @quest.destroy
    redirect_to quests_path, status: :see_other
  end

  private
    def set_quest
      @quest = 【①】
    end
end`, 'app/controllers/quests_controller.rb', 'Current.user.quests.find(params[:id])',
      [['Quest.find(params[:id])', '誰の依頼でも見つかるので、他人の依頼を書き換えたり消したりできます。'],
       ['Quest.find_by(id: params[:id])', '誰の依頼でも見つかるうえ、ない番号では nil になります。'],
       ['Current.user.quests.find_by(id: params[:id])', '範囲は絞れますが、他人の依頼では nil が入り、そのあとの update で NoMethodError（500）になります。']],
      'ログイン中の人の依頼を起点に find すれば、他人の依頼は「見つからない」扱いになり、RecordNotFound で404になる。Rails 7.1 以降はテスト環境でも RecordNotFound が 404 になる（show_exceptions が :rescuable）。新しい Rails では :unprocessable_entity を :unprocessable_content と書く（どちらも 422）。'),
    q('rails-d-77', 'intermediate', 'Rails 8 の認証ジェネレータを入れたあと、依頼の一覧と詳細だけはログインなしで見せたい。QuestsController に書く行は？', 'allow_unauthenticated_access only: %i[ index show ]',
      [['before_action :authenticate, only: %i[ index show ]', '一覧と詳細にログインを求める側の書き方です。'],
       ['skip_before_action :verify_authenticity_token, only: %i[ index show ]', 'CSRF 対策を外す書き方で、ログインとは関係ありません。'],
       ['protect_from_forgery except: %i[ index show ]', 'これも CSRF 対策の設定です。']],
      'ジェネレータは既定で全ページにログインを求める。公開したいアクションだけを allow_unauthenticated_access で外す。'),
    q('rails-d-78', 'intermediate', 'Rails 8 の認証ジェネレータを入れた。ログインしていない人が、公開にしていないページを開くと？', 'ログイン画面へリダイレクトされ、ログイン後は元のページへ戻れる',
      [['ページはそのまま表示される', 'ジェネレータは既定で全ページにログインを求めます。'],
       ['403 Forbidden が返る', 'ログインしていない人には、ログイン画面へのリダイレクトで知らせます。'],
       ['404 Not Found が返る', 'ページは存在します。ログインを求められます。']],
      'Authentication の concern が before_action でログインを確かめ、していなければ開こうとした URL を覚えてログイン画面へ送る。'),
    q('rails-d-79', 'intermediate', 'Rails 8 の認証ジェネレータが作らないものは？', '新しい利用者を登録する（サインアップの）画面と処理',
      [['ログイン画面', 'SessionsController とログインのビューは作られます。'],
       ['パスワード再設定の仕組み', 'PasswordsController とメールが作られます。'],
       ['User と Session のモデル', 'どちらも作られます。']],
      '登録のしかたはアプリによって違うので、サインアップは自分で書く（Rails Guides の「There is no code generated that creates new user records」）。'),
    q('rails-d-80', 'intermediate', 'QuestsController に before_action :require_owner, only: %i[ edit update ] と書いた。持ち主の確認がされないまま動くのは？', 'destroy',
      [['edit', 'only に入っているので確認されます。'],
       ['update', 'only に入っているので確認されます。'],
       ['どれも確認される', 'only に挙げたアクションでしか動きません。']],
      'only で列挙すると、書き忘れたアクションは素通りになる。書き換え・削除をするアクションは漏れなく入れる。'),
    q('rails-d-81', 'advanced', 'ログイン中の人が、他人の依頼 /quests/42/edit を開いた。依頼が存在すること自体も知られたくない。適切な作りは？', 'Current.user.quests.find(params[:id]) で探し、見つからなければ404にする',
      [['Quest.find で探し、持ち主が違えば403を返す', '「権限がない」と分かるので、番号42の依頼が存在することが伝わります。存在を隠したい今回には合いません。'],
       ['ログインしているかだけを確かめる', '他人の依頼を開けてしまいます。'],
       ['ビューで、持ち主以外には編集ボタンを出さない', 'URL を直接送れば開けます。確認はサーバ側で行います。']],
      '自分の範囲から探せば、他人の依頼は「ない」のと同じになる。存在を隠さなくてよく、権限がないことをはっきり伝えたいなら403を選ぶ。どちらを選ぶかは、存在が知られて困るかで決める。'),
    q('rails-d-82', 'advanced', '管理者はすべての依頼を、一般の村人は自分の依頼だけを編集できる。もっとも漏れにくい作りは？', 'set_quest で、管理者なら Quest.all、それ以外は Current.user.quests を起点に find する',
      [['全員 Quest.find で読み、ビューで管理者以外には編集ボタンを出さない', 'URL を直接送れば、他人の依頼を編集できます。'],
       ['管理者以外は before_action で全アクションを禁止する', '一般の村人が自分の依頼まで編集できなくなります。'],
       ['params[:admin] が "1" のときは Quest.all から探す', 'params は送る側が自由に付けられるので、誰でも管理者として扱われます。']],
      '「どこから探すか」を1か所で決めておけば、アクションを増やしても範囲の絞り忘れが起きにくい。管理者かどうかは、送られた値ではなくサーバ側の利用者の情報で判断する。'),
    q('rails-d-83', 'advanced', 'Rails 8 の認証ジェネレータは、全ページにログインを求め、公開するページを allow_unauthenticated_access で外す作りになっている。逆の「ログインが必要なページを列挙する」作りと比べた利点は？', '新しいコントローラを足して書き忘れても、ログイン必須の側に倒れるので、うっかり公開しにくい',
      [['ページの表示が速くなる', '速さは変わりません。違いは書き忘れたときにどちらへ倒れるかです。'],
       ['公開ページを書き忘れても、自動で公開される', '書き忘れた公開ページはログイン必須になります。利点は安全側に倒れることです。'],
       ['認可（持ち主の確認）も自動でしてくれる', 'ログインしているかを確かめるだけです。持ち主の確認は自分で書きます。']],
      '「原則禁止、必要なものだけ許可」は、書き忘れが情報漏れではなく「開けない」で見つかる。代わりに公開ページを足すたびに許可を書く手間がある。'),
  ]),

  // ── security：安全 ──
  ...g('security', [
    q('rails-d-84', 'beginner', '村人の名前に <script>alert(1)</script> が保存されている。ビューで <%= villager.name.html_safe %> と表示すると？', 'エスケープされず、スクリプトが実行される',
      [['エスケープされ、文字としてそのまま画面に出る', 'それは html_safe を付けない <%= villager.name %> のときです。'],
       ['名前が空で表示される', 'html_safe は中身を消しません。そのまま HTML として出します。'],
       ['ビューの表示でエラーになる', 'エラーにはならず、中身がそのまま HTML として埋め込まれます。']],
      'html_safe は「この文字列は安全なのでエスケープしない」という宣言。利用者の入力に付けると XSS（スクリプトの埋め込み）になる。ふつうは <%= %> のエスケープに任せる。'),
    fc('rails-d-85', 'intermediate', '検索で rank を指定されたら絞り込む。SQL の文字列で条件を書く形のまま、SQL インジェクションを防ぎたい。①に入るのは？',
`class QuestsController < ApplicationController
  allow_unauthenticated_access only: :index

  # GET /quests?rank=B
  def index
    @quests =
      if params[:rank].present?
        Quest.【①】
      else
        Quest.all
      end
  end
end`, 'app/controllers/quests_controller.rb', 'where("rank = ?", params[:rank])',
      [['where("rank = \'#{params[:rank]}\'")', '入力をそのまま SQL に埋め込むので、入力次第で SQL の意味を書き換えられます。'],
       ['where("rank = params[:rank]")', '文字列の中の params[:rank] は Ruby の値にならず、SQL の一部として送られて失敗します。'],
       ['find_by("rank = ?", params[:rank])', '安全ですが、1件しか返さないので一覧になりません。']],
      '? の場所に値を渡すと、Rails が値をエスケープして埋め込む。where(rank: params[:rank]) のようにハッシュで書いても安全。'),
    q('rails-d-86', 'intermediate', '依頼を消す操作を GET /quests/5/delete で作った。Rails の authenticity_token（CSRF 対策）はこの操作を守れる？', '守れない。GET の要求ではトークンを確かめないので、ほかのサイトのリンクや画像から踏ませられる',
      [['守れる。GET でもトークンを確かめる', 'Rails は GET や HEAD の要求ではトークンを確かめません。GET は「読むだけ」の前提だからです。'],
       ['守れる。ほかのサイトからの GET には Cookie が付かない', 'リンクをたどる GET などには Cookie が付くので、ログイン中の利用者として消されてしまいます。'],
       ['守れる。ログイン必須のページなら CSRF は起きない', 'CSRF はログイン中の利用者に踏ませる攻撃です。ログイン必須でも防げません。']],
      '状態を変える操作は POST・PATCH・DELETE にする。Rails はこれらの要求でだけトークンを照らし合わせる（新しいアプリでは既定で有効）。'),
    q('rails-d-87', 'intermediate', '自己紹介 bio は利用者が自由に書ける。ビューの書き方のうち、XSS の危険があるのは？', '<%= raw villager.bio %>',
      [['<%= villager.bio %>', 'エスケープして表示するので安全です。'],
       ['<%= sanitize villager.bio %>', '許可した安全なタグだけを残し、スクリプトなどは取り除きます。'],
       ['<%= h villager.bio %>', 'h はエスケープする書き方です。']],
      'raw や html_safe は「この文字列は安全なのでエスケープしない」という宣言。利用者の入力に使うと、埋め込まれたスクリプトが動く。'),
    q('rails-d-88', 'advanced', 'プロフィール編集で、村人が名前と自己紹介を変えられる。users テーブルには admin（管理者か）の列もある。適切な作りは？', '編集では permit(:name, :bio) だけを受け取り、admin は管理者専用の別のアクションで変える',
      [['permit(:name, :bio, :admin) で受け取り、フォームには admin の欄を出さない', 'フォームに欄がなくても、送る値に admin を足せば受け取られ、誰でも管理者になれます。'],
       ['permit! で全部受け取り、保存の前に admin を元の値に戻す', '戻し忘れの危険があり、新しい列を足すたびに同じ穴ができます。'],
       ['params[:user] をそのまま update に渡す', '許可していない params は ForbiddenAttributesError になり、保存できません。']],
      'Strong Parameters は「受け取ってよい項目の一覧」。権限のような重要な列は、その人が変えてよい画面でだけ許可する。'),
    q('rails-d-89', 'advanced', 'ログイン画面でパスワードを総当たりされている。ふつうの閲覧には影響を出したくない（Rails 7.2 以降）。適切な対応は？', 'SessionsController に rate_limit to: 10, within: 3.minutes, only: :create を書く',
      [['ApplicationController に rate_limit to: 10, within: 3.minutes を書く', 'すべてのアクションが対象になり、ふつうの閲覧まで制限されます。'],
       ['User に validates :password, length: { minimum: 8 } を足す', '新しいパスワードの決まりで、ログインの試行回数は数えません。'],
       ['ログインのフォームに CSRF のトークンを入れる', '攻撃者は正規のフォームからも何度でも送れるので、回数は減りません。']],
      'rate_limit は Rails 7.2 で入ったコントローラの回数制限。ログインの送信（create）だけに絞ると、ふつうの閲覧に影響しない。回数はキャッシュに記録されるので、複数のサーバで動かすなら共有のキャッシュを使う。'),
    q('rails-d-90', 'advanced', '一覧の並べ替えを、URL の ?sort=reward で選べるようにしたい。安全な作りは？', '許可する列名の一覧（%w[title reward created_at]）に入っているときだけ order に渡す',
      [['Quest.order(params[:sort]) にそのまま渡す', 'Rails は列名でないものを拒みますが、password_digest など見せたくない列でも並べ替えられてしまいます。'],
       ['params.permit(:sort) を通してから order に渡す', 'Strong Parameters はモデルへの代入を許可する仕組みで、値の中身が安全かは確かめません。'],
       ['params[:sort].strip してから order に渡す', '前後の空白を取るだけで、中身は確かめていません。']],
      '列名や並べ替えの向きはプレースホルダで渡せない場面がある。外から選ばせる値は、自分で決めた一覧から選ばせる（許可リスト）。'),
  ]),

  // ── transactions：まとめて成功・まとめて取り消す ──
  ...g('transactions', [
    fi('rails-d-91', 'intermediate', '品物の取引で、代金の移動と持ち主の変更を「全部成功するか、全部取り消すか」にしたい。①に入るメソッド名を書いてください。',
`class TradesController < ApplicationController
  def create
    seller = Villager.find(params[:seller_id])
    buyer  = Villager.find(params[:buyer_id])
    item   = seller.items.find(params[:item_id])

    ActiveRecord::Base.【①】 do
      buyer.update!(gold: buyer.gold - item.price)
      seller.update!(gold: seller.gold + item.price)
      item.update!(villager: buyer)
    end

    redirect_to item, notice: "取引が成立しました"
  rescue ActiveRecord::RecordInvalid
    redirect_to item, alert: "取引できませんでした"
  end
end`, 'app/controllers/trades_controller.rb', 'transaction',
      'transaction のブロックの中で例外が起きると、ブロック内の変更はすべて取り消され（ROLLBACK）、例外は外へ伝わる。だから中では update! を使って失敗を例外にする。'),
    q('rails-d-92', 'intermediate', 'transaction のブロックの中で、buyer.update(gold: ...) が検証に失敗して false を返した（! なし）。このあとどうなる？', 'ブロックはそのまま進み、ほかの変更はコミットされる',
      [['ブロック内の変更がすべて取り消される', '取り消しのきっかけは例外です。false を返しただけでは取り消されません。'],
       ['その場で ActiveRecord::RecordInvalid が起きる', '例外を起こすのは update! です。'],
       ['transaction が自動で update! に読み替える', 'そのような読み替えはしません。']],
      'トランザクションの中では update! / save! を使い、失敗を例外にして取り消させる。'),
    q('rails-d-93', 'intermediate', 'transaction のブロックの中で raise ActiveRecord::Rollback を書いた。どうなる？', 'ブロック内の変更は取り消され、例外はブロックの外へは出ない',
      [['取り消されたうえで、例外がブロックの外へ伝わる', 'ActiveRecord::Rollback だけは、取り消したあと外へ出さずに握りつぶします。'],
       ['何も取り消されず、例外が外へ伝わる', '取り消しは行われます。'],
       ['そのあとの行も続けて実行される', 'raise した時点でブロックの残りは実行されません。']],
      'ほかの例外は取り消したあと外へ伝わるが、ActiveRecord::Rollback は「静かに取り消す」ための例外。'),
    q('rails-d-94', 'advanced', '依頼を作ったら、通知のジョブを登録したい。ジョブの登録をコミット後まで遅らせる設定（enqueue_after_transaction_commit）は使っていない。after_save で登録したところ、まれにジョブが「依頼が見つからない」と失敗した。原因と対策は？', 'コミット前にジョブが動いて、まだ見えない依頼を探していた。after_create_commit で登録する',
      [['ジョブのキューが遅すぎた。after_save のままキューを速くする', '速くするほど、コミット前に動く危険が増えます。'],
       ['依頼の検証に失敗していた。validates を外す', '保存はできています。見えなかったのは、まだコミット前だったからです。'],
       ['before_save で登録すれば、保存より先に準備できる', '保存より前なので、さらに依頼が見つからなくなります。']],
      'after_save は保存と同じトランザクションの中で動き、その変更はコミットまでほかの接続（ジョブの処理など）から見えない。外の仕組みに知らせるのは after_commit（after_create_commit など）にする。ロールバックされたときに通知が出てしまうことも防げる。enqueue_after_transaction_commit の設定でも防げるが、モデル側で after_commit 系を使えば設定に頼らない。'),
    q('rails-d-95', 'advanced', '依頼の報酬を、外部の決済サービスで支払う。支払いの記録と依頼の完了をデータベースに書く。適切な作りは？', 'DB の変更だけをトランザクションに入れ、支払い要求はコミット後のジョブで行う',
      [['外部への支払い要求もトランザクションの中に入れれば、失敗したら支払いも取り消される', 'ロールバックが取り消せるのはデータベースの変更だけです。外部で済んだ支払いは戻りません。'],
       ['トランザクションを使わずに、順番に書き込めば十分', '途中で失敗すると、支払いの記録だけ、完了だけ、のような食い違いが残ります。'],
       ['外部への支払い要求をトランザクションの先頭に置けば安全', '支払いが済んだあとで書き込みが失敗すると、支払いだけが残ります。待ち時間のあいだ行のロックも長く持ちます。']],
      'トランザクションはデータベースの中だけを守る。外部への要求は取り消せないうえ、中に入れるとロックを長く持つ。外の処理とは分け、支払いが失敗したときの取り消し・やり直しの手順を別に用意する。'),
    q('rails-d-96', 'advanced', '外側の transaction の中で、内側にもう一つ transaction を書き、内側で raise ActiveRecord::Rollback した。内側の変更だけを取り消したい。正しい説明は？', '既定では内側は外側に合流するので取り消されない。内側だけ取り消すなら requires_new: true を付ける',
      [['既定で内側の変更だけが取り消される', '既定の内側のブロックは外側の一部です。Rollback は内側で握りつぶされ、何も取り消されません。'],
       ['既定で外側も含めてすべて取り消される', 'Rollback は内側のブロックで止まり、外側には伝わらないので、外側もコミットされます。'],
       ['内側に transaction を書くとエラーになる', '入れ子には書けます。動きを知っておく必要があります。']],
      'requires_new: true を付けると、内側はセーブポイントを使った本当の入れ子になり、内側だけを取り消せる（Rails API の ActiveRecord::Transactions）。'),
  ]),

  // ── testing：テスト ──
  ...g('testing', [
    q('rails-d-97', 'beginner', 'テストの中で quests(:herb) と書いた。返るのは？', 'test/fixtures/quests.yml に herb という名前で書いた依頼',
      [['title が herb の依頼', '名前は fixtures の中の見出しで、title の値ではありません。'],
       ['新しく作った、保存前の依頼', 'fixtures は、テストの前にデータベースへ入れてあるデータです。'],
       ['番号が herb の依頼', '番号ではなく、fixtures で付けた名前で取り出します。']],
      'fixtures は YAML に書いたテスト用のデータ。テストの前に読み込まれ、quests(:herb) のように名前で取り出せる。'),
    fi('rails-d-98', 'intermediate', '依頼を作る要求を送ると、依頼が1件増えることを確かめたい。①に入るメソッド名を書いてください。',
`require "test_helper"

class QuestsControllerTest < ActionDispatch::IntegrationTest
  setup do
    @user = users(:rio)
    sign_in_as @user
  end

  test "依頼を作ると1件増える" do
    【①】("Quest.count", 1) do
      post quests_url, params: { quest: { title: "薬草採り", reward: 30 } }
    end

    assert_redirected_to quest_url(Quest.last)
  end
end`, 'test/controllers/quests_controller_test.rb', 'assert_difference',
      'assert_difference は、ブロックの前と後で式（Quest.count）の値がいくつ変わったかを確かめる。変わらないことを確かめるのは assert_no_difference。sign_in_as はログインを済ませるための、このテストで用意したヘルパーとする。'),
    q('rails-d-99', 'intermediate', 'テスト A で依頼を1件作った。続けてテスト B を実行したとき、A で作った依頼は？', '残っていない（各テストはトランザクションの中で動き、終わると取り消される）',
      [['残っていて、B の件数に影響する', 'Rails のテストは既定で1件ごとに取り消されるので、テスト同士が影響しません。'],
       ['fixtures に書き足されて残る', 'fixtures の YAML は書き換わりません。'],
       ['A が成功したときだけ残る', '成功しても失敗しても取り消されます。']],
      'テストを1件ずつトランザクションで包み、終わったらロールバックする（use_transactional_tests）。だから順番に頼らないテストが書ける。'),
    q('rails-d-100', 'intermediate', '空の title で依頼を作る要求を送った。依頼が増えず、フォームが422で出し直されることを確かめたい。正しい組み合わせは？', 'assert_no_difference("Quest.count") で要求を包み、assert_response :unprocessable_entity',
      [['assert_difference("Quest.count") で包み、assert_response :success', '件数が1増えることを確かめてしまいます。また422は success（200番台）ではありません。'],
       ['assert_no_difference("Quest.count") で包み、assert_redirected_to quests_url', '失敗のときはリダイレクトせず、フォームを出し直します。'],
       ['assert_response :unprocessable_entity だけ', '状態コードは確かめられますが、依頼が増えていないことは確かめていません。']],
      '「何が起きないか（件数が増えない）」と「何を返すか（422）」の両方を確かめる。新しい Rails では :unprocessable_content と書く（どちらも 422）。'),
    q('rails-d-101', 'advanced', '「title は30文字まで」「報酬は0以上」などの決まりと、「他人の依頼は編集できない」を確かめたい。テストの分け方として適切なのは？', '値の決まりはモデルのテスト、他人の依頼の扱いはリクエストのテストで確かめる',
      [['全部リクエストのテストで確かめる', '動きはしますが、値の組み合わせごとに要求を送るので遅く、失敗の原因も探しにくくなります。'],
       ['全部モデルのテストで確かめる', '他人の依頼を開かせないのはコントローラの仕事なので、モデルのテストでは確かめられません。'],
       ['どちらもテストせず、画面で手で確かめる', '変更のたびに確かめ直せず、壊れても気づけません。']],
      '確かめたい決まりがどこに書かれているかで、テストの置き場所を選ぶ。モデルのテストは速く細かく、リクエストのテストはルーティングから応答までを通して確かめる。'),
    q('rails-d-102', 'advanced', 'Yuna が Rio の依頼を消せないことを確かめたい。認可の漏れを一番確実に見つけられるテストは？', 'Yuna でログインして Rio の依頼に DELETE を送り、assert_no_difference("Quest.count") と assert_response :not_found を確かめる',
      [['Rio でログインして自分の依頼を消せることを確かめる', '成功する場合だけでは、他人の依頼を消せてしまう漏れに気づけません。'],
       ['Yuna で DELETE を送り、assert_response :redirect だけを確かめる', '実際に消えてからリダイレクトされても通ってしまいます。'],
       ['モデルのテストで quest.destroy が成功することを確かめる', '持ち主の確認はコントローラで行うので、モデルのテストでは確かめられません。']],
      '認可のテストは「できてはいけない人」で試し、結果（件数が変わらない）と応答（404など）の両方を確かめる。Rails 7.1 以降はテスト環境でも RecordNotFound が 404 になる（show_exceptions が :rescuable）。'),
  ]),
];

export const dataReasons: Record<string, Record<string, string>> = reasons;
export const dataGenres: Record<string, string> = genres;
