# Rails 創生の工房：解説石板15枚 v1

| 項目 | 内容 |
|---|---|
| 日付・対象・結果 | 2026-12-06。Rails c- 石板15枚。画像単体として採用、実ゲームの受け入れは統合担当へ引き継ぐ |
| 正本 | `src/packs/rails/tablets.ts` の c- 各タイトルとlines。本文にない村人のURL・具体値・解答を追加しない |
| 仕様 | `.agents/skills/game-art/SKILL.md`、`docs/art-direction.md`、imagegen Skill、派遣依頼。背景仕様も読んだが、本品は教材図として依頼された英字コードを描く |
| 参照 | `docs/art/c-dungeon-tablets-v1.md` を読み、`public/lessons/laravel/c-detail-2-a-960x600.png` を目視。琥珀石材・結晶・発光線・配置・画風のみ参照。新規生成に参照画像は渡していない |
| 制作方法 | 着手時に組み込み `image_gen.imagegen` が使用可能と確認。全て同ツール、1枚1呼び出し、transparent_background:false。API/CLI課金経路不使用。15新規＋4局所編集＋1再生成＝20呼び出し |
| 寸法処理 | 組み込み原画を保持し、`sips -z 600 960 <原画> --out <納品先>` で960×600へ縮小。切り抜きなし。RGB、alphaなし |
| 変更範囲 | 下記15PNGと本記録のみ。src、他担当ファイル、索引を編集せず。commit/pushなし |

## 成果物・原画・確認

全画像 960×600 / RGB / alphaなし。1ファイル1図。原画は組み込み保存先に保持。

