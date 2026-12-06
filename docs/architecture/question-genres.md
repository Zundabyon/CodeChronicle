# 問題ジャンルの型（2026-12-06）

言語パックの問題を、フレームワークに依らない20のジャンルに分けた表。Laravel 290問の割り当てと、Rails を同じ規模にそろえる目標数の正本。データは [genres.json](question-genres/genres.json)（ジャンル定義・問題ごとの割り当て・件数・Rails の目標）。設計は [言語パック設計](language-packs.md)。


対象：`pack === 'laravel'` の290問（通常206問・story 84問）。Inertia フラグの付いた問題は0問。
機械可読版：`genres.json`（genres / assignments / counts / railsTargets）。割り当ては1問1ジャンルで、レビューしたのは prompt と reveal（正解）のみ。

## ジャンル一覧（20個）

| id | 名前 | 学習目標（フレームワーク共通） |
| --- | --- | --- |
| `project-cli` | プロジェクト構成とCLI | フレームワークの標準フォルダ配置と、雛形生成・一覧・ヘルプ・キャッシュ消去などの開発用コマンドを使い分けられる。 |
| `mvc-roles` | MVCの役割分担 | リクエストを受ける・データを扱う・画面を作るという仕事を、Controller・Model・Viewのどこに置くか判断できる。 |
| `crud-concepts` | CRUDの概念 | 身近な操作をCreate・Read・Update・Deleteに分類し、それぞれで保存データがどう変わるかを説明できる。 |
| `http-semantics` | HTTPメソッドとステータスコード | 操作に合うHTTPメソッドを選び、2xx/3xx/4xx/5xxの代表的なステータスコードの意味と使いどころを判断できる。 |
| `routing` | ルーティング | URLとHTTPメソッドを処理へ結び付け、ルートパラメータや名前付きルートからURL・リダイレクト先を組み立てられる。 |
| `resource-actions` | リソースルートと7つのアクション | REST形式のリソースで、メソッドとパスの組から index/show/create/store/edit/update/destroy のどれが動くかを対応付けられる。 |
| `views` | ビューとテンプレート | テンプレートにデータを埋め込み、エスケープ・繰り返し・フォーム部品を使って画面を組み立てられる。 |
| `migrations` | マイグレーションとスキーマ | テーブル構造の変更をマイグレーションとして書き・適用・巻き戻しし、列の型やNULL許可、初期データ投入を選べる。 |
| `model-basics` | モデルとORMの基本 | モデルとテーブルの命名規約、一括代入できる属性や出力から隠す属性など、モデル定義の基本を説明できる。 |
| `data-read` | 取得（Read）とデータへの影響 | 条件・1件・並び替え・ページ分割の取得を書き分け、見つからない場合の404や、読み取りでDBが変わらないことを判断できる。 |
| `data-create` | 作成（Create）とデータへの影響 | 新規レコードを保存する処理を読み、保存の有無と件数の変化、フォーム表示と保存の違いを判断できる。 |
| `data-update` | 更新（Update）とデータへの影響 | 対象を1件に絞った更新を書き、条件漏れの一括更新や保存忘れによる結果の違いを判断できる。 |
| `data-delete` | 削除（Delete）とデータへの影響 | 対象を確かめてから1件だけ削除し、条件漏れの一括削除・取り消せない削除・論理削除と復元を区別できる。 |
| `relations` | リレーション | 1対多・多対1の関連を定義し、外部キーの置き場所と、関連をたどった結果の型（1件か複数か）を判断できる。 |
| `query-efficiency` | N+1と問い合わせ効率 | ループ内の関連読み込みによるN+1を問い合わせ回数で見抜き、事前読み込みや件数集計で減らせる。 |
| `validation` | バリデーション | 保存前に入力を検証する規則を選び、失敗時に保存されず入力へ戻る流れと、検証済みの値だけを使う理由を説明できる。 |
| `authz` | 認証と認可 | ログインの有無（認証）と、その人が対象を操作してよいか（認可）を区別し、所有者確認やポリシー・ミドルウェアで拒否できる。 |
| `security` | セキュリティと信頼境界 | 利用者が送る値を信用せず、所有者IDの付け替え・機密属性の出力・連続送信などを防ぐ書き方を選べる。 |
| `transactions` | トランザクションと非同期処理 | 複数の保存を一体として成功・失敗させ、コミット後にだけ通知やジョブを動かす判断ができる。 |
| `testing` | テストとテストデータ | テストの実行方法と、ファクトリなどのテスト用データの作り方を理解し、変更を自動で確かめられる。 |

