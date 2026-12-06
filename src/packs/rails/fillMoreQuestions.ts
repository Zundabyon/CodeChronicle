import type { Question } from '../../content';

// Ruby on Rails パック：中級・上級のコード穴埋め（担当F）。Rails 7.1 以降の書き方。
// 通常戦の形式比率（4択:穴埋め選択:穴埋め入力 = 2:1:1）に対して少なかった穴埋めを補う。
// ジャンルは docs/architecture/question-genres.md（genres.json の id）。
type Wrong = [option: string, reason: string];
let ordinal = 0;
const reasons: Record<string, Record<string, string>> = {};
const genres: Record<string, string> = {};

const fc = (
  id: string, genre: string, difficulty: Question['difficulty'], prompt: string, code: string, filename: string,
  correct: string, wrongs: [Wrong, Wrong, Wrong], explanation: string,
): Question => {
  const options = [correct, ...wrongs.map(([option]) => option)];
  const answer = ordinal++ % 4;
  options.splice(answer, 0, options.shift()!);
  reasons[id] = Object.fromEntries(wrongs);
  genres[id] = genre;
  return {
    id, difficulty, topic: 'rails', kind: 'fill-choice', prompt, code, filename,
    options: options as [string, string, string, string], answer, reveal: correct, explanation,
  };
};
const fi = (
  id: string, genre: string, difficulty: Question['difficulty'], prompt: string, code: string, filename: string,
  accepted: string[], explanation: string,
): Question => {
  genres[id] = genre;
  return { id, difficulty, topic: 'rails', kind: 'fill-input', prompt, code, filename, accepted, reveal: accepted[0], explanation };
};