| ID | 納品パス | 採用原画 | 確認結果 |
|---|---|---|---|
| c-required-1 | `public/lessons/rails/c-required-1-960x600.png` | `/Users/ogasawarayuki/.codex/generated_images/01a24945-9a03-70d2-99db-9deae1b7dad5/exec-35595260-cef8-4e03-8966-2a24e3f699a1.png` | GET /books/new→new と POST /books→create/save を分離。new後は2行、save後は緑の3行目。 |
| c-detail-1-a | `public/lessons/rails/c-detail-1-a-960x600.png` | `/Users/ogasawarayuki/.codex/generated_images/01a24945-9a03-70d2-99db-9deae1b7dad5/exec-a1e6f5b6-a45b-4b28-bccf-2b1ce3a098cc.png` | 入力済みフォーム→POST→create/save→booksの追加を確認。固有名・値は抽象バー。 |
| c-detail-1-b | `public/lessons/rails/c-detail-1-b-960x600.png` | `/Users/ogasawarayuki/.codex/generated_images/01a24945-9a03-70d2-99db-9deae1b7dad5/exec-e8c8d23a-faf3-4139-83e6-11b025c16bee.png` | newアクション、Book.new未保存、Book.create保存、edit既存入力、GET /books読むだけを比較。 |
| c-required-2 | `public/lessons/rails/c-required-2-960x600.png` | `/Users/ogasawarayuki/.codex/generated_images/01a24945-9a03-70d2-99db-9deae1b7dad5/exec-254dd39d-2bc2-4342-8f00-3886dcd24e88.png` | params→permit→Villager.new(...)→save→DB→redirect_to。具体的なvillagers URL・値はない。 |
| c-detail-2-a | `public/lessons/rails/c-detail-2-a-960x600.png` | `/Users/ogasawarayuki/.codex/generated_images/01a24945-9a03-70d2-99db-9deae1b7dad5/exec-2f788a33-f132-4577-8763-862945f4c4c2.png` | require/permit→Book.new(book_params)→@book.save→redirect_to books_path。title/authorのみモデルに残る。 |
| c-detail-2-b | `public/lessons/rails/c-detail-2-b-960x600.png` | `/Users/ogasawarayuki/.codex/generated_images/01a24945-9a03-70d2-99db-9deae1b7dad5/exec-9f9eb30b-8897-4a36-8edf-ad1f1130b31d.png` | redirect_toだけの保存、newによる既存上書き、追加で旧行が消える誤解を対比。 |
| c-required-3 | `public/lessons/rails/c-required-3-960x600.png` | `/Users/ogasawarayuki/.codex/generated_images/01a24945-9a03-70d2-99db-9deae1b7dad5/exec-5832b017-81b6-42db-b62a-3a7640a9c771.png` | validates/presence、permit、authの3段。空欄赤×、入力済み緑✓、余分な項目除外。 |
| c-detail-3-a | `public/lessons/rails/c-detail-3-a-960x600.png` | `/Users/ogasawarayuki/.codex/generated_images/01a24945-9a03-70d2-99db-9deae1b7dad5/exec-93ca7216-053c-4587-a5a6-46fe8da60edb.png` | title空欄→@book.save false→@book.errors、DB追加なし。permitでtitle/authorのみ。 |
| c-detail-3-b | `public/lessons/rails/c-detail-3-b-960x600.png` | `/Users/ogasawarayuki/.codex/generated_images/01a24945-9a03-70d2-99db-9deae1b7dad5/exec-fcff2d8b-de04-4435-9c72-c023a5676e5f.png` | 不完全な行の部分保存なし、未許可項目の排除、permitとsaveの分離。失敗例と成功色を修正済み。 |
| c-required-4 | `public/lessons/rails/c-required-4-960x600.png` | `/Users/ogasawarayuki/.codex/generated_images/01a24945-9a03-70d2-99db-9deae1b7dad5/exec-d9e68180-95fb-4843-a8bf-da90a87e0fe5.png` | new/代入をLOCAL点線内、save後に緑行。redirect_toだけでは2行を維持。 |
| c-detail-4-a | `public/lessons/rails/c-detail-4-a-960x600.png` | `/Users/ogasawarayuki/.codex/generated_images/01a24945-9a03-70d2-99db-9deae1b7dad5/exec-1ba04c26-9702-45f7-93d9-48a9c4b0c415.png` | 失敗と修正後成功を独立した2段に再生成。renderコード、入力保持、errors、成功時だけ緑行。 |
| c-detail-4-b | `public/lessons/rails/c-detail-4-b-960x600.png` | `/Users/ogasawarayuki/.codex/generated_images/01a24945-9a03-70d2-99db-9deae1b7dad5/exec-269cf473-c555-49ad-a87e-abce9e857c5b.png` | new/代入だけの追加を否定。saveのtrue/falseでDB追加とerrorsを分岐。 |
| c-required-5 | `public/lessons/rails/c-required-5-960x600.png` | `/Users/ogasawarayuki/.codex/generated_images/01a24945-9a03-70d2-99db-9deae1b7dad5/exec-b3a77b52-cee6-4370-a419-8570e2ec2569.png` | new→create/saveで横の行追加。migrationは別段の縦の列追加。 |
| c-detail-5-a | `public/lessons/rails/c-detail-5-a-960x600.png` | `/Users/ogasawarayuki/.codex/generated_images/01a24945-9a03-70d2-99db-9deae1b7dad5/exec-92bf98e9-2c45-4495-8edc-af9fe5d68691.png` | 空フォーム→入力済み→POST/create→permit/Book.new/save→redirect_to→books。title列を維持。 |
| c-detail-5-b | `public/lessons/rails/c-detail-5-b-960x600.png` | `/Users/ogasawarayuki/.codex/generated_images/01a24945-9a03-70d2-99db-9deae1b7dad5/exec-8c7f0034-6a7f-477a-b978-a5a92c2a7d3f.png` | 逆順・列追加・ID振り直し・update置換の誤りを対比。正例の既存ID 5/9を保持。 |

## 実際のプロンプト

新規の共通部分：

```text
Use case: scientific-educational. Generate ONE standalone 960x600 landscape opaque RGB PNG lesson illustration for ROAD OF ENGINEER. Fine cute SFC-era JRPG pixel art with crisp detailed pixel clusters. Warm amber-brown cracked stone tablet fills frame, amber crystals and small workshop hammer corner ornaments, glowing golden connecting arrows, top-left lighting, deep brown backdrop. Spacious readable diagram, large precise English monospaced labels. No Japanese, prose, pseudo-writing, decorative runes, logo or watermark. No Laravel syntax or terms, no store, Blade, artisan, Eloquent, Route::. Only the exact labels specified below. No villagers URLs or names. Forms and tables use abstract bars rather than invented names or book titles. Distinguish unsaved local models from DB. 
```

新規呼び出しは共通部分に次の修飾文と `Subject: `、個別指示を連結した。

- c-required-1 / c-detail-1-a：修飾文なし。
- c-detail-1-b：` No people or characters. `
- c-required-3：` No game title or header. `
- その他：` No people. No game title or header. `

### c-required-1

新規生成の個別指示：

