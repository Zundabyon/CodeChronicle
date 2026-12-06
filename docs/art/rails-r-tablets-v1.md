# Rails 読解の書庫 解説石板 v1

| 項目 | 内容 |
|---|---|
| 日付・対象 | 2026-12-06、ROAD OF ENGINEER、Railsパックの r- 石板15枚 |
| 正本 | src/packs/rails/tablets.ts の各title/lines（制作時読取） |
| 仕様 | .agents/skills/game-art/SKILL.md、docs/art-direction.md、docs/production/uses/backgrounds.md、派遣依頼 |
| 参照 | public/lessons/laravel/ の同じID15枚をすべてview_imageで目視。石材・配色・発光線・配置・画風のみ参考。docs/art/r-dungeon-tablets-v1.md と docs/art/undersea-review-tablets-v1.md は制作形式の参照 |
| 生成入力 | 参照画像はツールに渡していない。各プロンプトの本文だけを入力 |
| 方法 | 組み込みimage_gen.imagegen、1枚1呼び出し、transparent_background:false。API/CLI課金経路なし。15種類、修正4回、計19呼び出し |
| 保存 | 原画を保持し、sips -z 600 960 <原画> --out <納品先> で寸法変換。crop・文字合成なし |
| 実測 | 全15枚960×600、RGB PNG（IHDR color type 2）、alphaなし。anchor登録対象外 |
| 採否 | 全15枚を画像単体として採用。下表に確認結果 |
| 範囲 | src・索引・他担当の素材は変更なし、commit・pushなし |

## 最終プロンプト

各呼び出しは共通部分＋各個別部分を連結。共通文中の「viewed references」は目視参照であり、画像添付を意味しない。

### 共通部分

```text
Use case: scientific-educational. Create ONE standalone landscape educational game illustration, target 960x600 pixels, 8:5 aspect, opaque RGB PNG. Fine detailed cute SFC-era 16-bit JRPG pixel art: a large weathered blue-grey stone slab nearly fills frame; fine pixel clusters, chipped edges, dark sapphire library backdrop, tiny closed books and blue crystals at edges, upper-left light. Luminous cyan etched diagram, large perfectly legible monospaced labels, generous spacing. Match the viewed tablet references in stone material, color and cyan diagram layout ONLY; all diagram content is Ruby on Rails. No title, Japanese, pseudo writing, decorative runes, logos, watermark or UI border. Only specified short English code labels and numerals. Closed fantasy books with pictorial covers; no names, book titles or page text. Eye/magnifier means read; lock means DB unchanged. Red X explicitly marks misconceptions, green check correct behavior. Never use villagers, PHP, Laravel, Eloquent, Blade, artisan, store, findOrFail, null or get(). Do not invent answers or unrequested examples. 
```

### r-required-1

```text
Top small label resources :books. Two horizontal paths: GET /books -> index -> three closed book icons; GET /books/:id -> show -> ONE enlarged closed book icon. A separate locked source shelf with three same books shows reading leaves source unchanged. Exact labels resources :books, GET /books, index, GET /books/:id, show, DB.
```

### r-detail-1-a

```text
Small label resources :books and config/routes.rb. Upper path GET /books -> index -> list of three books ID 2 dragon cover, ID 5 potion cover, ID 8 star cover. Lower GET /books/5 -> show -> one potion cover book ID 5. Separate intact locked shelf same three IDs, green check. Exact labels resources :books, config/routes.rb, GET /books, index, GET /books/5, show, DB, 2, 5, 8.
```

### r-detail-1-b

```text
Exactly SIX cells, two columns three rows, left red X wrong choice for reading, right green check. Row1 left new above blank form; right index above three closed books: red dragon, purple potion, blue star. Row2 left create above an extra green tree book being added to database; right index above eye and SAME unchanged source books red dragon,purple potion,blue star. Row3 left GET /books/5 above whole three-book list red dragon,purple potion,blue star (wrong full list); right GET /books/5 -> show above ONLY purple potion book with ID5. The show book must match purple potion book in all list examples. Exact labels new,create,index,GET /books/5,show,5. No titles, names or other codes, no extra cells.
```