割り当ての決め方
- 「CRUDの概念」は操作を分類するだけの問題。コードやDBの変化を読む問題は「取得/作成/更新/削除とデータへの影響」に入れた。
- 「メソッド＋パス → アクション」の対応を問う問題は、どの操作でも「リソースルートと7つのアクション」に入れた。
- 検証が主な論点の問題（検証で止まる、規則を選ぶ）は concept が crud-create などでも「バリデーション」に入れた。
- 見つからない場合の404（findOrFail・abort(404)）は「取得」、ステータスコードの意味そのものは「HTTP」に入れた。
- フォームとCSRFは該当問題が0問だったため、「ビューとテンプレート」に含めて扱う。設定・環境・キャッシュは1問（route:clear）だけなので「プロジェクト構成とCLI」に入れた。

## 件数表

形式は choice/cli/fill-choice/fill-input の順。難易度は 初級・中級・上級 の順。

| ジャンル | 計 | 通常 | story | 通常の内訳（初・中・上） | storyの内訳（初・中・上） | 難易度別 計 初/中/上 | Rails目標 初/中/上 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| プロジェクト構成とCLI<br>`project-cli` | 14 | 14 | 0 | 2/5/0/0 ・ 0/4/0/0 ・ 0/3/0/0 | 0/0/0/0 ・ 0/0/0/0 ・ 0/0/0/0 | 7/4/3 | 6/6/2 (14) |
| MVCの役割分担<br>`mvc-roles` | 22 | 22 | 0 | 22/0/0/0 ・ 0/0/0/0 ・ 0/0/0/0 | 0/0/0/0 ・ 0/0/0/0 ・ 0/0/0/0 | 22/0/0 | 7/3/2 (12) |
| CRUDの概念<br>`crud-concepts` | 40 | 40 | 0 | 40/0/0/0 ・ 0/0/0/0 ・ 0/0/0/0 | 0/0/0/0 ・ 0/0/0/0 ・ 0/0/0/0 | 40/0/0 | 12/3/1 (16) |
| HTTPメソッドとステータスコード<br>`http-semantics` | 16 | 10 | 6 | 9/0/0/0 ・ 0/0/0/1 ・ 0/0/0/0 | 3/0/0/0 ・ 3/0/0/0 ・ 0/0/0/0 | 12/4/0 | 7/5/2 (14) |
| ルーティング<br>`routing` | 8 | 8 | 0 | 3/0/1/1 ・ 3/0/0/0 ・ 0/0/0/0 | 0/0/0/0 ・ 0/0/0/0 ・ 0/0/0/0 | 5/3/0 | 5/5/3 (13) |
| リソースルートと7つのアクション<br>`resource-actions` | 42 | 21 | 21 | 8/0/0/0 ・ 13/0/0/0 ・ 0/0/0/0 | 0/0/0/0 ・ 21/0/0/0 ・ 0/0/0/0 | 8/34/0 | 7/14/3 (24) |
| ビューとテンプレート<br>`views` | 2 | 2 | 0 | 2/0/0/0 ・ 0/0/0/0 ・ 0/0/0/0 | 0/0/0/0 ・ 0/0/0/0 ・ 0/0/0/0 | 2/0/0 | 5/5/2 (12) |
| マイグレーションとスキーマ<br>`migrations` | 12 | 12 | 0 | 2/2/0/1 ・ 2/3/0/0 ・ 0/2/0/0 | 0/0/0/0 ・ 0/0/0/0 ・ 0/0/0/0 | 5/5/2 | 5/6/3 (14) |
| モデルとORMの基本<br>`model-basics` | 5 | 5 | 0 | 3/0/1/0 ・ 1/0/0/0 ・ 0/0/0/0 | 0/0/0/0 ・ 0/0/0/0 ・ 0/0/0/0 | 4/1/0 | 4/5/3 (12) |
| 取得（Read）とデータへの影響<br>`data-read` | 28 | 15 | 13 | 1/0/0/0 ・ 11/0/2/0 ・ 1/0/0/0 | 0/0/0/0 ・ 13/0/0/0 ・ 0/0/0/0 | 1/26/1 | 4/12/4 (20) |
| 作成（Create）とデータへの影響<br>`data-create` | 8 | 5 | 3 | 0/0/0/0 ・ 5/0/0/0 ・ 0/0/0/0 | 0/0/0/0 ・ 3/0/0/0 ・ 0/0/0/0 | 0/8/0 | 4/9/3 (16) |
| 更新（Update）とデータへの影響<br>`data-update` | 18 | 7 | 11 | 0/0/0/0 ・ 7/0/0/0 ・ 0/0/0/0 | 0/0/0/0 ・ 11/0/0/0 ・ 0/0/0/0 | 0/18/0 | 4/9/3 (16) |
| 削除（Delete）とデータへの影響<br>`data-delete` | 19 | 12 | 7 | 0/0/0/0 ・ 8/0/0/0 ・ 2/0/1/1 | 0/0/0/0 ・ 7/0/0/0 ・ 0/0/0/0 | 0/15/4 | 4/9/3 (16) |
| リレーション<br>`relations` | 5 | 1 | 4 | 0/0/0/0 ・ 0/0/0/0 ・ 1/0/0/0 | 1/0/0/0 ・ 3/0/0/0 ・ 0/0/0/0 | 1/3/1 | 4/7/3 (14) |
| N+1と問い合わせ効率<br>`query-efficiency` | 11 | 3 | 8 | 0/0/0/0 ・ 0/0/0/0 ・ 3/0/0/0 | 0/0/0/0 ・ 7/0/0/0 ・ 1/0/0/0 | 0/7/4 | 2/7/5 (14) |
| バリデーション<br>`validation` | 20 | 13 | 7 | 2/0/0/0 ・ 9/0/0/0 ・ 1/0/0/1 | 0/0/0/0 ・ 7/0/0/0 ・ 0/0/0/0 | 2/16/2 | 4/9/3 (16) |
| 認証と認可<br>`authz` | 10 | 7 | 3 | 0/0/0/0 ・ 2/0/0/0 ・ 4/0/1/0 | 0/0/0/0 ・ 3/0/0/0 ・ 0/0/0/0 | 0/5/5 | 3/8/5 (16) |
| セキュリティと信頼境界<br>`security` | 6 | 5 | 1 | 0/0/0/0 ・ 0/0/0/1 ・ 4/0/0/0 | 0/0/0/0 ・ 1/0/0/0 ・ 0/0/0/0 | 0/2/4 | 2/6/5 (13) |
| トランザクションと非同期処理<br>`transactions` | 2 | 2 | 0 | 0/0/0/0 ・ 0/0/0/0 ・ 2/0/0/0 | 0/0/0/0 ・ 0/0/0/0 ・ 0/0/0/0 | 0/0/2 | 0/4/4 (8) |
| テストとテストデータ<br>`testing` | 2 | 2 | 0 | 0/0/0/0 ・ 0/0/0/0 ・ 0/2/0/0 | 0/0/0/0 ・ 0/0/0/0 ・ 0/0/0/0 | 0/0/2 | 2/5/3 (10) |
| **合計** | **290** | **206** | **84** | | | **109/151/30** | **91/137/62 (290)** |

