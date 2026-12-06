import type { Question } from '../../content';

// 第四章導入「王都の関所街」四天王・道化師戦（Rails 版）。第三章（1対多）のふり返りと、N+1問題・includes / preload / eager_load、
// strict_loading、counter_cache。手本は ../laravel/clownBattleQuestions.ts。Rails 7.1 以降。Snippets are not executed.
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
    code, filename: '道化師戦 / Rails',
  };
};

export const clownBattleQuestions: Question[] = [
  // 1対多のふり返り
  battle('rails-clown-1',
    '依頼（Quest）は一人の村人（Villager）が出したもの。Quest モデルから依頼主をたどるには、??? に何を書く？',
    'belongs_to :villager',
    [
      ['has_many :villagers', 'has_many は「一人が多くを持つ」側、つまり Villager から Quest をたどるときに使います。依頼から見た依頼主は一人です。'],
      ['has_one :villager', 'has_one は相手の表（villagers）に外部キーがあるときに使います。ここで villager_id を持っているのは quests の側です。'],
      ['belongs_to :villagers', 'たどる相手は一人なので、名前は単数形の villager にします。'],
    ],
    '子（quests）が villager_id を持ち、親（villagers）を指す。外部キーを持つ子から親をたどるのは belongs_to で、名前は単数形。',
    '# quests: id, villager_id, title\nclass Quest < ApplicationRecord\n  ???\nend',
    'beginner'),
  battle('rails-clown-2',
    '村人 Rio が出した依頼をすべて表示したい。Villager に has_many :quests があるとき、rio.quests が返すものは？',
    'Rio の id を villager_id に持つ依頼の集まり（複数件）',
    [
      ['Rio の最初の依頼1件だけ', 'has_many は該当する依頼をすべて返します。1件だけ欲しいなら rio.quests.first のように書きます。'],
      ['quests テーブルの全件', '関連は villager_id が Rio の id と一致する行に絞って取り出します。'],
      ['Rio の行の quest_id 列の値（数値）', 'villagers に quest_id 列はありません。外部キー villager_id は quests の側にあります。'],
    ],
    'has_many の rio.quests は、外部キー villager_id が Rio の id と一致する依頼を、配列のように回せる集まりで返す。',
    'class Villager < ApplicationRecord\n  has_many :quests\nend\n\nrio = Villager.find_by(name: "Rio")\nrio.quests'),
  battle('rails-clown-3',
    '道具の注文（Order）は一人の村人（user）のもの。order.user.name が返すものは？',
    'その注文をした村人の名前（文字列）',
    [
      ['その村人が出した注文すべての名前', 'order.user は belongs_to なので村人1人のモデルです。その name は1つの文字列です。'],
      ['注文の user_id（数値）', 'user_id は orders 側の列です。.user で村人モデルをたどり、その name 列を読んでいます。'],
      ['users テーブルの全員の名前', '関連は注文の user_id が指す1人だけを取り出します。'],
    ],
    'order.user で orders.user_id が指す村人モデルを1件取り出し、その name を読む。',
    'class Order < ApplicationRecord\n  belongs_to :user\nend\n\norder = Order.find(7)\norder.user.name'),
  battle('rails-clown-4',
    '名簿（guilds）と冒険者（adventurers）。一つのギルドに多くの冒険者が所属する。外部キー guild_id はどちらのテーブルに置く？',
    'adventurers テーブル（多い側・子の側）',
    [
      ['guilds テーブル（一の側・親の側）', '親の行に子の番号を入れると、一つの列に一人分しか入りません。多くの冒険者を持てなくなります。'],
      ['両方のテーブル', '1対多では子の側だけで足ります。両方に持つと値が食い違う原因になります。'],
      ['どちらにも置かず、別の中間テーブルを作る', '中間テーブルは多対多で使います。1対多では子の側に外部キーを置けば足ります。'],
    ],
    '多い側（子）の各行が「自分はどのギルドか」を guild_id で持つ。マイグレーションでは t.references :guild と書く。Guild は has_many、Adventurer は belongs_to。',
    'create_table :adventurers do |t|\n  t.string :name\n  # guild_id はどこに？\n  t.timestamps\nend'),
  // N+1 を見つける
  battle('rails-clown-5',
    '通行人の届け出（posts）が10件あり、作者は全員違う。このループで作者名を表示すると、データベースへの問い合わせは何回？',
    '11回（届け出を取る1回 ＋ 作者を取る10回）',
    [
      ['1回', '最初の問い合わせで取るのは届け出だけです。作者は post.user を読むたびに別に問い合わせます。'],
      ['2回', '2回になるのは includes(:user) で作者をまとめて先に取った場合です。このコードには includes がありません。'],
      ['10回', '作者を取る10回に加えて、届け出の一覧を取る最初の1回があります。'],
    ],
    '一覧の1回に加え、ループの中で post.user を読むたびに作者を1回ずつ取りに行く。1+N で11回。これがN+1問題。',
    '# posts は10件。Post は belongs_to :user\nPost.all.each do |post|\n  puts post.user.name\nend'),
  battle('rails-clown-6',
    '道化師は通行人を一人ずつ呼び止め、そのたびに名簿の倉庫まで往復させる。このビューで、件数分の往復（問い合わせ）を起こしているのはどこ？',
    'ループの中の quest.villager（1件ごとに村人を取りに行く）',
    [
      ['ループの中の <%= %>（表示のたびに問い合わせる）', '<%= %> は取り出した値を画面に書き出すだけです。問い合わせを起こすのは、まだ読み込まれていない関連 quest.villager です。'],
      ['Quest.all が1件ごとに問い合わせる', 'Quest.all は依頼をまとめて1回で取ります。1件ずつの往復はループの中で起きています。'],
      ['each が1周ごとに Quest を取り直す', 'each は取り出し済みの依頼を順に回るだけで、依頼を取り直しません。'],
    ],
    '関連は初めて読んだときに問い合わせる（遅延読み込み）。ループの中で読むと件数分の問い合わせになる。',
    '# QuestsController#index\n@quests = Quest.all\n\n# app/views/quests/index.html.erb\n<% @quests.each do |quest| %>\n  <%= quest.title %> / <%= quest.villager.name %>\n<% end %>'),
  battle('rails-clown-7',
    '関所の通行人（travelers）の一覧。条件は3つ：①出身村（belongs_to :village）の地方が「北」の人だけに絞る ②各人の村の名前も表示する ③ループの中で村を取りに行かない。3つを同時に満たす書き方は？',
    'Traveler.eager_load(:village).where(villages: { region: "北" })',
    [
      ['Traveler.preload(:village).where(villages: { region: "北" })', 'preload は村を別の問い合わせで取るので、通行人を取る問い合わせに villages の表がありません。村の列で絞り込めずエラーになります。'],
      ['Traveler.joins(:village).where(villages: { region: "北" })', '①は満たします。ただ joins は絞り込みに使うだけで村のデータを読み込まないので、表示のたびに村を1件ずつ取りに行き③を破ります（表示しないなら joins が一番軽い選択です）。'],
      ['Traveler.eager_load(:village)', '②③は満たしますが、①の絞り込みがありません。全員が並びます。'],
    ],
    '絞り込みにも表示にも村を使うなら eager_load。LEFT OUTER JOIN で通行人と村を1回で取るので、村の列で絞り込みながら読み込める。絞り込みだけなら joins、表示だけなら preload / includes と、使い道で選ぶ。preload は表ごとに別の問い合わせなので関連の列で絞れない。includes は普段 preload のように動き、where(villages: ...) のように関連の表を条件に使うと eager_load と同じ JOIN に切り替わる。',
    '# villages: id, name, region\n@travelers = ???\n\n<% @travelers.each do |traveler| %>\n  <%= traveler.name %>（<%= traveler.village.name %>）\n<% end %>',
    'advanced'),
  // includes で解く
  battle('rails-clown-8',
    '届け出（posts）が10件ある。作者をまとめて先に取るように直した。問い合わせは何回になる？',
    '2回（届け出の1回 ＋ 作者をまとめて取る1回）',
    [
      ['1回', 'この書き方の includes は表を結合せず、届け出と作者を別々に1回ずつ取ります。'],
      ['11回', '11回は includes を付ける前の数です。includes(:user) で作者は1回にまとまります。'],
      ['10回', 'ループの中ではもう問い合わせません。作者は取り出し済みのものを読むだけです。'],
    ],
    'includes(:user) は届け出を取ったあと、必要な作者を WHERE id IN (...) でまとめて1回で取る（Eager Loading）。件数が増えても2回のまま。',
    '# posts は10件\nPost.includes(:user).each do |post|\n  puts post.user.name\nend'),
  battle('rails-clown-9',
    'Quest モデルには belongs_to :villager があり、テーブル名は villagers。依頼主をまとめて先に取るとき ??? に入るのは？',
    ':villager',
    [
      [':villagers', 'includes に渡すのはテーブル名ではなく、モデルに書いた関連の名前です。Quest に villagers という関連はありません。'],
      [':villager_id', 'villager_id は外部キーの列名です。includes には関連の名前を渡します。'],
      ['Villager', 'includes はモデルのクラスではなく、関連の名前（シンボル）を受け取ります。'],
    ],
    'includes の引数は Quest に書いた belongs_to :villager の名前。テーブル名や列名ではない。',
    'class Quest < ApplicationRecord\n  belongs_to :villager\nend\n\n@quests = Quest.includes(???)'),
  battle('rails-clown-10',
    '届け出（posts）が10件ある。preload ではなく eager_load で作者を読み込んだ。問い合わせは何回？',
    '1回（LEFT OUTER JOIN で届け出と作者を一度に取る）',
    [
      ['2回', '2回は preload（や、ふだんの includes）の数え方です。eager_load は表を結合して1回で取ります。'],
      ['11回', '11回は何も先読みしないときの数です。eager_load なら作者はループの前に読み込み済みです。'],
      ['10回', 'ループの中ではもう問い合わせません。作者は取り出し済みのものを読むだけです。'],
    ],
    'preload は関連ごとに別の問い合わせ（ここでは2回）、eager_load は LEFT OUTER JOIN で1回。どちらもループの中では問い合わせない。',
    '# posts は10件\nPost.eager_load(:user).each do |post|\n  puts post.user.name\nend'),
  battle('rails-clown-11',
    'N+1 の見落としを防ぐため strict_loading を付け、作者だけ先読みした。このループを動かすと、どこでどうなる？',
    '1周目の post.board.name で ActiveRecord::StrictLoadingViolationError が起き、ループが止まる',
    [
      ['1周目の post.user.name でエラーが起きる', '作者は includes(:user) で先読み済みなので、読んでもエラーになりません。'],
      ['エラーにはならず、掲示板だけ1件ずつ取りに行く（N+1 が残る）', 'strict_loading を付けると、先読みしていない関連をあとから読むこと自体が禁止され、黙って取りに行かずエラーになります。'],
      ['Rails が board も自動で先読みに加え、最後まで表示される', 'strict_loading は先読みを足してはくれません。読み忘れを知らせるだけで、直すのは includes を書く人です。'],
    ],
    'strict_loading は先読みしていない関連を読んだ瞬間に StrictLoadingViolationError を起こす。ループの1周目で読み忘れ（board）が分かるので、N+1 をデータが増える前に見つけられる。includes(:user, :board) にすれば最後まで通る。',
    '# Post は belongs_to :user と belongs_to :board\nPost.strict_loading.includes(:user).each do |post|\n  puts post.user.name\n  puts post.board.name\nend'),
  battle('rails-clown-12',
    'ギルド一覧に冒険者の人数を出すと、ギルドごとに人数を数える問い合わせが起きる。counter_cache で人数を guilds の行に持たせたい。正しい組み合わせは？',
    'Adventurer の belongs_to :guild に counter_cache: true を付け、guilds テーブルに adventurers_count 列を足す',
    [
      ['Guild の has_many :adventurers に counter_cache: true を付け、adventurers テーブルに guilds_count 列を足す', 'counter_cache: true は外部キーを持つ belongs_to の側に書きます。人数をしまう列は、数えられる側ではなく親の guilds に置きます。'],
      ['Adventurer の belongs_to :guild に counter_cache: true を付けるだけ（列は自動で作られる）', 'counter_cache は列を作ってくれません。マイグレーションで guilds に adventurers_count 列を足す必要があります。'],
      ['Adventurer の belongs_to :guild に counter_cache: true を付け、adventurers テーブルに adventurers_count 列を足す', '人数は「ギルドごと」の値なので、親の guilds の行に置きます。冒険者の行に置いても、ギルドの人数にはなりません。'],
    ],
    'counter_cache は belongs_to の側に書き、親の表に「子の複数形_count」列を用意する。冒険者が増減すると Rails が guilds.adventurers_count を更新し、guild.adventurers.size は問い合わせずにこの列を読む（count は毎回数えに行く）。すでにある行の数は Guild.reset_counters で合わせる。',
    '# app/views/guilds/index.html.erb\n<% @guilds.each do |guild| %>\n  <%= guild.name %>：<%= guild.adventurers.size %>人\n<% end %>'),
];

export const clownBattleSet: string[] = clownBattleQuestions.map(({ id }) => id);
export const clownBattleReasons: Record<string, Record<string, string>> = reasons;
export const clownBattleGenres: Record<string, string> = Object.fromEntries(
  clownBattleSet.map(id => [id, Number(id.split('-').pop()) <= 4 ? 'relations' : 'query-efficiency']),
);