### r-required-2

```text
ONE horizontal correct diagram ONLY, centered across entire tablet with generous empty stone space above and below. Locked DB cylinder on left holds exactly FOUR horizontal strips (two blue, two gold). Arrow where passes through funnel selecting TWO blue strips. Result outlined tray with BOTH blue strips has label Relation. Arrow first leads to exactly ONE blue strip, label Model. Source DB retains all four strips. Exact labels DB,where,Relation,first,Model. Green check beside source. No red X, NO bottom panel, NO other trays, NO extra examples or warning icons.
```

### r-detail-2-a

```text
One correct flow: source DB shelf exactly THREE closed books, TWO purple feather covers (novels) and ONE gold globe cover (encyclopedia). Purple feather filter labeled where selects only two purple books into tray labeled @books; arrow goes to monitor labeled index.html.erb displaying SAME TWO purple books. Source DB still all THREE books, lock and green check. Genres icons only, NO Japanese genre text. Exact labels DB, where, @books, index.html.erb. No invented English genre string, no mutation arrow to DB, no get label.
```

### r-detail-2-b

```text
Three horizontal correct comparisons, no complex wrong examples. Row1 where: locked source DB with two blue strips and one gold -> result two blue strips; source all THREE remains. Beside source a red crossed eraser icon meaning no deletion; separate destroy label under eraser. Row2 two side-by-side trays: where -> TWO blue strips labeled Relation; find_by -> ONE blue strip labeled Model. No arrow between trays. Row3 view eye -> screen with two strips; separate locked DB has original three strips, no arrow to DB, no added strip. Exact labels where, destroy, DB, Relation, find_by, Model, view. All correct results green checks.
```

### r-required-3

```text
Exactly FOUR clean diagram rows, NO additional footer, no red X anywhere. Source at upper left: table header id / name; exactly three records id 2,5,8 with identical anonymous name silhouettes. Upper right three outputs each green check: find(5) -> single record5; all -> all three records2,5,8; count -> ONLY numeral3. Bottom fourth row: show -> params[:id] -> find -> a single generic record card using a key icon instead of numeric id. Main source table unchanged. Exact labels id,name,find(5),all,count,3,2,5,8,show,params[:id],find. No extra words or warnings. The four rows occupy full usable stone area.
```

### r-detail-3-a

```text
Clear flow top GET /books/5 -> params[:id] -> "5" (quotes crucial). Lower source shelf book IDs 2 dragon,5 potion,8 star. Magnifier selects ONLY ID5 into one potion book card labeled @book. Query label Book.find(params[:id]) connects from params to selected book. Source shelf unchanged lock green check. Small show label near URL. Exact labels GET /books/5, show, params[:id], "5", Book.find(params[:id]), @book, DB,2,5,8. CRITICAL: Only the specified diagram. Do not invent extra comparisons or bottom red X warning panels.
```

### r-detail-3-b

```text
Top left source shelf exactly THREE closed books IDs2 dragon,5 potion,8 star. Main center query Book.find("5") -> ONE potion book ID5 with large green check (string ID valid). Beneath three SMALL red X wrong outputs for same query: first book ID2, bundle three books, numeral 3. Bottom separate green correct strip count -> 3, with tiny three-book group. Exact labels DB, Book.find("5"), count, 2,5,8,3. Wrong outputs red X unambiguous, correct single ID5 dominates. No show URL needed. Only specified panels. No extra examples.
```

### r-required-4

```text
Two paths for missing record, no actual numeric id. Upper find_by -> nil -> if decision diamond: safe branch to empty magnifier icon green check, unsafe branch to name has red X blocked arrow. Lower find -> lightning icon labeled ActiveRecord::RecordNotFound -> 404 stone door. Separate locked DB three unchanged row strips. Exact labels find_by, nil, if, name, find, ActiveRecord::RecordNotFound, 404, DB. No generated row or fallback row. Make long exception label clean and large, own full-width bottom line. Only specified paths. No extra bottom comparisons.
```