全体の偏り
- 上級は30問（10%）だけ。初級109問のうち62問が「MVCの役割分担」と「CRUDの概念」に集中している。
- 形式は choice が257問。cli 21問、fill-choice 6問、fill-input 6問と、穴埋めが少ない。
- story 84問のうち55問が CRUD 系の4ジャンルと「リソースルートと7つのアクション」に入っている。story問題は各ストーリーボス専用の出題枠なので、同じ論点の繰り返しにも意図がある。まとめる判断は通常問題を優先する。

## まとめ候補（似た問いが多い）

1. **CRUDの概念（40問・すべて初級choice）**：「場面 → CRUDのどれか」を答える型が約25問ある。
   - Create：basics-crud-create-post / basics-crud-create-villager / basics-crud-todo-add / bb2-crud-comment / bb2-crud-order
   - Read：basics-crud-read-detail / basics-crud-read-list / basics-crud-no-change / bb2-crud-count / bb2-crud-login-lookup / bb2-read-search
   - Update：basics-crud-update-title / basics-crud-update-address / basics-crud-todo-done / bb2-crud-avatar / bb2-crud-stock / bb2-todo-deadline
   - Delete：basics-crud-delete-note / basics-crud-delete-book / bb2-crud-withdraw / bb2-crud-reservation / bb2-todo-clear-done / bb2-crud-shrinks
   - 頭文字・名前：basics-crud-name / basics-crud-c〜d / bb2-crud-full-words
   - 操作ごとに2〜3問へ減らせる。