```text
Two independent horizontal paths. Top GET /books/new -> new blank form -> DB unchanged (two plain existing row bands). Bottom POST /books -> create with save disk -> DB with same two bands plus one green appended row. Exact labels: resources :books, GET /books/new, new, POST /books, create, save, DB. Green addition only at bottom, never at new form.
```
### c-detail-1-a

新規生成の個別指示：

```text
Clockwise four-stage book registration flow. GET /books/new -> new blank form. Filled form with abstract dark input bars -> POST /books -> create containing save disk -> books table with original two rows and one new green row. No ID numbers in URLs. Exact labels only GET /books/new, new, POST /books, create, save, books.
```

局所編集の入力（referenced_image_paths）：`/Users/ogasawarayuki/CodeChronicle/public/lessons/rails/c-detail-1-a-960x600.png`。この時点の納品画像は原画 `/Users/ogasawarayuki/.codex/generated_images/01a24945-9a03-70d2-99db-9deae1b7dad5/exec-991cb80d-8bce-41ee-bcd1-9165bcd40465.png` の960×600縮小版。

```text
Edit ONLY the three empty input fields in the TOP-RIGHT form labelled new: insert a short dark horizontal abstract value bar in EACH of those three fields so it clearly shows data entered before POST /books. Preserve all other text, characters, arrows, icons, table, pixel art, stone and palette exactly. No names or new text.
```
### c-detail-1-b

新規生成の個別指示：

```text
Three spacious wrong red-X versus correct green-check comparisons. Row1: wrong new form -> DB added row; right new form leaves DB unchanged, create -> save adds row. Row2 distinguish Book.new local unsaved card from Book.create card -> DB added row; use green checks for both accurate concepts, no red X on Book.new itself. Row3 wrong edit for blank new form versus right new blank form and edit pre-filled existing form. Small GET /books eye icon with unchanged DB. Exact labels new, create, save, DB, Book.new, Book.create, edit, GET /books.
```
### c-required-2

新規生成の個別指示：

```text
Left-to-right then down pipeline: params envelope -> permit filter discards one grey extra field and keeps two gold fields -> Villager.new(...) local model card -> save disk -> DB original two bands plus green appended third row -> redirect_to separate screen. No concrete fields or values, no villagers URLs or action answers. Exact labels params, permit, Villager.new(...), save, DB, redirect_to. Arrow into DB ONLY after save.
```
### c-detail-2-a

新規生成の個別指示：

```text
Precise book create pipeline: input card fields title and author plus one grey extra field -> strong parameters filter labelled book_params with code params.require(:book).permit(:title, :author) -> local model labelled Book.new(book_params) containing only title and author -> @book.save disk -> books table with original rows retained and one added green row -> redirect_to books_path screen. Large code text in wide strips, no wrapping inside tokens. Exact text title, author, book_params, params.require(:book).permit(:title, :author), Book.new(book_params), @book.save, books, redirect_to books_path. No extra code.
```

局所編集の入力（referenced_image_paths）：`/Users/ogasawarayuki/CodeChronicle/public/lessons/rails/c-detail-2-a-960x600.png`。この時点の納品画像は原画 `/Users/ogasawarayuki/.codex/generated_images/01a24945-9a03-70d2-99db-9deae1b7dad5/exec-d967a5a0-e088-43c9-935d-2ac37810e55e.png` の960×600縮小版。

```text
Edit ONLY four input boxes in the supplied Rails lesson image: add a short dark horizontal filled-value bar inside BOTH title and author fields on the upper-left input form AND inside BOTH title and author fields on the upper-right Book.new(book_params) local model. These four boxes must clearly show populated values. Keep the grey extra input field grey and excluded. Preserve every code label verbatim, all other icons, arrows, table row counts, positions, amber stone pixel art and colors. No names, new text or added fields.
```
### c-detail-2-b

新規生成の個別指示：

```text
Three horizontal red-X wrong versus green-check correct comparisons. 1 wrong redirect_to screen causes added DB row; right save disk causes added row and then redirect_to screen. 2 wrong new local card directly overwrites existing DB row; right new local card stays in dotted local enclosure beside unchanged DB, no connecting arrow. 3 wrong addition removes original row; right DB keeps two original plain rows and appends green third row. Exact labels redirect_to, save, new, DB. No named values.
```
### c-required-3

新規生成の個別指示：

```text
Three distinct wide horizontal lanes, no cross-lane arrows. Top validates gate with presence: true: empty input stopped by red X, filled input passes with green check. Middle permit filter: two gold input fields and grey extra field -> two gold fields only; grey extra falls away. Bottom isolated key/person icon labelled auth separate from validates. Exact labels validates, presence: true, permit, auth. No save or code beyond these labels. Strong separation of content validation, permitted fields, and authorization.
```
### c-detail-3-a