### r-detail-4-a

```text
Missing book99. Upper Book.find_by(id: 99) -> nil -> if book.nil? -> empty magnifier green check. Lower Book.find(99) -> lightning icon -> 404 door. No path after lightning except 404. Separate source shelf exactly IDs2 dragon,5 potion,8 star, lock shows unchanged, no book99 created. Exact labels Book.find_by(id: 99), nil, if book.nil?, Book.find(99), 404, DB,2,5,8. Labels large, no prose. Only specified two paths. No extra panels.
```

### r-detail-4-b

```text
Top common query find_by(id: 99). Two columns three paired rows: left RED X wrong outputs, right GREEN check correct nil. Row1 wrong record card with ID99 and EMPTY name field vs nil. Row2 wrong DB shelf adding ID99 vs nil plus LOCKED source shelf retaining IDs2 and5 only. Row3 wrong first book ID2 vs nil. Exact labels find_by(id: 99), nil, DB,2,5,99. Do not draw 99 in any correct DB shelf. No new book in correct output.
```

### r-required-5

```text
Read decision fork from eye. Left branch GET /books -> index -> three closed book icons. Right GET /books/:id -> show -> one closed book icon. Bottom separated source locked DB shelf three books; cyan repeat-read eye loop beside source, no writes, green check. Exact labels GET /books, index, GET /books/:id, show, DB. Keep views and source separated, one loop does not imply saving. Only specified panels. No extra comparisons.
```

### r-detail-5-a

```text
One continuous journey: GET /books -> index list of THREE book rows IDs2 dragon,5 potion,8 star. Cursor selects row5. Arrow GET /books/5 -> show -> ONE enlarged potion cover book ID5. Lower independent locked DB shelf retains same three books IDs2,5,8 green check. Exact labels GET /books, index, GET /books/5, show, DB,2,5,8. No PATCH or DELETE anywhere. Only specified two stages and separate DB. No extra bottom comparisons.
```

### r-detail-5-b

```text
Six cells in three rows, wrong reading choices RED X left, correct GREEN check right. Row1 left label GET /books/new above blank form, tiny label new. Row1 right label GET /books/5 above ONE closed book with numeric ID5 and separate action label show. Spell show exactly, no attached comma or number; ID5 belongs below the BOOK only. Row2 left PATCH above brush repainting blue book to purple; right GET above eye reading blue book unchanged. Row3 left where above source DB that incorrectly lost gold book, retaining only two blue books, RED X. Row3 right where above locked source shelf of exactly THREE books (two blue, one gold), separate result tray only TWO blue books, GREEN check. Exact labels GET /books/new,new,GET /books/5,show,5,PATCH,GET,where,DB. All books CLOSED with pictorial covers. No open books or page lines. No extra examples.
```

## 成果物・原画・確認

全行の納品寸法は960×600、RGB、alphaなし。全原画と最終納品サイズを目視した。