2. **MVCの役割分担（22問・すべて初級）**
   - 頭文字：basics-mvc-name / -m / -v / -c
   - View担当：basics-mvc-view-list / basics-mvc-view-color / l-b-4 / bb2-view-content
   - Controller担当：basics-mvc-controller-request / bb2-library-controller / l-b-2
   - Model担当：basics-mvc-model-notes / basics-mvc-library / bb2-model-new-field / l-b-5
3. **リソースルートと7つのアクション（42問・うち中級34問）**
   - show：resource-read-route / resource-read-transfer / ranger-r-2 / ranger-c-5 / ranger-d-4 / graphius-2
   - index：resource-read-index-role / resource-checkpoint-index / l-i-4 / ranger-r-3 / ranger-c-9 / ranger-u-8
   - store：l-b-6 / resource-create-submit-route / ranger-u-4 / ranger-d-9 / graphius-12
   - edit：resource-update-edit-role / resource-update-edit-route / resource-checkpoint-edit / ranger-u-3
   - update：l-i-5 / resource-update-http / ranger-d-5 / graphius-6 / hedoro-9
   - destroy：resource-delete-http / bmb2-l-b-8 / ranger-d-2 / ranger-d-8
   - 通常問題（l-*, bmb2-*, resource-*）同士の重複を先に整理する。
4. **「フォームを開いただけでは保存されない」（ジャンルをまたぐ）**：basics-crud-form-not-save / resource-create-form-role / resource-checkpoint-create / ranger-c-8 / graphius-5
5. **「見つからなければ404」**：l-a-3 / fill-laravel-intermediate-1 / resource-read-not-found / ranger-r-6 / samurai-3 / bc2-l-b-2。l-a-3 は上級なのに単純な用語問題で、難易度とも合わない。
6. **「検証で止まり保存されない」**：ledger-create-validate / resource-update-validation / resource-checkpoint-store / ranger-c-4 / graphius-9 / bc2-l-b-3
7. **完全・ほぼ重複のペア**
   - bb2-model-table-name と bmb2-l-b-5（どちらも Post→posts）
   - l-b-cli-6 と l-a-cli（どちらも php artisan migrate で、難易度だけが違う）
   - bf2-laravel-beginner-1 と bc2-l-i-1（$fillable）
   - bf2-laravel-intermediate-1 と bmi2-l-i-1（latest）
   - bma2-l-4 と bf2-laravel-intermediate-2（user()->posts()->create）
   - l-a-5 と samurai-7（Policy）
   - basics-http-delete と l-b-7（DELETE）
   - bb2-http-201 と samurai-4（201）
   - clown-5 と clown-7（N+1 の回数計算を件数だけ変えたもの）
8. **難易度の不整合**：上級の l-a-cli（migrate）、l-a-cli-2（make:request）、l-a-cli-3（route:clear）は、コマンドを覚えているかだけを問う。Skill の上級基準（条件とトレードオフから判断する）に合わない。

## 増やす候補（重要なのに少ない）

| ジャンル | 現状 | 足りないもの |
| --- | --- | --- |
| ビューとテンプレート | 2問（bb2-blade-extension, bmb2-l-b-4。名前を問うだけ） | エスケープ（{{ }} と {!! !!}）、繰り返し、フォーム部品、CSRFトークン、old() の入力保持、エラー表示。フォームとCSRFの問題は0問 |
| 認証（authz内） | 0問（authz の10問はすべて認可。401の意味を問う samurai-1 があるだけ） | ログイン・セッション、認証ミドルウェア、パスワードのハッシュ化 |
| テスト | 2問（どちらもCLIの l-a-cli-5 と l-a-cli-6） | 機能テストの書き方・アサーション、テスト用DB、ファクトリの使い方 |
| トランザクション | 2問（l-a-6, bma2-l-3） | ロールバック後の状態を読む中級問題 |
| リレーション | 5問（通常問題は bma2-l-5 の1問だけ） | 多対多・hasOne、関連経由の作成、外部キー制約 |
| モデルとORMの基本 | 5問（すべて初級寄り） | 型変換（casts）、スコープ、日時の自動更新 |
| 作成 | 8問（中級だけ） | 初級の保存手順、上級の一括作成・重複防止 |
| ルーティング | 8問（上級0問） | ルートモデル結合、ミドルウェアグループ、API用ルート |
| 設定・環境・キャッシュ | 実質1問（l-a-cli-3） | .env と config の違い、キャッシュ後に env が読めない罠 |
| API/JSON 応答 | 実質1問（fill-laravel-intermediate-2） | JSONの形を整える仕組み、422・201 を実際に返すコード |
| 全体 | 上級30問、fill形式12問 | 上級と、想起型の fill-input を増やす |