新規生成の個別指示：

```text
Book validation and filtering in two independent lanes. Top exact code validates :title, :author, presence: true above input title blank and author filled bar -> @book.save -> false red X -> @book.errors error card. No DB row added. Bottom title and author gold fields plus extra grey field -> permit filter -> Book.new card with only title and author; grey field discarded. Exact labels validates :title, :author, presence: true, title, author, @book.save, false, @book.errors, permit, Book.new. Keep code line large and accurate.
```
### c-detail-3-b

新規生成の個別指示：

```text
Three spacious red-X wrong versus green-check correct pairs. Top invalid partially filled form: wrong partial DB row saved, right whole form stopped and DB unchanged. Middle input two gold fields plus grey extra: wrong all fields into model, right permit filter excludes grey extra. Bottom wrong permit filter directly adds DB row; right permit -> model card -> save disk -> added DB row. Exact labels permit, save, DB. No invented values or validations methods.
```

局所編集の入力（referenced_image_paths）：`/Users/ogasawarayuki/.codex/generated_images/01a24945-9a03-70d2-99db-9deae1b7dad5/exec-94787788-0317-447e-a2d3-ee5ab90cb7d7.png`。

```text
Edit ONLY these two details in the supplied amber stone educational diagram. Top-right correct panel: make the LOWER input field of its clipboard EMPTY pale grey, keeping the upper gold filled field, to show invalid partial input blocked entirely. Bottom-right correct panel: change the saved row outline from RED to GREEN, and both fields in this row to pale GREEN, because save succeeds. Preserve every other label, arrow, panel, pixel art, and all wrong left-hand examples exactly. No new text.
```
### c-required-4

新規生成の個別指示：

```text
Top main sequence: new blank local model -> filled local model with abstract dark bars -> save disk -> DB two existing bands plus one green appended third band. Dotted LOCAL enclosure around ONLY blank and filled local model, stopping before save. Bottom independent redirect_to screen beside unchanged DB with two rows and equals symbol. Exact labels new, save, DB, redirect_to. No invented names or URLs.
```
### c-detail-4-a

新規生成の個別指示：

```text
Precise Rails retry loop. Wide top strip code render :new, status: :unprocessable_entity. Below form title filled bar, author blank -> if @book.save -> false red branch returns via render to same form preserving title filled bar and red errors; no DB write on false. Separate true green branch after corrected form goes to books DB with one appended green row. Near preserved form exact label form_with model: @book. Other labels title, author, if @book.save, false, true, errors, books. No redirect_to or old(). Clearly render preserves @book and errors.
```

初稿は失敗から成功への修正順序が曖昧なため不採用。初稿原画：`/Users/ogasawarayuki/.codex/generated_images/01a24945-9a03-70d2-99db-9deae1b7dad5/exec-50dbb919-1f65-4e7c-8907-a426ed13a4a6.png`。

最終の新規再生成プロンプト（参照画像入力なし）：

```text
Use case: scientific-educational. Generate ONE standalone 960x600 landscape opaque RGB PNG lesson illustration for ROAD OF ENGINEER. Fine cute SFC-era JRPG pixel art with crisp detailed pixel clusters. Warm amber-brown cracked stone tablet fills frame, amber crystals and small workshop hammer corner ornaments, glowing golden connecting arrows, top-left lighting, deep brown backdrop. Spacious readable diagram, large precise English monospaced labels. No Japanese, prose, pseudo-writing, decorative runes, logo or watermark. No Laravel syntax or terms, no store, Blade, artisan, Eloquent, Route::. Only the exact labels specified below. No villagers URLs or names. Forms and tables use abstract bars rather than invented names or book titles. Distinguish unsaved local models from DB.  No people. No game title or header. Subject: Exactly TWO INDEPENDENT horizontal lanes with no connecting arrows between lanes. Upper failure lane: form title filled dark bar author EMPTY -> @book.save -> false red X -> render :new, status: :unprocessable_entity -> same form with title STILL FILLED and author STILL EMPTY plus red errors. Exact label near preserved form form_with model: @book. Upper lane never writes DB. Bottom repaired retry lane: form title AND author BOTH FILLED dark bars -> @book.save -> true green check -> books DB two plain rows plus appended green third row. Labels only title, author, @book.save, false, render :new, status: :unprocessable_entity, form_with model: @book, errors, true, books. Long render code may be a spacious wide strip over upper output form. Do not connect invalid form to true. No Japanese, no additional prose.
```
### c-detail-4-b