| ID | 保存先 | 原画 | 確認結果 |
|---|---|---|---|
| r-required-1 | `public/lessons/rails/r-required-1-960x600.png` | `/Users/ogasawarayuki/.codex/generated_images/01a24945-83d3-7b73-846e-8e686aba63ec/exec-c25d1662-f9e7-444e-ac02-1f8215d35694.png` | resources :books、番号なしindex／番号付きshow、同じ3冊を保持。下部の赤×は読後に値が変わる誤解を示す。 |
| r-detail-1-a | `public/lessons/rails/r-detail-1-a-960x600.png` | `/Users/ogasawarayuki/.codex/generated_images/01a24945-83d3-7b73-846e-8e686aba63ec/exec-1732484b-5537-4d59-a053-45735093993d.png` | config/routes.rb、resources :books、一覧3冊とid=5詳細1冊、元DB3冊を確認。 |
| r-detail-1-b | `public/lessons/rails/r-detail-1-b-960x600.png` | `/Users/ogasawarayuki/.codex/generated_images/01a24945-83d3-7b73-846e-8e686aba63ec/exec-aa4f32c7-31d8-42ea-b6b0-2b1b4f8cc7ee.png` | newフォーム／create追加／番号付きGETの全件誤認を赤×、index一覧とshowの同じ紫色の本5を緑チェックで確認。 |
| r-required-2 | `public/lessons/rails/r-required-2-960x600.png` | `/Users/ogasawarayuki/.codex/generated_images/01a24945-83d3-7b73-846e-8e686aba63ec/exec-a612cc86-c622-4f4f-bca9-52d847e3613e.png` | where→2件のRelation→first→1件Model。元DBは青2・金2の4行を保持。曖昧な下部図を再生成で除去。 |
| r-detail-2-a | `public/lessons/rails/r-detail-2-a-960x600.png` | `/Users/ogasawarayuki/.codex/generated_images/01a24945-83d3-7b73-846e-8e686aba63ec/exec-0f1c8a17-ccba-4f95-887f-b3c08bd5b3d9.png` | 小説2冊を羽根、図鑑1冊を地球アイコンに置換。where→@books→index.html.erb、元DB3冊保持。下部は3冊すべてを抽出する誤例と2冊の正例。 |
| r-detail-2-b | `public/lessons/rails/r-detail-2-b-960x600.png` | `/Users/ogasawarayuki/.codex/generated_images/01a24945-83d3-7b73-846e-8e686aba63ec/exec-060b0585-ab2d-482d-a375-413288b426bf.png` | whereは複数Relation／find_byは1件Model。destroyを使わない読み取り、view表示とDB保存の別を確認。 |
| r-required-3 | `public/lessons/rails/r-required-3-960x600.png` | `/Users/ogasawarayuki/.codex/generated_images/01a24945-83d3-7b73-846e-8e686aba63ec/exec-7532313d-7ab0-4b2d-a3c8-95d6843f562a.png` | 異なるid、同じ名前のシルエット、find(5)1行／all全3行／count数字3、params[:id]の取得経路を確認。初回の余分な赤×を除去。 |
| r-detail-3-a | `public/lessons/rails/r-detail-3-a-960x600.png` | `/Users/ogasawarayuki/.codex/generated_images/01a24945-83d3-7b73-846e-8e686aba63ec/exec-c4a00cd8-ef60-40c6-9660-20c01fd247bb.png` | GET /books/5、params[:id]の文字列"5"、Book.find(params[:id])、@bookの1冊と元DB3冊保持を確認。 |
| r-detail-3-b | `public/lessons/rails/r-detail-3-b-960x600.png` | `/Users/ogasawarayuki/.codex/generated_images/01a24945-83d3-7b73-846e-8e686aba63ec/exec-83e65af9-0ddd-46ee-b9fa-743d835a7479.png` | Book.find("5")は本5。先頭の本2・全件・数字3は誤出力。countは数字3を返す説明として3冊の絵を併記。 |
| r-required-4 | `public/lessons/rails/r-required-4-960x600.png` | `/Users/ogasawarayuki/.codex/generated_images/01a24945-83d3-7b73-846e-8e686aba63ec/exec-c5e68a0c-5e70-46d5-8636-d7f548cf45b1.png` | find_by→nil→ifとnameを読まない分岐、find→ActiveRecord::RecordNotFound→404。元3行保持を確認。 |
| r-detail-4-a | `public/lessons/rails/r-detail-4-a-960x600.png` | `/Users/ogasawarayuki/.codex/generated_images/01a24945-83d3-7b73-846e-8e686aba63ec/exec-3895ea6f-1b7b-4584-a494-476563965d8e.png` | Book.find_by(id: 99)→nil→if book.nil?、Book.find(99)→例外稲妻→404。元2/5/8保持、99の追加なし。 |
| r-detail-4-b | `public/lessons/rails/r-detail-4-b-960x600.png` | `/Users/ogasawarayuki/.codex/generated_images/01a24945-83d3-7b73-846e-8e686aba63ec/exec-05a96671-51ea-4a3b-819b-95a9299da6cf.png` | 空名カード／99自動追加／先頭2の代用を赤×、正しいnilと元2/5保持を確認。 |
| r-required-5 | `public/lessons/rails/r-required-5-960x600.png` | `/Users/ogasawarayuki/.codex/generated_images/01a24945-83d3-7b73-846e-8e686aba63ec/exec-035e2705-e7cf-42ae-aab9-989298b4f0de.png` | 一覧GET/indexと番号付きGET/show、反復読取と元DB3冊保持。赤×の筆は書込みなしの補助記号。 |
| r-detail-5-a | `public/lessons/rails/r-detail-5-a-960x600.png` | `/Users/ogasawarayuki/.codex/generated_images/01a24945-83d3-7b73-846e-8e686aba63ec/exec-fafa3fc1-d01a-425b-b44c-82641fbc1d03.png` | 一覧2/5/8から5を選択、GET /books/5→showで同じ紫の本5、元DB全3冊保持。 |
| r-detail-5-b | `public/lessons/rails/r-detail-5-b-960x600.png` | `/Users/ogasawarayuki/.codex/generated_images/01a24945-83d3-7b73-846e-8e686aba63ec/exec-cb4d6ec5-902d-4d0b-85b1-8abaca85dafb.png` | GET /books/newは新規フォーム、PATCHは更新、where後の元DB減少は誤解として赤×。正しいshow、GET読取、元DB3冊と抽出2冊を確認。不要なshow横の句読点を再生成で除去。 |