## Rails の目標案（合計290：初級91・中級137・上級62）

方針
- 初級の分類だけの問題（MVCの役割分担 22→12、CRUDの概念 40→16）と、リソースルートと7つのアクション（42→24）を減らす。
- 減らした分を、ビュー（12）、認証と認可（16。うち認証を約6問）、セキュリティ（13）、リレーション（14）、テスト（10）、トランザクション（8）へ回す。
- 上級を約2倍（30→62）にする。
- 目標数は story を含む合計。Rails にストーリーボスの出題枠がどれだけ作られるかで、story と通常の配分を決める（未確認）。
- 既存の Rails 12問の位置：project-cli 2問（rails-b-1, b-4）、model-basics 1問（b-2）、resource-actions 3問（b-3, i-1, i-3）、relations 1問（i-2）、security 1問（i-4）、query-efficiency 1問（a-1）、validation 1問（a-2）、data-delete 1問（a-3）、http-semantics 1問（a-4）。

| ジャンル | 初 | 中 | 上 | 計 | Laravel固有の話の扱い |
| --- | --- | --- | --- | --- | --- |
| プロジェクト構成とCLI | 6 | 6 | 2 | 14 | artisan は bin/rails（generate・routes・console・server）に読み替える。make:request は Rails に相当物がないので除く（強いパラメータは security で扱う）。make:policy も除く（Pundit は gem）。route:clear は除き、bin/rails routes -g などに替える |
| MVCの役割分担 | 7 | 3 | 2 | 12 | 共通。上級は「ロジックをモデルとコントローラのどちらに置くか」の判断に替える |
| CRUDの概念 | 12 | 3 | 1 | 16 | 共通。操作ごとに3問ほどに絞る |
| HTTPメソッドとステータスコード | 7 | 5 | 2 | 14 | 共通。Rails 7 の 422（unprocessable_entity）と 303（see_other）を含める |
| ルーティング | 5 | 5 | 3 | 13 | routes.rb、名前付きルートヘルパ（posts_path）、only:/except:、ネストしたルート |
| リソースルートと7つのアクション | 7 | 14 | 3 | 24 | **最重要の読み替え**：フォームを出すのは Laravel の create に対して Rails は new、保存するのは Laravel の store に対して Rails は create。混同を誤答に使える |
| ビューとテンプレート | 5 | 5 | 2 | 12 | Blade は ERB（<%= %>、raw/html_safe、パーシャル、form_with と authenticity_token）に読み替える |
| マイグレーションとスキーマ | 5 | 6 | 3 | 14 | db:migrate、db:rollback STEP=1、db:migrate:status、t.timestamps、null: false。Seeder クラスは seeds.rb に読み替え、クラス単位の実行（--class）は除く |
| モデルとORMの基本 | 4 | 5 | 3 | 12 | $fillable は強いパラメータとして security へ移す。$hidden は as_json(except:) に読み替える。enum・scope・コールバックを追加する |
| 取得（Read） | 4 | 12 | 4 | 20 | findOrFail は find（RecordNotFound で404）、first は find_by/first、paginate は標準にないので除くか limit/offset に替える |
| 作成（Create） | 4 | 9 | 3 | 16 | new→save と create の違い、save が false を返す動き |
| 更新（Update） | 4 | 9 | 3 | 16 | update と update_all（検証とコールバックを通らない）の違い |
| 削除（Delete） | 4 | 9 | 3 | 16 | SoftDeletes・restore・withTrashed には標準の相当物がないので除く。destroy と delete、dependent: :destroy に置き換える |
| リレーション | 4 | 7 | 3 | 14 | belongs_to（既定で必須）、has_many、has_many :through、has_one |
| N+1と問い合わせ効率 | 2 | 7 | 5 | 14 | with は includes/preload/eager_load、withCount は counter_cache や size/count の違い、preventLazyLoading は strict_loading に読み替える |
| バリデーション | 4 | 9 | 3 | 16 | Form Request と validate() はモデルの validates と errors に読み替え、失敗時は render :new（422）で再表示する。exists ルールは belongs_to の必須検証、Rule::unique()->ignore は uniqueness（自分自身は自動で除外）に読み替える |
| 認証と認可 | 3 | 8 | 5 | 16 | Policy と authorize は before_action と current_user.posts.find による所有者限定に読み替える（標準のポリシー機構はない）。認証は has_secure_password と Rails 8 の認証ジェネレータを使う |
| セキュリティと信頼境界 | 2 | 6 | 5 | 13 | 強いパラメータ（permit）を中心にする。throttle は rate_limit（Rails 7.2以降）、CSRF は protect_from_forgery に読み替える |
| トランザクションと非同期処理 | 0 | 4 | 4 | 8 | DB::transaction は ActiveRecord::Base.transaction、afterCommit は after_commit コールバックや perform_later の発行タイミングに読み替える |
| テストとテストデータ | 2 | 5 | 3 | 10 | php artisan test は bin/rails test、ファクトリは fixtures（標準）に読み替える |