新規生成の個別指示：

```text
Three spacious red-X wrong versus green-check correct pairs. 1 wrong new local model adds DB row; right new local model remains in dotted local enclosure and DB unchanged. 2 wrong assigning title field adds DB row; right filled model -> save -> appended DB row. 3 wrong save false then success check; right if save branches true -> appended DB row green, false -> form errors and unchanged DB red. Exact labels new, title, save, DB, if, true, false, errors. No congratulations or prose.
```
### c-required-5

新規生成の個別指示：

```text
Upper clear new blank form -> filled form -> create with save disk -> abstract table same columns plus appended green horizontal row. Lower independent migration hammer changes schema by adding one vertical column, no data row. Clearly distinguish horizontal row addition from vertical column addition using highlighted outlines. Exact labels new, create, save, migration. No values or identifiers.
```
### c-detail-5-a

新規生成の個別指示：

```text
Clockwise four-stage book creation diagram: GET /books/new -> new blank form -> filled title and author form -> POST /books -> create pipeline permit then Book.new then save -> redirect_to screen -> books table. DB has two unchanged original rows plus green third row; title column unchanged before and after, matching column brackets. Exact labels GET /books/new, new, title, author, POST /books, create, permit, Book.new, save, redirect_to, books. No invented values.
```

局所編集の入力（referenced_image_paths）：`/Users/ogasawarayuki/.codex/generated_images/01a24945-9a03-70d2-99db-9deae1b7dad5/exec-a0f38a23-b2da-40eb-933b-7aa5eec4a483.png`。

```text
Edit ONLY the TOP-RIGHT form: put a short dark solid horizontal input-value bar INSIDE each of its two empty fields, title and author. This form must look FILLED before POST /books, while the TOP-LEFT form must remain blank. Preserve all other text, arrows, pixel art, layout, tables and colors exactly. No names or new text.
```
### c-detail-5-b

新規生成の個別指示：

```text
Four spacious horizontal comparisons wrong red X left versus correct green check right. 1 wrong create then new form; right new form then create. 2 wrong migration column to add a record; right save appends horizontal row. 3 wrong insertion renumbers IDs original 5,9 into 1,2; right keeps existing IDs 5,9 and adds a distinct new row with no shown ID. 4 wrong update replaces existing book row; right save adds row and keeps original row. Exact labels new, create, migration, save, id, 5, 9, 1, 2, update. No names, URLs or code commands. Preserve ID stability clearly.
```

## 検査・限界・引き継ぎ

- 原画を生成結果表示で、納品画像15枚をview_imageで960×600にて目視。最終更新した1-a/2-aも納品寸法で再確認。
- `sips -g pixelWidth -g pixelHeight -g hasAlpha -g space public/lessons/rails/c-*-960x600.png`：全15枚960×600、RGB、hasAlpha:no。最終2枚の更新後はPNG IHDRも検査。
- 最終PNG更新後 `npm run check:art`：exit 0、PASS、368 PNG headers、95 asset references、14 terrain sets、10 warnings、0 errors。警告は既存素材の寸法・比率・拡大・門の当たり判定。共有作業中の件数は実行時点。
- Laravel固有語、villagersの具体URL・値、日本語、Ada/Ben/Cidを図中に認めない。人名・書名は追加せず抽象バーを使用。
- 本文の全行を再掲せず主な機序を抽出。コードが長い2-aと4-aはPC/スマホ実表示での可読性を統合担当が確認すること。4-aのrenderは改行表示だがコロン・アンダースコアを含む語を目視確認。
- 内容に未解決の技術的不一致は認めない。1-bのGET /books後DBの周囲に装飾光があるが、新規行はなく2行のまま。1-bには生成されたゲーム名の見出しとLOCAL/UNSAVED英字補助ラベル、3-aには短い英語補足がある。誤学習を招く追加コードではないため採用。
- c-detail-5-bの5/9/1/2は本文の「既存IDを振り直さない」を示す図示用番号で、villagersの解答・URLではない。新規行のIDは示していない。
- `npm run build` とゲーム内PC/スマホ表示は未実行。許可外の生成出力を避け、src所有のClaudeへ登録・実表示確認を引き継ぐ。画像単体の検査PASSと実画面の受け入れを区別する。