## 不採用の初回原画

| ID | 原画 | 理由 |
|---|---|---|
| r-required-3 | `/Users/ogasawarayuki/.codex/generated_images/01a24945-83d3-7b73-846e-8e686aba63ec/exec-e6da976b-6959-404d-b7f7-a943fbaca279.png` | 依頼外の赤×と錠の補助図が曖昧。 |
| r-detail-5-b | `/Users/ogasawarayuki/.codex/generated_images/01a24945-83d3-7b73-846e-8e686aba63ec/exec-defed2dc-424e-4f2c-b002-ce2b23ae0fc8.png` | show横に不要な句読点が付いた。 |
| r-required-2 | `/Users/ogasawarayuki/.codex/generated_images/01a24945-83d3-7b73-846e-8e686aba63ec/exec-f88f2414-0ae7-464d-af3a-84025c919951.png` | 下部の赤×付き2件の図が曖昧。 |
| r-detail-1-b | `/Users/ogasawarayuki/.codex/generated_images/01a24945-83d3-7b73-846e-8e686aba63ec/exec-8002055a-ef37-499d-bbbb-c8b3180b68b7.png` | 一覧と詳細で本のカバーが一致しなかった。 |

## 検査と引き継ぎ

- sipsで15枚すべてpixelWidth=960、pixelHeight=600、hasAlpha=no、samplesPerPixel=3を確認。PNGヘッダでもRGB color type 2を確認。
- npm run check:art：exit 0、PASS、338 PNG headers、95 asset references、14 terrain sets、10 warnings、0 errors（初回全保存後。並行作業によって全体数は変動しうる）。
- 修正版保存後の最終 npm run check:art：exit 0、PASS、353 PNG headers、95 asset references、14 terrain sets、10 warnings、0 errors。
- 10警告は既存原画4件、拡大3件、比率2件、門の空当たり判定1件。今回の画像に新規エラーなし。
- 15枚とも日本語、Laravel固有コード・用語、villagersのURLやアクション解答、人物名・品名の追加を目視では認めない。図の英字はRails本文から選択し、ジャンルは絵柄で表す。
- 内容に自信がない画像：なし。ただし画像は本文の要点図であり、本文すべてのコードを載せるものではない。count図の本の束は数える対象を表し、返値は数字3。
- 実ゲームのPC/スマホ表示と本文横の表示は未確認。画像単体の採用結果として引き渡し、組み込み確認はClaude担当へ残す。
- npm run build は未実行。今回の書込許可先にビルド成果物が含まれないため、組み込み担当へ引き継ぐ。