Inertia：Laravel パックに inertia フラグの付いた問題はないため、除外の対象はない。

注意：Rails のバージョン依存事項（rate_limit は 7.2以降、認証ジェネレータは 8.0、ジョブのコミット後投入の既定は 7.2）はまだ公式資料で確認していない。作問の時点で Rails Guides を確認する。

## 問題の構造（2026-12-06 決定）

grilling で合意した、問題の形式と難易度の構造。図にしたもの：[問題の構造マップ](https://claude.ai/artifact/XUyQ4nCBmkFVzB2gRJ82Vt)。

- **難易度＝理解の深さ**：初級＝知っている・見分ける、中級＝コードで使える・読める、上級＝条件とトレードオフから選べる。どの言語パックでも同じ基準。
- **形式＝思い出す強さ**：4択（見て選ぶ）→穴埋め選択（コードの中で選ぶ）→穴埋め入力（自分で書く）。通常の戦闘で出す割合は 2:1:1 のまま。初級は穴埋め入力を出さない。
- **はしご（ladder）**：各ジャンルの中心の論点だけを段階化し、それ以外は独立した問題。はしごは4段（①初級4択 ②初級穴埋め選択 ③中級穴埋め入力 ④上級の判断の4択）。まず1ジャンル1本、裏側（Laravel・Rails）で計20本。今ある問題を段に割り当て、欠けた段だけ作る。はしごIDは言語に依らない名前で、パックをまたいで共通（成り立たない段は欠けてよい）。
- **問題の欄**：`genre` を全問題に必須（画面側とつなぎこみ用の型も作る）。`ladder` ははしごの段の問題だけ。付け忘れ・分布・はしごのそろい具合をテストで確かめる。
- **遊ぶ中での使い方**：通常の戦闘は変えない。復習で、はしごの段の問題を間違えたら、一段下を先に出してから戻る。習熟で難易度を超えて上がる仕組みは、はしごがそろってから検討。
- **見直し**：通常の敵用の問題だけ、難易度を新しい定義で付け直す（ボス戦の問題は難易度を見ずに出すので触らない）。付け直し後、各パック・各難易度の最低数（4択30問以上、穴埋めは形式ごとに10問以上）を補い、テストで守る。
- **進め方**：①全問題に genre ②難易度の付け直し ③最低数の補充 ④裏側のはしご20本 ⑤復習で一段下から。各段階でレビュー・テスト・公開まで済ませる。

## 画面側とつなぎこみのジャンル（2026-12-06）

React・Vue・Inertia・API の234問に付けたジャンル。データは [frontend-genres.json](question-genres/frontend-genres.json)。新しい型12個と、裏側の型4個（validation、http-semantics、authz、security）を使う。

| 種類 | ジャンル |
| --- | --- |
| 画面側（React と Vue で共有） | components-and-templates、props-and-events、state-and-reactivity、derived-values、rendering-and-lists、events-and-forms、effects-and-lifecycle |
| つなぎこみ | page-props-and-shared-data、page-navigation、form-submission（Inertia）、api-requests-and-responses、async-and-concurrency |

偏り：components-and-templates は初級だけ、derived-values と effects-and-lifecycle は初級がない。はしごを組むときにこの3つは段が欠ける。

全問題が genre を持つことは `tests/language-packs.test.mjs` で確かめる。