export const fillMoreQuestions: Question[] = [
  // ════════ 中級：穴埋め選択 ════════
  fc('rails-f-1', 'data-read', 'intermediate', '依頼を1件も出していない村人だけを一覧にしたい（Rails 6.1 以降）。①に入るのは？',
`# app/models/villager.rb
# class Villager < ApplicationRecord
#   has_many :quests
# end

class VillagersController < ApplicationController
  # GET /villagers/idle
  def idle
    @villagers = Villager.where.【①】(:quests).order(:name)
  end

  def busy
    @villagers = Villager.where.associated(:quests).distinct.order(:name)
  end
end`, 'app/controllers/villagers_controller.rb', 'missing',
    [['associated', 'associated は関連が「ある」ものに絞ります。下の busy と同じで、依頼を出した村人になります。'],
     ['not', 'not は where の条件（ハッシュなど）を否定するものです。関連の名前だけを渡しても「関連がない」の意味にはなりません。'],
     ['none', 'where のあとに none は書けません。Villager.none は常に空の一覧を返すもので、関連の有無で絞りません。']],
    'where.missing(:quests) は LEFT OUTER JOIN して quests.id IS NULL の村人、つまり依頼が1件もない村人に絞る。反対に where.associated(:quests) は関連がある村人に絞る（JOIN するので distinct で重複を除いている）。'),

  fc('rails-f-2', 'data-read', 'intermediate', 'Rails 8 の認証ジェネレータを使っている。ランクが S の依頼と、急ぎ（urgent が true）の依頼を、どちらか一方でも満たせば一覧に出したい。①に入るのは？',
`class QuestsController < ApplicationController
  allow_unauthenticated_access only: :featured

  # GET /quests/featured
  # S ランクの依頼と、急ぎの依頼を一度に見せる
  def featured
    s_rank = Quest.where(rank: "S")
    urgent = Quest.where(urgent: true)

    @quests = s_rank.【①】(urgent).order(created_at: :desc)
  end
end`, 'app/controllers/quests_controller.rb', 'or',
    [['and', 'and は両方の条件を満たす依頼（S ランクで、しかも急ぎ）だけになります。'],
     ['merge', 'merge は条件を合わせて AND にします。S ランクで急ぎの依頼だけが残ります。'],
     ['union', 'Active Record の関係（Relation）に union というメソッドはありません。NoMethodError になります。']],
    'or は「どちらかを満たす」条件の関係を作る。or に渡す関係は、同じモデルで、where 以外の違い（joins など）がない形にそろえる。and と merge は「両方を満たす」になる。'),

  fc('rails-f-3', 'data-create', 'intermediate', 'ログイン中の人の依頼として作り、まだ保存しない。下の if @quest.save で、保存の成功と検証の失敗を分けたい。①に入るのは？',
`class QuestsController < ApplicationController
  def new
    @quest = Quest.new
  end

  def create
    @quest = Current.user.quests.【①】(quest_params)

    if @quest.save
      redirect_to @quest, notice: "依頼を出しました"
    else
      render :new, status: :unprocessable_entity
    end
  end

  private

  def quest_params
    params.require(:quest).permit(:title, :reward)
  end
end`, 'app/controllers/quests_controller.rb', 'build',
    [['create', 'create はその場で保存まで行います。直後の save は2回目の保存になり、「まだ保存しない」という条件に合いません。'],
     ['create!', '保存まで行い、検証に失敗すると例外になります。else に進む前に処理が止まります。'],
     ['find_or_create_by', '同じ値の依頼があれば作らずに取り出し、なければ保存します。新しい依頼を作る処理になりません。']],
    'Current.user.quests.build は user_id を入れた新しい依頼をメモリ上に作るだけ（関連の new と同じ）。保存は save に任せ、true / false で分岐する。'),

  fc('rails-f-4', 'data-update', 'intermediate', 'Rails 8 の認証ジェネレータを使っている。依頼の詳細を開くたびに、閲覧数 views_count を1増やしてデータベースに書きたい。検証やコールバックは要らない。①に入るのは？',
`class QuestsController < ApplicationController
  allow_unauthenticated_access only: :show
  before_action :set_quest, only: :show

  def show
    @quest.【①】(:views_count)
  end

  private

  def set_quest
    @quest = Quest.find(params[:id])
  end
end`, 'app/controllers/quests_controller.rb', 'increment!',
    [['increment', '! のない increment はメモリ上の値を増やすだけで、データベースには書きません。'],
     ['touch', 'touch は updated_at などの日時を今に書き換えるだけで、views_count は増えません。'],
     ['toggle!', 'toggle! は true / false の列を反転するものです。数を1増やす処理ではありません。']],
    'increment!(:views_count) は、その列だけを1増やしてデータベースに書く。検証とコールバックは飛ばす。ほかの列の変更は保存しない。'),

  fc('rails-f-5', 'data-delete', 'intermediate', 'Quest には、受付中の依頼を消させない before_destroy（throw(:abort) で止める）がある。止められたら else で知らせたい。①に入るのは？',
`class QuestsController < ApplicationController
  before_action :set_quest, only: :destroy

  def destroy
    if @quest.【①】
      redirect_to quests_path, notice: "依頼を取り下げました", status: :see_other
    else
      redirect_to @quest, alert: "受付中の依頼は取り下げられません", status: :see_other
    end
  end

  private

  def set_quest
    @quest = Current.user.quests.find(params[:id])
  end
end`, 'app/controllers/quests_controller.rb', 'destroy',
    [['destroy!', '止められると ActiveRecord::RecordNotDestroyed の例外になります。false を返さないので else に進みません。'],
     ['delete', 'delete はコールバックを飛ばして SQL で消すので、before_destroy の確認が働かず受付中でも消えます。'],
     ['destroyed?', '消されたかどうかを確かめるだけで、消す処理は行いません。いつも else に進みます。']],
    'destroy は before_destroy で throw(:abort) されると false を返す。false を分岐で扱いたいときは destroy、例外で扱いたいときは destroy! を使う。'),

  fc('rails-f-6', 'relations', 'intermediate', '依頼を書き換えたら、依頼主の村人の updated_at も今の時刻にしたい（村人ページの表示をキャッシュしているため）。①に入るのは？',
`# app/models/quest.rb
class Quest < ApplicationRecord
  belongs_to :villager, 【①】

  validates :title, presence: true
end

# app/models/villager.rb
# class Villager < ApplicationRecord
#   has_many :quests
# end

# 例：依頼を書き換えると
# quest.update!(title: "薬草採り（急ぎ）")
# → quest.villager.updated_at も新しくなってほしい`, 'app/models/quest.rb', 'touch: true',
    [['counter_cache: true', '村人の quests_count 列で依頼の数を数える設定です。updated_at は書き換えません。'],
     ['autosave: true', '依頼を保存するときに、変更された村人も一緒に保存する設定です。村人に変更がなければ updated_at は変わりません。'],
     ['dependent: :destroy', 'belongs_to に付けると、依頼を消したときに村人まで消します。目的と違ううえに危険です。']],
    'belongs_to に touch: true を付けると、依頼の保存・削除のときに親（村人）の updated_at も更新される。updated_at をキーにしたキャッシュを、子の変更でも作り直せる。'),

  fc('rails-f-7', 'query-efficiency', 'intermediate', '依頼の一覧で、依頼主の村人の名前と、その村人が入っているギルドの名前を表示する。ループの中で問い合わせを増やさないため、①に入るのは？',
`# Quest belongs_to :villager
# Villager belongs_to :guild

class QuestsController < ApplicationController
  def index
    @quests = Quest.includes(【①】).order(created_at: :desc)
  end
end

# app/views/quests/index.html.erb
# <% @quests.each do |quest| %>
#   <p>
#     <%= quest.title %>：
#     <%= quest.villager.name %>（<%= quest.villager.guild.name %>）
#   </p>
# <% end %>`, 'app/controllers/quests_controller.rb', 'villager: :guild',
    [[':villager', '村人はまとめて読めますが、ギルドは村人ごとに1回ずつ読みに行き、問い合わせが件数分増えます。'],
     [':villager, :guild', 'Quest には guild という関連がありません。並べて書くと「Quest の guild」を探して AssociationNotFoundError になります。'],
     ['guild: :villager', '向きが逆です。Quest から直接 guild はたどれないので、エラーになります。']],
    '関連の先の関連は、ハッシュで villager: :guild と入れ子に書く。依頼・村人・ギルドの3回程度の問い合わせで済む。'),

  fc('rails-f-8', 'validation', 'intermediate', '冒険者の名前は、同じギルドの中では重複させない。別のギルドなら同じ名前でもよい。①に入るのは？',
`class Adventurer < ApplicationRecord
  belongs_to :guild

  validates :name, presence: true
  validates :name, uniqueness: { 【①】 }
end

# 例
# guild_a に "Rio" がいる
# guild_a に "Rio" を足す → 失敗してほしい
# guild_b に "Rio" を足す → 保存できてほしい
#
# DB 側も add_index :adventurers, [:guild_id, :name], unique: true
# でそろえておく`, 'app/models/adventurer.rb', 'scope: :guild_id',
    [['case_sensitive: false', '大文字と小文字を区別しないで比べる設定です。ギルドごとに分けて比べる設定ではありません。'],
     ['allow_nil: true', 'name が nil のときに検証を飛ばす設定です。ギルドで分けません。'],
     ['on: :create', '新しく作るときだけ検証する設定です。比べる範囲は全ギルドのままです。']],
    'uniqueness の scope に列を渡すと、その列が同じ行の中だけで重複を確かめる。同時の登録で検証をすり抜けることがあるので、DB の一意インデックスも同じ組み合わせで付ける。'),

  fc('rails-f-9', 'validation', 'intermediate', '依頼のランク rank は S・A・B・C のどれかだけを許したい。①に入るのは？',
`class Quest < ApplicationRecord
  RANKS = %w[S A B C].freeze

  belongs_to :villager

  validates :title, presence: true
  validates :rank, 【①】: { in: RANKS }
end

# Quest.new(title: "薬草採り", rank: "A").valid?  # => true
# Quest.new(title: "薬草採り", rank: "Z").valid?  # => false
# Quest.new(title: "薬草採り", rank: nil).valid?  # => false`, 'app/models/quest.rb', 'inclusion',
    [['exclusion', 'exclusion は「この一覧に入っていたらだめ」です。逆に S・A・B・C だけが拒まれます。'],
     ['format', 'format は正規表現で形を確かめるもので、in: で一覧を受け取りません。'],
     ['length', 'length は文字数の検証です。in: に文字列の一覧を渡す使い方はできません。']],
    'inclusion: { in: 一覧 } は、値が一覧に入っているときだけ通す。nil も一覧にないので通らない（空を許すなら allow_nil: true）。'),

  fc('rails-f-10', 'authz', 'intermediate', '管理者でない人が管理画面を開いたら、トップへ戻して、アクション本体は動かさないようにしたい。①に入るのは？',
`class Admin::QuestsController < ApplicationController
  before_action :require_admin

  def index
    @quests = Quest.order(created_at: :desc)
  end

  def destroy
    Quest.find(params[:id]).destroy
    redirect_to admin_quests_path, status: :see_other
  end

  private

  def require_admin
    【①】 unless Current.user.admin?
  end
end`, 'app/controllers/admin/quests_controller.rb', 'redirect_to root_path, alert: "管理者だけが使えます"',
    [['return false', 'コントローラの before_action は、false を返しても止まりません。そのまま index や destroy が動きます。'],
     ['flash[:alert] = "管理者だけが使えます"', 'メッセージを入れるだけで、応答を返していません。アクション本体がそのまま動きます。'],
     ['throw :abort', 'throw :abort はモデルのコールバックを止める書き方です。コントローラの before_action では止まらず、受け止められない throw としてエラーになります。']],
    'before_action の中で redirect_to や render、head で応答を返すと、そこで止まり、アクション本体は動かない。false を返すだけでは止まらない。'),

  fc('rails-f-11', 'security', 'intermediate', 'users テーブルには password_digest 列がある。パスワードを平文で保存せず、User.authenticate_by でログインを確かめたい。①に入るのは？',
`# app/models/user.rb
class User < ApplicationRecord
  【①】

  normalizes :email_address, with: ->(e) { e.strip.downcase }
end

# app/controllers/sessions_controller.rb
# def create
#   if user = User.authenticate_by(params.permit(:email_address, :password))
#     start_new_session_for user
#     redirect_to after_authentication_url
#   else
#     redirect_to new_session_path, alert: "メールアドレスかパスワードが違います"
#   end
# end`, 'app/models/user.rb', 'has_secure_password',
    [['has_secure_token', 'ランダムな文字列のトークン列を作る仕組みです。パスワードを暗号学的なハッシュにして確かめる仕組みではありません。'],
     ['encrypts :password', '暗号化は鍵があれば元に戻せます。パスワードは元に戻せないハッシュで持つものです。password 列もありません。'],
     ['validates :password, presence: true', '入力が空でないかを確かめるだけで、ハッシュにして保存したり照らし合わせたりはしません。']],
    'has_secure_password（bcrypt を使う）は、password を受け取って password_digest にハッシュで保存し、authenticate / authenticate_by で照らし合わせる。Rails 8 の認証ジェネレータも User にこの1行を書く。'),

  fc('rails-f-12', 'transactions', 'intermediate', '薬の購入で、所持金がマイナスになったら購入全体を取り消したい。例外は外へ出さず、purchased が false のまま下の分岐に進みたい。①に入るのは？',
`class PurchasesController < ApplicationController
  def create
    potion = Potion.find(params[:potion_id])
    buyer  = Current.user
    purchased = false

    ActiveRecord::Base.transaction do
      potion.update!(stock: potion.stock - 1)
      buyer.update!(gold: buyer.gold - potion.price)
      【①】 if buyer.gold.negative?
      purchased = true
    end

    if purchased
      redirect_to potion, notice: "購入しました"
    else
      redirect_to potion, alert: "所持金が足りません"
    end
  end
end`, 'app/controllers/purchases_controller.rb', 'raise ActiveRecord::Rollback',
    [['raise "所持金が足りません"', '取り消しはされますが、例外がブロックの外へ出て処理が止まり、エラーの画面になります。'],
     ['false', '値を書いただけでは何も起きません。次の行に進み、購入がそのまま確定します。'],
     ['buyer.errors.add(:gold, "が足りません")', 'エラーのメッセージを足すだけで、取り消しも中断もしません。購入が確定します。']],
    'raise ActiveRecord::Rollback はブロック内の変更を取り消し、例外をブロックの外へ出さない。そのため purchased = true は実行されず、false のまま分岐に進む。'),

  fc('rails-f-13', 'testing', 'intermediate', '依頼の詳細ページの h1 に、依頼の題名「薬草採り」が出ていることを確かめたい。①に入るのは？',
`require "test_helper"

class QuestsControllerTest < ActionDispatch::IntegrationTest
  # fixtures の quests(:herb) は title: 薬草採り
  test "詳細ページの見出しに題名が出る" do
    quest = quests(:herb)

    get quest_url(quest)

    assert_response :success
    【①】 "h1", "薬草採り"
  end
end`, 'test/controllers/quests_controller_test.rb', 'assert_select',
    [['assert_equal', '"h1" と "薬草採り" という2つの文字列を比べるだけなので、必ず失敗します。画面の中は見ていません。'],
     ['assert_response', '応答の状態コードを確かめるものです。"h1" は状態として扱えません。'],
     ['assert_includes', '"h1" という文字列に "薬草採り" が含まれるかを調べるだけで、画面の HTML を見ていません。']],
    'assert_select（Rails 7.1 以降は assert_dom とも書ける）は、応答の HTML から CSS セレクタで要素を探し、中身の文字を確かめる。'),

  fc('rails-f-14', 'migrations', 'intermediate', 'quests.status の初期値を、なし（nil）から "open" に変える。db:rollback で元に戻せるようにしたい。①に入るのは？',
`class ChangeStatusDefaultOnQuests < ActiveRecord::Migration[7.1]
  def change
    change_column_default :quests, :status, 【①】
  end
end

# 実行すると
#   新しく作る依頼の status は "open" から始まる
#
# bin/rails db:rollback すると
#   初期値がなし（nil）に戻ってほしい
#
# すでにある依頼の status は書き換わらない`, 'db/migrate/20260501000000_change_status_default_on_quests.rb', 'from: nil, to: "open"',
    [['"open"', '新しい値だけでは、戻すときの元の値が分かりません。change の中では戻せない（IrreversibleMigration）マイグレーションになります。'],
     ['default: "open"', 'change_column_default の3つ目は「新しい初期値」か「from と to のそろったハッシュ」です。default: のハッシュは from / to として読まれず、"open" を初期値にする意図どおりになりません。'],
     ['to: "open"', 'from がないとハッシュ全体が新しい初期値として扱われ、"open" にもならず、ロールバックでも戻せません。']],
    'change_column_default は from: と to: の両方を書くと、ロールバックで from に戻せる。新しい値だけだと戻し方が分からない。'),

  fc('rails-f-15', 'routing', 'intermediate', 'ログイン中の自分のプロフィールを /profile で表示・編集する。URL に番号（:id）は付けない。①に入るのは？',
`Rails.application.routes.draw do
  resources :guilds
  resources :quests

  # GET   /profile       → profiles#show
  # GET   /profile/edit  → profiles#edit
  # PATCH /profile       → profiles#update
  【①】 :profile, only: %i[ show edit update ]

  root "quests#index"
end`, 'config/routes.rb', 'resource',
    [['resources', '複数形の resources は /profile/:id のように番号付きのパスを作ります。'],
     ['namespace', 'namespace は Admin:: のような入れ物を作るもので、ブロックの中に書いたルートにしか効きません。プロフィールのルートはできません。'],
     ['member', 'member は resources のブロックの中で、番号付きのパスを足すものです。外に単独では書けません。']],
    '単数の resource は「その人にとって1つしかないもの」に使い、:id のないパスを作る。コントローラ名は複数形の ProfilesController のまま。'),

  // ════════ 中級：穴埋め入力 ════════
  fi('rails-f-16', 'routing', 'intermediate', '依頼を受ける操作を POST /quests/:id/accept で QuestsController#accept に送りたい。パスヘルパーは accept_quest_path(@quest)。①に入る語を書いてください。',
`Rails.application.routes.draw do
  resources :quests do
    【①】 do
      post :accept
    end
  end

  root "quests#index"
end

# bin/rails routes -c quests の一部
# accept_quest POST /quests/:id/accept(.:format) quests#accept
#       quests GET  /quests(.:format)            quests#index
#        quest GET  /quests/:id(.:format)        quests#show`, 'config/routes.rb', ['member'],
    'member のブロックに書いたルートは、1件を指す /quests/:id/〜 になる。collection に書くと番号なしの /quests/〜 になる。'),

  fi('rails-f-17', 'routing', 'intermediate', '管理画面を /admin/quests に作り、Admin::QuestsController（app/controllers/admin/quests_controller.rb）で受けたい。パスヘルパーは admin_quests_path。①に入る語を書いてください。',
`Rails.application.routes.draw do
  resources :quests, only: %i[ index show ]

  【①】 :admin do
    resources :quests
  end

  root "quests#index"
end

# 期待するルート
#   GET /admin/quests      → admin/quests#index（admin_quests_path）
#   GET /admin/quests/:id  → admin/quests#show （admin_quest_path）
#   GET /quests            → quests#index`, 'config/routes.rb', ['namespace'],
    'namespace :admin は、パスに /admin を、コントローラに Admin:: を、ヘルパーに admin_ を付ける。scope "admin" はパスだけを変えるので、コントローラは QuestsController のままになる。'),

  fi('rails-f-18', 'migrations', 'intermediate', '村人の email を、データベースの側でも重複させないインデックスにしたい。①に入るキーワードを書いてください。',
`class AddEmailIndexToVillagers < ActiveRecord::Migration[7.1]
  def change
    add_index :villagers, :email, 【①】: true
  end
end

# app/models/villager.rb
# class Villager < ApplicationRecord
#   validates :email, presence: true, uniqueness: true
# end
#
# 同時に同じ email で2件届いても、
# 2件目は DB が拒んで ActiveRecord::RecordNotUnique になる`, 'db/migrate/20260502000000_add_email_index_to_villagers.rb', ['unique'],
    'add_index に unique: true を付けると一意インデックス（CREATE UNIQUE INDEX）になる。モデルの uniqueness は同時の登録をすり抜けることがあるので、DB の制約と組み合わせる。'),

  fi('rails-f-19', 'migrations', 'intermediate', '既存の quests テーブルに、ギルドを指す guild_id 列を足したい。インデックスと外部キー制約も一緒に作る1行の、①に入るメソッド名を書いてください。',
`class AddGuildToQuests < ActiveRecord::Migration[7.1]
  def change
    【①】 :quests, :guild, foreign_key: true
  end
end

# できあがるもの
#   quests.guild_id（bigint）
#   index_quests_on_guild_id
#   guilds.id を指す外部キー
#
# app/models/quest.rb には belongs_to :guild を書く`, 'db/migrate/20260503000000_add_guild_to_quests.rb', ['add_reference', 'add_belongs_to'],
    'add_reference :quests, :guild は guild_id 列とインデックスを作り、foreign_key: true で外部キー制約も付ける。add_belongs_to は同じ働きの別名。add_column では列だけでインデックスも外部キーも付かない。'),

  fi('rails-f-20', 'views', 'intermediate', '依頼の登録・編集フォームを作る。@quest が新しければ POST /quests、保存済みなら PATCH /quests/:id へ送るフォームにしたい。①に入るヘルパー名を書いてください。',
`<%# app/views/quests/_form.html.erb %>
<%= 【①】 model: @quest do |form| %>
  <div>
    <%= form.label :title, "題名" %>
    <%= form.text_field :title %>
  </div>

  <div>
    <%= form.label :reward, "報酬" %>
    <%= form.number_field :reward %>
  </div>

  <%= form.submit %>
<% end %>`, 'app/views/quests/_form.html.erb', ['form_with'],
    'form_with model: @quest は、@quest が保存済みかどうかで送り先とメソッドを自動で決める（PATCH は隠し項目 _method で送る）。CSRF のトークンも自動で入る。'),

  fi('rails-f-21', 'views', 'intermediate', '依頼の一覧で、1件ずつ app/views/quests/_quest.html.erb を使って表示する。ループを書かずに、全件を部分テンプレートで描きたい。①に入るキーワードを書いてください。',
`<%# app/views/quests/index.html.erb %>
<h1>依頼の一覧</h1>

<div id="quests">
  <%= render partial: "quest", 【①】: @quests %>
</div>

<p>全 <%= @quests.size %> 件</p>

<%= link_to "新しい依頼", new_quest_path %>

<%# _quest.html.erb の中では、ローカル変数 quest で1件を使う %>
<%# 例：quest.title と quest.reward を表示する %>`, 'app/views/quests/index.html.erb', ['collection'],
    'render partial: "quest", collection: @quests は、1件ごとに _quest を描き、各回でローカル変数 quest に1件を入れる。<%= render @quests %> は同じことの短い書き方。'),

  fi('rails-f-22', 'views', 'intermediate', 'レイアウトの <title> に、ページごとの題を出したい。一覧のビューから題「依頼の一覧」を渡す。①に入るメソッド名を書いてください。',
`<%# app/views/quests/index.html.erb %>
<% 【①】 :title, "依頼の一覧" %>

<h1>依頼の一覧</h1>

<div id="quests">
  <%= render @quests %>
</div>

<%= link_to "新しい依頼", new_quest_path %>

<%# レイアウト（app/views/layouts/application.html.erb）では %>
<%# head の title の中で yield(:title) を呼んでいる %>
<%# → ブラウザのタブに「依頼の一覧 | 冒険者ギルド」と出てほしい %>`, 'app/views/quests/index.html.erb', ['content_for', 'provide'],
    'content_for :title, "…" でビューから名前付きの中身を渡し、レイアウトの yield(:title) で取り出す。provide も同じ用途で使える（流し込み向けで、一度で確定する）。'),

  fi('rails-f-23', 'data-read', 'intermediate', '依頼の数をランクごとに数え、{ "S" => 2, "A" => 5, ... } のハッシュで受け取りたい。①に入るメソッド名を書いてください。',
`class Admin::ReportsController < ApplicationController
  def show
    @rank_counts = Quest.【①】(:rank).count
    # => { "S" => 2, "A" => 5, "B" => 9, "C" => 14 }

    @open_count = Quest.where(status: "open").count
  end
end

# app/views/admin/reports/show.html.erb
# <% @rank_counts.each do |rank, count| %>
#   <p><%= rank %> ランク：<%= count %> 件</p>
# <% end %>`, 'app/controllers/admin/reports_controller.rb', ['group', 'regroup'],
    'group(:rank).count は SQL の GROUP BY rank で数え、ランクをキー・件数を値にしたハッシュを返す。全件を Ruby に読んで数えるより速い。regroup（Rails 7.1 以降、それまでの group を置き換える）でもここでは同じ結果になる。'),

  fi('rails-f-24', 'data-read', 'intermediate', '完了した依頼の報酬 reward の合計を、データベースで計算して1つの数で受け取りたい。①に入るメソッド名を書いてください。',
`class Admin::ReportsController < ApplicationController
  def show
    done = Quest.where(done: true)

    @done_count  = done.count
    @reward_total = done.【①】(:reward)
    # => 例：12850
  end
end

# app/views/admin/reports/show.html.erb
# <p>完了した依頼：<%= @done_count %> 件</p>
# <p>支払った報酬の合計：<%= @reward_total %> G</p>`, 'app/controllers/admin/reports_controller.rb', ['sum'],
    'sum(:reward) は SQL の SUM で合計を計算する。maximum・minimum・average も同じ形で使える。pluck(:reward).sum は全件の値を Ruby に持ってきてから足すので無駄が多い。'),

  fi('rails-f-25', 'validation', 'intermediate', '保存に失敗したとき、フォームの上に「Title can\'t be blank」のような、項目名付きの文を1行ずつ並べたい。①に入るメソッド名を書いてください。',
`<%# app/views/quests/_form.html.erb %>
<%= form_with model: @quest do |form| %>
  <% if @quest.errors.any? %>
    <div class="errors">
      <h2><%= @quest.errors.count %> 件の入力ミスがあります</h2>
      <ul>
        <% @quest.errors.【①】.each do |message| %>
          <li><%= message %></li>
        <% end %>
      </ul>
    </div>
  <% end %>

  <%= form.text_field :title %>
  <%= form.submit %>
<% end %>`, 'app/views/quests/_form.html.erb', ['full_messages', 'to_a'],
    'errors.full_messages は、項目名を付けたエラー文の配列を返す。errors.to_a は同じ働きの別名。errors.any? で失敗の有無、errors.count で件数が分かる。'),

  fi('rails-f-26', 'testing', 'intermediate', '期限 deadline を過ぎた依頼は expired? が true になる。テストの結果が実行した日で変わらないよう、時刻を 2026年5月2日に固定して確かめたい。①に入るメソッド名を書いてください。',
`require "test_helper"

class QuestTest < ActiveSupport::TestCase
  test "期限を過ぎた依頼は expired? が true" do
    quest = Quest.new(title: "薬草採り", deadline: Date.new(2026, 5, 1))

    【①】 Time.zone.local(2026, 5, 2) do
      assert quest.expired?
    end
  end

  test "期限のない依頼は expired? が false" do
    quest = Quest.new(title: "薬草採り", deadline: nil)

    assert_not quest.expired?
  end
end`, 'test/models/quest_test.rb', ['travel_to'],
    'travel_to は、ブロックの中だけ現在の時刻（Time.current や Date.current）を指定した時刻にする。freeze_time は今の時刻で止めるだけで、日時を指定できない。'),

  fi('rails-f-27', 'security', 'intermediate', '村人の秘密の覚え書き secret_note を、データベースには暗号化して保存し、読むときは自動で元に戻したい（Active Record Encryption の鍵は用意済み）。①に入るメソッド名を書いてください。',
`class Villager < ApplicationRecord
  has_many :quests

  【①】 :secret_note

  validates :name, presence: true
end

# villager.update!(secret_note: "東の洞窟に宝がある")
# villager.secret_note
#   # => "東の洞窟に宝がある"（自動で元に戻る）
# データベースの secret_note 列
#   # => 暗号化された文字列
#
# 鍵は bin/rails db:encryption:init で作り、credentials に入れてある`, 'app/models/villager.rb', ['encrypts'],
    'encrypts :secret_note（Rails 7.0 以降）は、保存の前に暗号化し、読み出しで復号する。データベースやバックアップが漏れても中身を読まれにくくなる。パスワードのように戻す必要がないものは has_secure_password のハッシュを使う。'),

  // ════════ 上級：穴埋め選択 ════════
  fc('rails-f-28', 'query-efficiency', 'advanced', 'ギルド20件の一覧で、各ギルドの冒険者全員の名前を出す。冒険者が何千人もいるギルドがあり、JOIN で「ギルド×冒険者」の行に膨らむのは避けたい。あとで誰かが冒険者の条件を足しても、1回の JOIN に切り替わらないようにしたい。①に入るのは？',
`class GuildsController < ApplicationController
  def index
    @guilds = Guild.order(:name).limit(20).【①】(:adventurers)
  end
end

# app/views/guilds/index.html.erb
# <% @guilds.each do |guild| %>
#   <h2><%= guild.name %></h2>
#   <% guild.adventurers.each do |adventurer| %>
#     <span><%= adventurer.name %></span>
#   <% end %>
# <% end %>`, 'app/controllers/guilds_controller.rb', 'preload',
    [['includes', '今は別の問い合わせで読みますが、冒険者の列を使う条件（references）が足されると LEFT OUTER JOIN の1回に切り替わります。「切り替わらない」条件を満たしません。'],
     ['eager_load', 'LEFT OUTER JOIN で1回に読むので、冒険者の数だけ行が膨らみます。避けたい形そのものです。'],
     ['joins', '結合するだけで冒険者を読み込みません。ループで1ギルドずつ読みに行き、N+1 が残ります。']],
    'preload は関連ごとに必ず別の問い合わせ（ギルドの1回＋冒険者の1回）で読む。行は膨らまないが、冒険者の列で絞り込む条件には使えない。includes は状況でどちらかを選ぶので、読み方を固定したいときは preload / eager_load を明示する。'),

  fc('rails-f-29', 'data-update', 'advanced', '完了済みの依頼10万件の status を closed にする。検証・コールバックは要らない。1つの巨大な UPDATE で長くロックするのも、1件ずつオブジェクトを読み込むのも避けたい。①に入るのは？',
`# lib/tasks/quests.rake
namespace :quests do
  desc "完了済みの依頼を閉じる"
  task close_done: :environment do
    Quest.where(done: true, status: "open").【①】(of: 1000) do |batch|
      batch.update_all(status: "closed", updated_at: Time.current)
    end
  end
end

# 実行
#   bin/rails quests:close_done`, 'lib/tasks/quests.rake', 'in_batches',
    [['find_in_batches', '件数の指定は of: ではなく batch_size: なので、このままだと ArgumentError になります。batch_size: に直しても、渡されるのは「配列」で、配列には update_all がありません。'],
     ['find_each', '件数の指定は of: ではなく batch_size: なので、このままだと ArgumentError になります。直しても1件ずつのオブジェクトを読み込み、1件の依頼に update_all はありません。'],
     ['each_slice', '件数を引数でそのまま受け取ります（of: は使えません）。しかも全件を読み込んでから配列に分け、配列には update_all がありません。']],
    'in_batches は主キーの範囲で区切った「関係（Relation）」を渡すので、batch.update_all で1000件ずつ SQL だけで書き換えられる。検証・コールバックを通したいなら find_each で1件ずつ update する（そのぶん遅い）。'),

  fc('rails-f-30', 'transactions', 'advanced', '依頼の残り枠 slots を確かめてから1減らし、応募記録も作る。2人が同時に応募しても、枠を超えて受け付けたくない。検証も通したいので update_counters だけでは足りない（PostgreSQL）。①に入るのは？',
`class EntriesController < ApplicationController
  def create
    accepted = false

    Quest.transaction do
      quest = Quest.【①】.find(params[:quest_id])

      if quest.slots.positive?
        quest.update!(slots: quest.slots - 1)
        quest.entries.create!(user: Current.user)
        accepted = true
      end
    end

    if accepted
      redirect_to quest_path(params[:quest_id]), notice: "応募しました"
    else
      redirect_to quest_path(params[:quest_id]), alert: "枠が埋まっています"
    end
  end
end`, 'app/controllers/entries_controller.rb', 'lock',
    [['readonly', '読み取り専用にするので、update! が ActiveRecord::ReadOnlyRecord で失敗します。同時の読み込みも防ぎません。'],
     ['strict_loading', '関連の遅延読み込みを禁止する設定です。行のロックはせず、2人が同じ残り枠を読めてしまいます。'],
     ['unscoped', 'default_scope を外すだけで、ロックはしません。2人とも slots が1の状態を読み、枠を超えます。']],
    'Quest.lock.find は SELECT ... FOR UPDATE で行をロックし、トランザクションが終わるまで、ほかの人は同じ行のロックを待つ。読んでから書くまでの割り込みを防げる。1件をすでに持っているなら quest.with_lock do ... end でも同じことができる。ロック中は相手を待たせるので、ブロックは短く保つ。'),

  fc('rails-f-31', 'transactions', 'advanced', '依頼の編集画面を開いたまま、長い時間がたってから保存することがある。2人の編集で、先の人の変更が黙って上書きされるのを防ぎ、衝突したら知らせたい。編集のあいだ行をロックし続けるのは避けたい。①に入る列名は？',
`class AddOptimisticLockingToQuests < ActiveRecord::Migration[7.1]
  def change
    add_column :quests, :【①】, :integer, default: 0, null: false
  end
end

# app/views/quests/_form.html.erb にも同じ列を隠し項目で入れる
#   （上と同じ列名の form.hidden_field）
# quest_params の permit にも同じ列名を足す
#
# 2人が同じ版を開いて、あとから保存した人は
#   @quest.update(quest_params)
#   # => ActiveRecord::StaleObjectError`,
    'db/migrate/20260504000000_add_optimistic_locking_to_quests.rb', 'lock_version',
    [['version', 'ただの version という列は、Rails の楽観的ロックとしては扱われません。衝突しても上書きされます。'],
     ['locked_at', '日時の列を足すだけで、Rails は衝突を確かめません。'],
     ['revision', 'Rails が自動で見る列名ではありません。数を増やす処理も衝突の検出も起きません。']],
    'lock_version 列があると、Rails は更新のたびに数を1増やし、「読んだときの数と同じ行」だけを書き換える（楽観的ロック）。違えば ActiveRecord::StaleObjectError になる。行をロックし続けないので、編集に時間がかかる画面に向く。フォームにも lock_version を隠し項目で入れて permit する。'),

  fc('rails-f-32', 'data-create', 'advanced', 'ギルドの「加入する」ボタンが二度押しされ、同じ要求がほぼ同時に2回届くことがある。加入記録 memberships には [guild_id, user_id] の一意インデックスがある。2回目もエラーにせず、同じ加入記録を受け取りたい。ほとんどの要求は新しい加入。①に入るのは？',
`class MembershipsController < ApplicationController
  def create
    guild = Guild.find(params[:guild_id])

    membership = Membership.【①】(guild: guild, user: Current.user) do |m|
      m.role = "見習い"
    end

    redirect_to guild, notice: "#{membership.guild.name} に加入しました"
  end
end

# db/schema.rb の一部
#   create_table "memberships" do |t|
#     t.references :guild, null: false, foreign_key: true
#     t.references :user,  null: false, foreign_key: true
#     t.string :role
#     t.index ["guild_id", "user_id"], unique: true
#   end`, 'app/controllers/memberships_controller.rb', 'create_or_find_by',
    [['find_or_create_by', '先に探してからなければ作るので、2回の要求が両方とも「まだない」と判断し、2件目の作成が RecordNotUnique で失敗します。'],
     ['find_or_initialize_by', 'なければ保存していない加入記録を返すだけで、保存されません。保存を足しても、同時の要求では同じ失敗が起きます。'],
     ['upsert', '検証もブロックも使わずに書き込み、返すのは加入記録のオブジェクトではなく結果です。そのあとの membership.guild が使えません。']],
    'create_or_find_by は先に INSERT を試し、一意制約で失敗したら既存の行を探して返す。同時の要求に強いが、一意制約が必須。すでにある行が多い場面では INSERT の失敗が無駄になるので、find_or_create_by のほうが向く。'),

  fc('rails-f-33', 'validation', 'advanced', '依頼は下書きのまま何度も保存できる。報酬 reward は、公開ボタンから保存するときだけ必須にしたい。状態の列は持たず、保存の呼び方で区別する。①に入るのは？',
`# app/models/quest.rb
class Quest < ApplicationRecord
  belongs_to :villager

  validates :title, presence: true
  validates :reward, presence: true, 【①】
end

# app/controllers/quests_controller.rb
# def update        # 下書きの保存
#   @quest.update(quest_params)
# end
#
# def publish       # 公開ボタン
#   @quest.assign_attributes(quest_params)
#   if @quest.save(context: :publish)
#     redirect_to @quest, notice: "公開しました"
#   end
# end`, 'app/models/quest.rb', 'on: :publish',
    [['on: :update', '保存済みの依頼を書き換えるたびに確かめるので、下書きの保存でも報酬が必須になります。'],
     ['on: :create', '最初の保存だけで確かめます。下書きを作るときに必須になり、公開のときは確かめません。'],
     ['allow_nil: true', '報酬が nil なら検証を飛ばすので、公開のときにも報酬なしで通ってしまいます。']],
    'on: に独自の名前（コンテキスト）を付けた検証は、save(context: :publish) や valid?(:publish) のときだけ動く。状態の列がなくても、呼ぶ側で検証の場面を選べる。状態を列で持つなら if: で条件にする方法もある。'),

  fc('rails-f-34', 'security', 'advanced', 'Rails 8 の認証ジェネレータを使っている。題名の部分一致検索。値は ? で渡しているので SQL インジェクションは防げている。ただ、検索語に % や _ を入れると何にでも一致してしまう。「100%」はそのままの文字として探したい（PostgreSQL）。①に入るのは？',
`class QuestsController < ApplicationController
  allow_unauthenticated_access only: :index

  # GET /quests?q=100%
  def index
    @quests = Quest.order(created_at: :desc)

    if params[:q].present?
      keyword = 【①】(params[:q])
      @quests = @quests.where("title LIKE ?", "%#{keyword}%")
    end
  end
end`, 'app/controllers/quests_controller.rb', 'Quest.sanitize_sql_like',
    [['Quest.sanitize_sql', '条件の配列に値を埋め込むためのものです。LIKE の % や _ はそのまま残り、何にでも一致します。'],
     ['Quest.connection.quote', '値を引用符で囲んだ文字列にします。? の値として渡すと引用符まで探す文字になり、% や _ も逃がしません。'],
     ['ERB::Util.html_escape', 'HTML の < や & を変えるもので、LIKE の % や _ には何もしません。']],
    'sanitize_sql_like は % と _ の前に \\ を付け、LIKE の中でただの文字として扱わせる。値そのものは ? で渡し、SQL インジェクションの対策と組み合わせる。'),

  fc('rails-f-35', 'testing', 'advanced', '依頼を作ると、通知のジョブ QuestNotificationJob が登録されることを確かめたい。テストではジョブを実際には動かさない（通知は送らない）。①に入るのは？',
`require "test_helper"

class QuestsControllerTest < ActionDispatch::IntegrationTest
  setup do
    sign_in_as users(:rio) # test_helper で定義したログイン用の手順
  end

  test "依頼を作ると通知のジョブが登録される" do
    【①】 job: QuestNotificationJob do
      post quests_url, params: { quest: { title: "薬草採り", reward: 10 } }
    end

    assert_redirected_to quest_url(Quest.last)
  end
end`, 'test/controllers/quests_controller_test.rb', 'assert_enqueued_with',
    [['assert_performed_with', 'ブロックの中で登録されたジョブを実際に動かしてから確かめます。通知まで送られてしまいます。'],
     ['perform_enqueued_jobs', '登録されたジョブを動かすためのもので、何も確かめません。通知も送られます。'],
     ['assert_emails', '送られたメールの数を確かめるもので、job: を受け取りません。ジョブの登録は確かめられません。']],
    'assert_enqueued_with は、ブロックの中で指定のジョブが登録された（まだ動いていない）ことを確かめる。テスト環境のジョブは test アダプタで、登録されるだけで動かない。動かした結果まで見るなら assert_performed_with を使う。'),

  fc('rails-f-36', 'views', 'advanced', '一覧に「取り下げる」ボタンを置く。JavaScript が読み込めない環境でも確実に DELETE が届き、GET では消せないようにしたい（Rails 7、rails-ujs は使っていない）。①に入るのは？',
`<%# app/views/quests/_quest.html.erb %>
<div id="<%= dom_id quest %>">
  <h2><%= link_to quest.title, quest %></h2>
  <p>報酬：<%= quest.reward %> G</p>

  <% if quest.user == Current.user %>
    <%= link_to "編集", edit_quest_path(quest) %>
    <%= 【①】 "取り下げる", quest_path(quest), method: :delete %>
  <% end %>
</div>`, 'app/views/quests/_quest.html.erb', 'button_to',
    [['link_to', 'a タグは GET を送ります。method: :delete は rails-ujs が前提の書き方で、使っていない今は詳細ページへの GET になります。'],
     ['url_for', 'URL の文字列を返すだけです。ボタンもリンクも作られません。'],
     ['submit_tag', 'form の外に送信ボタンを1つ置くだけで、送り先もメソッドも持ちません。押しても何も届きません。']],
    'button_to は小さな form を作り、method: :delete を隠し項目 _method で送る。JavaScript なしでも DELETE になり、CSRF のトークンも入る。Turbo の data: { turbo_method: :delete } 付きの link_to は JavaScript が前提で、ガイドも GET 以外の操作には本物のボタンとフォームをすすめている。'),

  fc('rails-f-37', 'authz', 'advanced', 'ギルドの依頼は /guilds/:guild_id/quests で見る。見られるのは自分が加入しているギルドだけ。加入していないギルドの番号なら404にし、存在も知られたくない（User has_many :guilds, through: :memberships）。①に入るのは？',
`class Guilds::QuestsController < ApplicationController
  before_action :set_guild

  def index
    @quests = @guild.quests.order(created_at: :desc)
  end

  def show
    @quest = @guild.quests.find(params[:id])
  end

  private

  def set_guild
    @guild = 【①】.find(params[:guild_id])
  end
end`, 'app/controllers/guilds/quests_controller.rb', 'Current.user.guilds',
    [['Guild', 'どのギルドでも見つかります。番号を変えれば、加入していないギルドの依頼まで見られます。'],
     ['Guild.joins(:memberships)', '「誰かが加入しているギルド」に絞るだけです。自分が加入しているかは確かめていません。'],
     ['Current.user.memberships', '加入記録の番号で探してしまいます。:guild_id はギルドの番号なので、違う行を取るか404になり、@guild もギルドになりません。']],
    '親のリソースを、ログイン中の人がたどれる範囲（Current.user.guilds）から探すと、範囲外は RecordNotFound になり404で返る。子の依頼も @guild.quests から探すので、別のギルドの依頼番号も弾ける。'),

  // ════════ 上級：穴埋め入力 ════════
  fi('rails-f-38', 'query-efficiency', 'advanced', '冒険者の関連だけは、先読みを忘れてループで1件ずつ読んだら必ずエラーで気づきたい（冒険者が何千人もいるため）。お知らせ notices は今まで通り、必要なときに読み込んでよい。①に入るキーワードを書いてください。',
`class Guild < ApplicationRecord
  has_many :adventurers, 【①】: true
  has_many :notices

  validates :name, presence: true
end

# Guild.first.adventurers.to_a
#   # => 先読みしていないので例外にしてほしい
# Guild.preload(:adventurers).first.adventurers.to_a
#   # => 読める
# Guild.first.notices.to_a
#   # => 読める（今まで通り）`, 'app/models/guild.rb', ['strict_loading'],
    '関連の宣言に strict_loading: true を付けると、その関連だけ遅延読み込みを禁止できる（違反は既定で例外。設定で記録だけにもできる）。モデル全体やアプリ全体に掛けると、影響が大きすぎる場面で使い分ける。'),

  fi('rails-f-39', 'query-efficiency', 'advanced', 'includes で村人を先読みしたまま、村人のランクを SQL の文字列で条件にしたい。このままでは villagers テーブルが結合されない。includes を残して JOIN での読み込みに切り替えさせる、①に入るメソッド名を書いてください。',
`class QuestsController < ApplicationController
  def index
    @quests = Quest.includes(:villager)
                   .where("villagers.rank IN (?)", %w[S A])
                   .【①】(:villagers)
                   .order(created_at: :desc)
  end
end

# app/views/quests/index.html.erb
# <% @quests.each do |quest| %>
#   <%= quest.title %>（<%= quest.villager.name %>）
# <% end %>`, 'app/controllers/quests_controller.rb', ['references'],
    'includes は、文字列の条件の中のテーブル名までは読み取らない。references(:villagers) でテーブルを使うと伝えると、LEFT OUTER JOIN の1回で読み込む。ハッシュの条件 where(villagers: { rank: ... }) なら references なしでも伝わる。'),

  fi('rails-f-40', 'migrations', 'advanced', '何百万行もある quests に、deadline のインデックスを足す（PostgreSQL）。書き込みを止めないよう CONCURRENTLY で作るが、これはトランザクションの中では動かない。このマイグレーションだけトランザクションを外す、①に入るメソッド名を ! まで書いてください。',
`class AddDeadlineIndexToQuests < ActiveRecord::Migration[7.1]
  【①】

  def change
    add_index :quests, :deadline, algorithm: :concurrently
  end
end

# 通常のマイグレーションは、全体が1つのトランザクションの中で動く。
# CREATE INDEX CONCURRENTLY は、トランザクションの中では実行できない。
#
# トランザクションを外すと、途中で失敗したときに
# 自動では巻き戻らない点に注意する。`, 'db/migrate/20260505000000_add_deadline_index_to_quests.rb', ['disable_ddl_transaction!'],
    'disable_ddl_transaction! を書いたマイグレーションは、トランザクションで包まれずに動く。algorithm: :concurrently で表を止めずにインデックスを作れるが、失敗時に自動で戻らないので、1つのマイグレーションにはこの作業だけを入れる。'),

  fi('rails-f-41', 'migrations', 'advanced', '既存の依頼に reward が NULL の行がある。NULL を 0 に置き換えてから、reward を NOT NULL にしたい。1行で書く、①に入るメソッド名を書いてください。',
`class TightenRewardOnQuests < ActiveRecord::Migration[7.1]
  def change
    【①】 :quests, :reward, false, 0
  end
end

# 実行前
#   reward: 10, nil, 25, nil
# 実行後
#   reward: 10, 0, 25, 0（NOT NULL 制約つき）
#
# 4つ目の 0 は「今ある NULL を何で埋めるか」で、
# 列の初期値（default）にはならない。`, 'db/migrate/20260506000000_tighten_reward_on_quests.rb', ['change_column_null'],
    'change_column_null の4つ目の値は、制約を付ける前に今ある NULL を埋める値。列の初期値は変わらないので、新しい行のために change_column_default も考える。大きな表では埋める UPDATE が重くなる点にも注意。'),

  fi('rails-f-42', 'data-update', 'advanced', '毎朝届く在庫の表（1万行）を取り込む。同じ code の品物があれば書き換え、なければ追加したい。速さを優先し、検証やコールバックは不要（code には一意インデックスあり、PostgreSQL）。①に入るメソッド名を書いてください。',
`# lib/tasks/items.rake
require "csv"

namespace :items do
  task import: :environment do
    rows = CSV.read("tmp/stock.csv", headers: true).map do |row|
      { code: row["code"], name: row["name"], stock: row["stock"].to_i }
    end

    Item.【①】(rows, unique_by: :code)
  end
end

# 実行前：code A01（stock 3）、A02（stock 0）
# 表：    A01（stock 5）、A03（stock 7）
# 実行後：A01（stock 5）、A02（stock 0）、A03（stock 7）`, 'lib/tasks/items.rake', ['upsert_all'],
    'upsert_all は、一意インデックスで重なる行は書き換え、なければ追加する SQL をまとめて送る。検証・コールバックは動かないので、正しさは DB の制約で守る。追加だけなら insert_all を使う。'),

  fi('rails-f-43', 'data-read', 'advanced', 'Rails 8 の認証ジェネレータを使っている。ログインしていない人には、依頼の一覧を空で見せる。このあと @quests.order(...) や @quests.sum(:reward) を呼ぶので、配列ではなく関係（Relation）のままにしたい。データベースへの問い合わせもしたくない。①に入るメソッド名を書いてください。',
`class MyQuestsController < ApplicationController
  allow_unauthenticated_access only: :index

  def index
    @quests =
      if authenticated?
        Current.user.quests
      else
        Quest.【①】
      end

    @quests = @quests.order(created_at: :desc)
    @reward_total = @quests.sum(:reward)
  end
end`, 'app/controllers/my_quests_controller.rb', ['none'],
    'Quest.none は、何も返さない関係を作る。order や sum などをつないでも、データベースには問い合わせない。[] を返すと order がなく、呼ぶ側に場合分けが必要になる。'),

  fi('rails-f-44', 'validation', 'advanced', '討伐の期間は、終わりの日 ends_on が始まりの日 starts_on より後でなければならない。独自の validate メソッドを書かず、組み込みの検証で書きたい（Rails 7.0 以降）。①に入るキーワードを書いてください。',
`class Expedition < ApplicationRecord
  belongs_to :guild

  validates :starts_on, :ends_on, presence: true
  validates :ends_on, 【①】: { greater_than: :starts_on }
end

# Expedition.new(starts_on: Date.new(2026, 5, 1), ends_on: Date.new(2026, 5, 3)).valid?
#   # => true
# Expedition.new(starts_on: Date.new(2026, 5, 3), ends_on: Date.new(2026, 5, 1)).valid?
#   # => false
# 同じ日も false（greater_than なので）`, 'app/models/expedition.rb', ['comparison'],
    'comparison は、ほかの属性（シンボル）や値・Proc と大小を比べる検証。greater_than・less_than_or_equal_to などを指定できる。numericality と違って日付も比べられる。'),

  fi('rails-f-45', 'security', 'advanced', 'メールアドレス確認のリンクを作る。24時間で無効にし、確認前にメールアドレスを変えたら古いリンクも使えなくしたい。トークンの列は足したくない（Rails 7.1 以降）。①に入るメソッド名を書いてください。',
`class User < ApplicationRecord
  has_secure_password

  【①】 :email_confirmation, expires_in: 24.hours do
    email_address
  end
end

# リンクを作る
#   token = user.generate_token_for(:email_confirmation)
#
# リンクを開いたとき
#   user = User.find_by_token_for(:email_confirmation, params[:token])
#   # 期限切れ・改ざん・メールアドレス変更後なら nil`, 'app/models/user.rb', ['generates_token_for'],
    'generates_token_for は、署名付きのトークンの作り方を目的ごとに決める。ブロックの値（ここではメールアドレス）がトークンに入り、値が変わると古いトークンは無効になる。has_secure_token と違い、トークンを保存する列は要らない。'),

  fi('rails-f-46', 'testing', 'advanced', '依頼と依頼主を表示するコードが、件数によらず問い合わせ2回で済むことをテストで守りたい。N+1 が戻ってきたら失敗させる（Rails 7.2 以降）。①に入るメソッド名を書いてください。',
`require "test_helper"

class QuestListingTest < ActiveSupport::TestCase
  test "依頼の件数が増えても問い合わせは2回" do
    3.times do |i|
      Quest.create!(title: "依頼#{i}", villager: villagers(:rio))
    end

    【①】(2) do
      Quest.includes(:villager).each do |quest|
        quest.villager.name
      end
    end
  end
end`, 'test/models/quest_listing_test.rb', ['assert_queries_count'],
    'assert_queries_count(2) は、ブロックの中で実行された SQL がちょうど2回かを確かめる（スキーマの問い合わせは既定で数えない）。includes を外すと、依頼ごとに村人を読むので失敗する。'),

  fi('rails-f-47', 'views', 'advanced', '依頼の一覧で、1件ずつの表示を、その依頼が書き換わるまで再利用したい。キーには依頼の updated_at を使う。①に入るメソッド名を書いてください。',
`<%# app/views/quests/index.html.erb %>
<h1>依頼の一覧</h1>

<% @quests.each do |quest| %>
  <% 【①】 quest do %>
    <%= render quest %>
  <% end %>
<% end %>

<%# app/models/quest.rb %>
<%# belongs_to :villager %>
<%#   村人の名前も表示しているので、村人を書き換えたときも %>
<%#   作り直したいなら、Villager 側から依頼を touch する仕組みが要る %>`, 'app/views/quests/index.html.erb', ['cache'],
    'cache quest do ... end は、依頼の id と updated_at などからキーを作り、断片の HTML を保存して再利用する。依頼が書き換わればキーが変わって作り直される。関連先の変更まで反映させるには touch の仕組みが必要。全件まとめてなら render partial: "quest", collection: @quests, cached: true も使える。'),
];

export const fillMoreReasons: Record<string, Record<string, string>> = reasons;
export const fillMoreGenres: Record<string, string> = genres;
