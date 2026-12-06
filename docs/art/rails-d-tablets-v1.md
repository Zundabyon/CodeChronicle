# Rails版 忘却の墓所・海底の古道 解説石板 v1

| 項目 | 内容 |
|---|---|
| 日付・対象・結果 | 2026-12-06。Rails版 Delete 15枚、海底ふり返り6枚、計21枚を画像単体として採用 |
| 使用仕様 | `.agents/skills/game-art/SKILL.md`、`docs/art-direction.md`、`docs/production/uses/backgrounds.md`、`imagegen` Skill、派遣依頼 |
| 内容の正本 | `src/packs/rails/tablets.ts` の `d-` / `undersea-review-` 21件のタイトル・lines。読解時と最終検査時のSHA-256: `6e9a1bc40d314cdbb938bde5e580c6f110082af2ad90ecf5b4ce1b9accd41c49` |
| 画風の参照 | 対応する `public/lessons/laravel/<ID>-960x600.png`、`docs/art/d-dungeon-tablets-v1.md`、`docs/art/undersea-review-tablets-v1.md`。石材・色・発光線・構図だけを参考とし、PHP/Laravelのコードや人物名は内容の正本にしない |
| 制作方法 | 着手時に組み込み `image_gen.imagegen` を確認。21回新規生成＋8回局所編集、毎回1画像。`transparent_background:false`。API/CLI課金経路への切替なし |
| 画像入力 | 最初の4件は画像入力なし。`d-detail-1-a` と `undersea-review-basics-server` のLaravel版を目視した共通画風から制作。5件目以降の初回生成には同IDのLaravel版をスタイル参照画像として渡した。局所編集は各Rails原画だけを入力 |
| 納品整形 | 各原画を `sips -z 600 960 <原画> --out public/lessons/rails/<ID>-960x600.png` で整形。クロップなし。全21枚960×600 / RGB8 PNG / alphaなし・tRNSなし。ワールド用anchor対象外 |
| 所有範囲 | 下記21PNGと本記録のみ。src・制作索引は編集せず。commit・pushなし |
| 採否 | 各原画と最終960×600画像を全枚目視。Rails用語、閲覧と変更の区別、削除対象・残存行、コードの綴りを確認。数値IDのある図は本の例だけ。Readふり返りの村人URLは本文の汎用形だけで具体番号を追加しない |
| 残作業 | Claude担当の画像表示有効化とPC/スマホの実画面確認。現行 `src/packs/rails/story.ts` は `tabletImages=false` のため、この作業ではゲーム内表示済みとしない |

## 検証

- `npm run check:art`: PASS、323 PNG headers / 95 asset references / 14 terrain sets、既知の10 warnings、0 errors。
- 正本から対象IDを再抽出して21件一致。各PNGのsignature/IHDR、960×600、8-bit RGB（color type 2）、tRNSなし、全チャンクCRC、IDATのzlib復号とデータ長を検査して全21枚PASS。
- `npm exec tsc -- --noEmit --incremental --tsBuildInfoFile /private/tmp/rails-d-tablets-v1.tsbuildinfo`: 成功。
- `npm exec vite -- build --outDir /private/tmp/rails-d-tablets-v1-build --emptyOutDir`: 成功。既存の大きなJSチャンクに関する警告あり。
- リポジトリへのビルド出力を増やさないため、`npm run build` の型確認・Vite工程を上記のように一時出力へ向けて実行。先に試した `tsc -b --tsBuildInfoFile ...` はTS5094（buildモードでは使用不可）となり、上記noEmit確認へ修正。
- 日本語文字、Laravel固有語（Route::resource、store、Eloquent、Blade、artisan等）を図中に残していないことを目視確認。コードは短い断片・改行・省略表記を含み、実行可能なソースファイルとして提供するものではない。
- 内容に未解決の疑義がある画像: なし。実ゲーム内の縮小表示とUIとの適合は未検証で、画像単体の採用と区別する。

## 成果物・原画・確認結果

全行の実測は **960×600 / RGB8 / alphaなし**。以下の原画は組み込みツール保存先に保持。

| ID | 保存先 | 最終原画パス | 確認 |
|---|---|---|---|
| d-required-1 | `public/lessons/rails/d-required-1-960x600.png` | `/Users/ogasawarayuki/.codex/generated_images/01a24945-b794-7723-8417-c3f5d87b9059/exec-46b83058-a3de-4eef-b98b-8ce5a81fe3a5.png` | resources :books、GET/show と DELETE/destroy を区別。対象照合を削除前に配置。削除中の1行は灰化表現で、復元矢印なし。 |
| d-detail-1-a | `public/lessons/rails/d-detail-1-a-960x600.png` | `/Users/ogasawarayuki/.codex/generated_images/01a24945-b794-7723-8417-c3f5d87b9059/exec-c3836480-6cd0-4e32-a2e5-e10a09ed9616.png` | 同題の12/13、閲覧時は両方保持、DELETE後は13だけ残存。URLとshow/destroyはRails本文一致。 |
| d-detail-1-b | `public/lessons/rails/d-detail-1-b-960x600.png` | `/Users/ogasawarayuki/.codex/generated_images/01a24945-b794-7723-8417-c3f5d87b9059/exec-e8934b4b-f701-4725-a0d8-a47aa168e771.png` | GET/show、PATCH/update、POST /books/create、button_to の method: :delete と DELETE/destroy を確認。コードは本文と同様に省略表記。 |
| d-required-2 | `public/lessons/rails/d-required-2-960x600.png` | `/Users/ogasawarayuki/.codex/generated_images/01a24945-b794-7723-8417-c3f5d87b9059/exec-d9ccbb22-82b5-4d6d-86f7-276d38e15eba.png` | idで1行だけ選ぶ場合と共通titleで2行が対象になる場合を区別。具体的な村人例なし。 |
| d-detail-2-a | `public/lessons/rails/d-detail-2-a-960x600.png` | `/Users/ogasawarayuki/.codex/generated_images/01a24945-b794-7723-8417-c3f5d87b9059/exec-b797d00b-18f9-4133-9b7e-88d62365205e.png` | find(12).destroy後は11/13、題名条件のdestroy_all後は11、条件なしは空。コードは図用の改行・省略表記。 |
| d-detail-2-b | `public/lessons/rails/d-detail-2-b-960x600.png` | `/Users/ogasawarayuki/.codex/generated_images/01a24945-b794-7723-8417-c3f5d87b9059/exec-c7d32373-726b-4c8e-96b8-005253b37e92.png` | 誤って残すべき13を消す側と、12を照合して13を守る側を確認。初稿の誤IDを局所修正。 |
| d-required-3 | `public/lessons/rails/d-required-3-960x600.png` | `/Users/ogasawarayuki/.codex/generated_images/01a24945-b794-7723-8417-c3f5d87b9059/exec-135e3064-e0ab-4c42-b90e-f93dddf9fd2a.png` | params[:id] → find → destroy → DB → redirect_to、1件のみの灰化と取消不可を確認。 |
| d-detail-3-a | `public/lessons/rails/d-detail-3-a-960x600.png` | `/Users/ogasawarayuki/.codex/generated_images/01a24945-b794-7723-8417-c3f5d87b9059/exec-c6f3585a-ea32-45a8-a29b-b5ec93a4f055.png` | DELETE /books/12、Book.find(params[:id])、@book.destroy、redirect_to books_path, status: :see_other。DB/画面とも11/13の2行。 |
| d-detail-3-b | `public/lessons/rails/d-detail-3-b-960x600.png` | `/Users/ogasawarayuki/.codex/generated_images/01a24945-b794-7723-8417-c3f5d87b9059/exec-067018dd-d757-46fb-930d-a4ec00401d8b.png` | redirect_toは復元しない、同題でも削除は1件、キー照合を確認。初稿の不要なカンマを修正。 |
| d-required-4 | `public/lessons/rails/d-required-4-960x600.png` | `/Users/ogasawarayuki/.codex/generated_images/01a24945-b794-7723-8417-c3f5d87b9059/exec-1e234260-308a-4555-8372-4dc3815ed095.png` | Readと表示絞り込みはDB3件を保持。サーバーDELETEだけ1件減少。正しい削除手順の誤った赤×を緑チェックへ修正。 |
| d-detail-4-a | `public/lessons/rails/d-detail-4-a-960x600.png` | `/Users/ogasawarayuki/.codex/generated_images/01a24945-b794-7723-8417-c3f5d87b9059/exec-dff17ef6-d55f-4d6c-9250-ff8c9c8d1981.png` | Book.find(12)のドットを修正。Read時11/12/13、DELETE後11/13、カレンダー照合と結果の目視。 |
| d-detail-4-b | `public/lessons/rails/d-detail-4-b-960x600.png` | `/Users/ogasawarayuki/.codex/generated_images/01a24945-b794-7723-8417-c3f5d87b9059/exec-67dd098b-0ec0-4deb-9d36-9f355d528a86.png` | 確認ダイアログ前に削除されない、順番で対象を決めない、残存行確認。turbo_confirmとshowが専用アクションのように見えないようshow表記を除去。 |
| d-required-5 | `public/lessons/rails/d-required-5-960x600.png` | `/Users/ogasawarayuki/.codex/generated_images/01a24945-b794-7723-8417-c3f5d87b9059/exec-aa406fb4-d31b-4005-9206-1ba984bbe7b4.png` | 照合 → find → destroy → 残存行確認。汎用キーと本の図のみ。 |
| d-detail-5-a | `public/lessons/rails/d-detail-5-a-960x600.png` | `/Users/ogasawarayuki/.codex/generated_images/01a24945-b794-7723-8417-c3f5d87b9059/exec-72d018b3-9dce-403b-905e-4564be9edd56.png` | 11/12/13から12だけ消し3→2。存在しない12はRecordNotFound→404、11/13は保持。 |
| d-detail-5-b | `public/lessons/rails/d-detail-5-b-960x600.png` | `/Users/ogasawarayuki/.codex/generated_images/01a24945-b794-7723-8417-c3f5d87b9059/exec-f8824b6b-5ac2-4e33-b549-ca1f5b85459b.png` | 未実行・対象違い・全削除の3つの結果。対象違いの結果表を修正し、残すべき緑本の消失と赤対象の残存を明示。 |
| undersea-review-basics-ui | `public/lessons/rails/undersea-review-basics-ui-960x600.png` | `/Users/ogasawarayuki/.codex/generated_images/01a24945-b794-7723-8417-c3f5d87b9059/exec-69618d02-78db-401c-8744-b0a7cc026619.png` | props下向き、callback/emit上向き、親のuseState/refと画面再描画。子のprops書換えなし。 |
| undersea-review-basics-server | `public/lessons/rails/undersea-review-basics-server-960x600.png` | `/Users/ogasawarayuki/.codex/generated_images/01a24945-b794-7723-8417-c3f5d87b9059/exec-439614ea-57f1-4322-9f07-2fa1ffa011a5.png` | URL + HTTP → config/routes.rb → Controller、Model/Active Recordとの往復、View/ERBへの出力。Laravel固有語なし。 |
| undersea-review-read | `public/lessons/rails/undersea-review-read-960x600.png` | `/Users/ogasawarayuki/.codex/generated_images/01a24945-b794-7723-8417-c3f5d87b9059/exec-b7069e0b-e2b8-4ac7-a0ab-87882579085f.png` | 本文どおり汎用のGET /villagersとGET /villagers/:id。具体IDは鍵アイコンに置換。index/showとも全3行保持。where複数、first/find_by単数、find→404。 |
| undersea-review-create | `public/lessons/rails/undersea-review-create-960x600.png` | `/Users/ogasawarayuki/.codex/generated_images/01a24945-b794-7723-8417-c3f5d87b9059/exec-143624c2-6f69-4167-b162-54973b73023f.png` | new/Book.newだけでは保存されずDB3行。POST/create/permit、Book.new、validation、saveの先だけ4行。失敗はフォームへ戻る。 |
| undersea-review-update | `public/lessons/rails/undersea-review-update-960x600.png` | `/Users/ogasawarayuki/.codex/generated_images/01a24945-b794-7723-8417-c3f5d87b9059/exec-04fbd1b1-b18c-4a30-860c-101fae6bdf92.png` | editではDB3行不変、PATCH/PUT→find→updateで1行の値だけ変更し3行維持、条件なしupdate_allは全行更新。 |
| undersea-review-delete | `public/lessons/rails/undersea-review-delete-960x600.png` | `/Users/ogasawarayuki/.codex/generated_images/01a24945-b794-7723-8417-c3f5d87b9059/exec-c2de1c77-fcc4-40b3-ae86-3c96b1f8ba9a.png` | 照合した1行だけdestroy。確認時は3行、削除後は2行を目視、灰化からの復元矢印なし。 |

## 実際のプロンプトと入力参照

各初回プロンプトは実際に送った全文。編集した画像は、初稿パス・変更指示・最終原画を区別して記録する。参照画像のコードを流用しないよう全件で明示した。

### d-required-1

内容の正本: `src/packs/rails/tablets.ts` の同ID。

初回画像入力: なし（共通画風の目視参照のみ）。

初回プロンプト:

```text
Use case: scientific-educational. Create ONE standalone educational illustration for ROAD OF ENGINEER, landscape 8:5 target 960x600, opaque RGB PNG. Fine cute SFC-era 16-bit JRPG pixel art, crisp detailed pixel clusters and stone textures, top-left lighting, large legible monospaced exact code labels, generous spacing. One ancient stone tablet fills almost entire frame. No Japanese, invented writing, decorative runes, title, logo, watermark, UI frame, long prose. Use ONLY labels explicitly listed below and numerical IDs, arrow and mathematical symbols. Book titles if needed must be fantasy titles. Reference image is ONLY a stone material, color, composition and pixel-art style reference; ignore ALL reference code, URLs and labels. Content is Ruby on Rails, never Laravel/PHP/Eloquent/Blade/artisan/store/Route::. Do not add villagers URLs, concrete villager IDs, puzzle answers or facts beyond subject. No return arrows from deleted rows, deletion is irreversible. Purple-grey chipped ancient stone, carved border, dark violet crypt background, tiny amethyst corner crystals, luminous lavender and pale cyan etched diagram. Two separate horizontal operations. Upper GET /books/:id -> show eye -> anonymous book record and DB table unchanged. Lower DELETE /books/:id -> destroy scissors -> only matched anonymous row dissolves to ash, other rows retained. Magnifier checks target ID before scissors. Include a small resources :books plaque. No concrete IDs necessary. Exact labels: resources :books, GET /books/:id, show, DELETE /books/:id, destroy, id, DB.
```

最終原画: `/Users/ogasawarayuki/.codex/generated_images/01a24945-b794-7723-8417-c3f5d87b9059/exec-46b83058-a3de-4eef-b98b-8ce5a81fe3a5.png`。

判定: 採用。resources :books、GET/show と DELETE/destroy を区別。対象照合を削除前に配置。削除中の1行は灰化表現で、復元矢印なし。

### d-detail-1-a

内容の正本: `src/packs/rails/tablets.ts` の同ID。

初回画像入力: なし（共通画風の目視参照のみ）。

初回プロンプト:

```text
Use case: scientific-educational. Create ONE standalone educational illustration for ROAD OF ENGINEER, landscape 8:5 target 960x600, opaque RGB PNG. Fine cute SFC-era 16-bit JRPG pixel art, crisp detailed pixel clusters and stone textures, top-left lighting, large legible monospaced exact code labels, generous spacing. One ancient stone tablet fills almost entire frame. No Japanese, invented writing, decorative runes, title, logo, watermark, UI frame, long prose. Use ONLY labels explicitly listed below and numerical IDs, arrow and mathematical symbols. Book titles if needed must be fantasy titles. Reference image is ONLY a stone material, color, composition and pixel-art style reference; ignore ALL reference code, URLs and labels. Content is Ruby on Rails, never Laravel/PHP/Eloquent/Blade/artisan/store/Route::. Do not add villagers URLs, concrete villager IDs, puzzle answers or facts beyond subject. No return arrows from deleted rows, deletion is irreversible. Purple-grey chipped ancient stone, carved border, dark violet crypt background, tiny amethyst corner crystals, luminous lavender and pale cyan etched diagram. Two book records share identical title (use open-book icons, no written names), IDs12 and13. Upper GET /books/12 -> show -> magnifier compares record12 and receipt; both table rows still present. Separate lower DELETE /books/12 -> destroy scissors removes12 only, final table ONLY13. Clearly separate viewing from deleting. Exact labels: books, id, GET /books/12, show, DELETE /books/12, destroy, 12, 13.
```

最終原画: `/Users/ogasawarayuki/.codex/generated_images/01a24945-b794-7723-8417-c3f5d87b9059/exec-c3836480-6cd0-4e32-a2e5-e10a09ed9616.png`。

判定: 採用。同題の12/13、閲覧時は両方保持、DELETE後は13だけ残存。URLとshow/destroyはRails本文一致。

### d-detail-1-b

内容の正本: `src/packs/rails/tablets.ts` の同ID。

初回画像入力: なし（共通画風の目視参照のみ）。

初回プロンプト:

```text
Use case: scientific-educational. Create ONE standalone educational illustration for ROAD OF ENGINEER, landscape 8:5 target 960x600, opaque RGB PNG. Fine cute SFC-era 16-bit JRPG pixel art, crisp detailed pixel clusters and stone textures, top-left lighting, large legible monospaced exact code labels, generous spacing. One ancient stone tablet fills almost entire frame. No Japanese, invented writing, decorative runes, title, logo, watermark, UI frame, long prose. Use ONLY labels explicitly listed below and numerical IDs, arrow and mathematical symbols. Book titles if needed must be fantasy titles. Reference image is ONLY a stone material, color, composition and pixel-art style reference; ignore ALL reference code, URLs and labels. Content is Ruby on Rails, never Laravel/PHP/Eloquent/Blade/artisan/store/Route::. Do not add villagers URLs, concrete villager IDs, puzzle answers or facts beyond subject. No return arrows from deleted rows, deletion is irreversible. Purple-grey chipped ancient stone, carved border, dark violet crypt background, tiny amethyst corner crystals, luminous lavender and pale cyan etched diagram. Four spacious horizontal rows. GET -> show eye, PATCH -> update pencil, POST /books -> create new-book addition, final button icon -> DELETE -> destroy scissors and irreversible ash. Tiny red X crossed scissors beside first three verbs indicates they are NOT deletion. Last row code plaque button_to ... method: :delete, green check by DELETE. Do not show full application code. Exact labels GET, show, PATCH, update, POST /books, create, button_to ... method: :delete, DELETE, destroy.
```

最終原画: `/Users/ogasawarayuki/.codex/generated_images/01a24945-b794-7723-8417-c3f5d87b9059/exec-e8934b4b-f701-4725-a0d8-a47aa168e771.png`。

判定: 採用。GET/show、PATCH/update、POST /books/create、button_to の method: :delete と DELETE/destroy を確認。コードは本文と同様に省略表記。

### d-required-2

内容の正本: `src/packs/rails/tablets.ts` の同ID。

初回画像入力: なし（共通画風の目視参照のみ）。

初回プロンプト:

```text
Use case: scientific-educational. Create ONE standalone educational illustration for ROAD OF ENGINEER, landscape 8:5 target 960x600, opaque RGB PNG. Fine cute SFC-era 16-bit JRPG pixel art, crisp detailed pixel clusters and stone textures, top-left lighting, large legible monospaced exact code labels, generous spacing. One ancient stone tablet fills almost entire frame. No Japanese, invented writing, decorative runes, title, logo, watermark, UI frame, long prose. Use ONLY labels explicitly listed below and numerical IDs, arrow and mathematical symbols. Book titles if needed must be fantasy titles. Reference image is ONLY a stone material, color, composition and pixel-art style reference; ignore ALL reference code, URLs and labels. Content is Ruby on Rails, never Laravel/PHP/Eloquent/Blade/artisan/store/Route::. Do not add villagers URLs, concrete villager IDs, puzzle answers or facts beyond subject. No return arrows from deleted rows, deletion is irreversible. Purple-grey chipped ancient stone, carved border, dark violet crypt background, tiny amethyst corner crystals, luminous lavender and pale cyan etched diagram. Two distinct book rows, same book title represented by identical book icons, DIFFERENT key IDs represented by different shaped keys. Upper green check: magnifier compares receipt key and selected matching row key then scissors remove that one row, other row protected by shield. Lower red X: matching shared title selects BOTH rows, both dissolve in ash. No names or concrete IDs. Exact labels: id, title.
```

最終原画: `/Users/ogasawarayuki/.codex/generated_images/01a24945-b794-7723-8417-c3f5d87b9059/exec-d9ccbb22-82b5-4d6d-86f7-276d38e15eba.png`。

判定: 採用。idで1行だけ選ぶ場合と共通titleで2行が対象になる場合を区別。具体的な村人例なし。

### d-detail-2-a

内容の正本: `src/packs/rails/tablets.ts` の同ID。

初回画像入力: `public/lessons/laravel/d-detail-2-a-960x600.png`、スタイル参照のみ。

初回プロンプト:

```text
Use case: scientific-educational. Create ONE standalone educational illustration for a fantasy RPG, landscape 8:5 target 960x600, opaque RGB PNG. Fine cute SFC-era 16-bit JRPG pixel art, crisp detailed pixel clusters and stone textures, top-left lighting, large legible monospaced exact code labels, generous spacing. One ancient stone tablet fills almost entire frame. Absolutely no title or heading text, no branding, no game name, no programming language name heading. No Japanese, invented writing, decorative runes, title, logo, watermark, UI frame, long prose. Use ONLY labels explicitly listed below and numerical IDs, arrow and mathematical symbols. Book titles if needed must be fantasy titles. Reference image is ONLY a stone material, color, composition and pixel-art style reference; ignore ALL reference code, URLs and labels. Content is Ruby on Rails, never Laravel/PHP/Eloquent/Blade/artisan/store/Route::. Do not add villagers URLs, concrete villager IDs, puzzle answers or facts beyond subject. No return arrows from deleted rows, deletion is irreversible. Purple-grey chipped ancient stone, carved border, dark violet crypt background, tiny amethyst corner crystals, luminous lavender and pale cyan etched diagram. Three horizontal before/after scenarios on ONE stone, books rows11,12,13,12 and13 share same book title icon. Top green check Book.find(12).destroy removes12 ONLY ->11,13 remain. Middle warning Book.where(title: ...).destroy_all removes12 AND13 ->11 remains. Bottom warning Book.destroy_all removes ALL ->empty table. Ensure three result tables match stated IDs. Exact labels: books, id, Book.find(12).destroy, Book.where(title: ...).destroy_all, Book.destroy_all, 11,12,13. Avoid additional code.
```

最終原画: `/Users/ogasawarayuki/.codex/generated_images/01a24945-b794-7723-8417-c3f5d87b9059/exec-b797d00b-18f9-4133-9b7e-88d62365205e.png`。

判定: 採用。find(12).destroy後は11/13、題名条件のdestroy_all後は11、条件なしは空。コードは図用の改行・省略表記。

### d-detail-2-b

内容の正本: `src/packs/rails/tablets.ts` の同ID。

初回画像入力: `public/lessons/laravel/d-detail-2-b-960x600.png`、スタイル参照のみ。

初回プロンプト:

```text
Use case: scientific-educational. Create ONE standalone educational illustration for a fantasy RPG, landscape 8:5 target 960x600, opaque RGB PNG. Fine cute SFC-era 16-bit JRPG pixel art, crisp detailed pixel clusters and stone textures, top-left lighting, large legible monospaced exact code labels, generous spacing. One ancient stone tablet fills almost entire frame. Absolutely no title or heading text, no branding, no game name, no programming language name heading. No Japanese, invented writing, decorative runes, title, logo, watermark, UI frame, long prose. Use ONLY labels explicitly listed below and numerical IDs, arrow and mathematical symbols. Book titles if needed must be fantasy titles. Reference image is ONLY a stone material, color, composition and pixel-art style reference; ignore ALL reference code, URLs and labels. Content is Ruby on Rails, never Laravel/PHP/Eloquent/Blade/artisan/store/Route::. Do not add villagers URLs, concrete villager IDs, puzzle answers or facts beyond subject. No return arrows from deleted rows, deletion is irreversible. Purple-grey chipped ancient stone, carved border, dark violet crypt background, tiny amethyst corner crystals, luminous lavender and pale cyan etched diagram. Three horizontal misconceptions: top red X two same-title book icons treated as same row, green check two same-title records stay distinct under two different shaped key IDs. Middle red X scissors target13 despite receipt12, green check magnifier verifies12 with receipt12 and shield protects13. Bottom red X Book.destroy_all empties all rows, green check magnifier verifies one anonymous key before action, full table awaits. IDs12 and13 ONLY middle row. Exact labels: id, title, Book.destroy_all,12,13.
```

初稿原画・編集入力: `/Users/ogasawarayuki/.codex/generated_images/01a24945-b794-7723-8417-c3f5d87b9059/exec-f821ca25-bcaf-45e0-8474-de6120341394.png`。

局所編集プロンプト:

```text
Edit only the middle-left WRONG red-X table. Its only numeric row currently reads 12 beside scissors. Change that one row ID to 13, so this is deleting the row that should be kept. Keep middle-right correct magnifier ID12 and shield ID13 exactly. Keep all other content, pixel art, composition and labels unchanged. Output one opaque image.
```

最終原画: `/Users/ogasawarayuki/.codex/generated_images/01a24945-b794-7723-8417-c3f5d87b9059/exec-c7d32373-726b-4c8e-96b8-005253b37e92.png`。

判定: 採用。誤って残すべき13を消す側と、12を照合して13を守る側を確認。初稿の誤IDを局所修正。

### d-required-3

内容の正本: `src/packs/rails/tablets.ts` の同ID。

初回画像入力: `public/lessons/laravel/d-required-3-960x600.png`、スタイル参照のみ。

初回プロンプト:

```text
Use case: scientific-educational. Create ONE standalone educational illustration for a fantasy RPG, landscape 8:5 target 960x600, opaque RGB PNG. Fine cute SFC-era 16-bit JRPG pixel art, crisp detailed pixel clusters and stone textures, top-left lighting, large legible monospaced exact code labels, generous spacing. One ancient stone tablet fills almost entire frame. Absolutely no title or heading text, no branding, no game name, no programming language name heading. No Japanese, invented writing, decorative runes, title, logo, watermark, UI frame, long prose. Use ONLY labels explicitly listed below and numerical IDs, arrow and mathematical symbols. Book titles if needed must be fantasy titles. Reference image is ONLY a stone material, color, composition and pixel-art style reference; ignore ALL reference code, URLs and labels. Content is Ruby on Rails, never Laravel/PHP/Eloquent/Blade/artisan/store/Route::. Do not add villagers URLs, concrete villager IDs, puzzle answers or facts beyond subject. No return arrows from deleted rows, deletion is irreversible. Purple-grey chipped ancient stone, carved border, dark violet crypt background, tiny amethyst corner crystals, luminous lavender and pale cyan etched diagram. One connected flow: params[:id] key -> find one book card -> destroy scissors turns that one card to ash -> DB contains surviving blank rows -> redirect_to screen SAME surviving blank rows. Tiny crossed undo arrow beside redirect_to means navigation cannot restore. No concrete IDs. Exact labels: params[:id], find, destroy, DB, redirect_to.
```

最終原画: `/Users/ogasawarayuki/.codex/generated_images/01a24945-b794-7723-8417-c3f5d87b9059/exec-135e3064-e0ab-4c42-b90e-f93dddf9fd2a.png`。

判定: 採用。params[:id] → find → destroy → DB → redirect_to、1件のみの灰化と取消不可を確認。

### d-detail-3-a

内容の正本: `src/packs/rails/tablets.ts` の同ID。

初回画像入力: `public/lessons/laravel/d-detail-3-a-960x600.png`、スタイル参照のみ。

初回プロンプト:

```text
Use case: scientific-educational. Create ONE standalone educational illustration for ROAD OF ENGINEER, landscape 8:5 target 960x600, opaque RGB PNG. Fine cute SFC-era 16-bit JRPG pixel art, crisp detailed pixel clusters and stone textures, top-left lighting, large legible monospaced exact code labels, generous spacing. One ancient stone tablet fills almost entire frame. No Japanese, invented writing, decorative runes, title, logo, watermark, UI frame, long prose. Use ONLY labels explicitly listed below and numerical IDs, arrow and mathematical symbols. Book titles if needed must be fantasy titles. Reference image is ONLY a stone material, color, composition and pixel-art style reference; ignore ALL reference code, URLs and labels. Content is Ruby on Rails, never Laravel/PHP/Eloquent/Blade/artisan/store/Route::. Do not add villagers URLs, concrete villager IDs, puzzle answers or facts beyond subject. No return arrows from deleted rows, deletion is irreversible. Purple-grey chipped ancient stone, carved border, dark violet crypt background, tiny amethyst corner crystals, luminous lavender and pale cyan etched diagram. One connected snake flow. Top-left DELETE /books/12 -> Book.find(params[:id]) single card12 -> @book.destroy scissors and12 ash. Arrow DOWN to bottom-right DB table with ONLY11 and13. Arrow LEFT to screen with SAME11 and13, labeled redirect_to books_path, status: :see_other (split code naturally into TWO lines if necessary, exact punctuation). No3-row table anywhere. Redirect only moves to screen after deletion. Exact labels: DELETE /books/12, Book.find(params[:id]), @book.destroy, redirect_to books_path,, status: :see_other, DB,11,12,13.
```

最終原画: `/Users/ogasawarayuki/.codex/generated_images/01a24945-b794-7723-8417-c3f5d87b9059/exec-c6f3585a-ea32-45a8-a29b-b5ec93a4f055.png`。

判定: 採用。DELETE /books/12、Book.find(params[:id])、@book.destroy、redirect_to books_path, status: :see_other。DB/画面とも11/13の2行。

### d-detail-3-b

内容の正本: `src/packs/rails/tablets.ts` の同ID。

初回画像入力: `public/lessons/laravel/d-detail-3-b-960x600.png`、スタイル参照のみ。

初回プロンプト:

```text
Use case: scientific-educational. Create ONE standalone educational illustration for ROAD OF ENGINEER, landscape 8:5 target 960x600, opaque RGB PNG. Fine cute SFC-era 16-bit JRPG pixel art, crisp detailed pixel clusters and stone textures, top-left lighting, large legible monospaced exact code labels, generous spacing. One ancient stone tablet fills almost entire frame. No Japanese, invented writing, decorative runes, title, logo, watermark, UI frame, long prose. Use ONLY labels explicitly listed below and numerical IDs, arrow and mathematical symbols. Book titles if needed must be fantasy titles. Reference image is ONLY a stone material, color, composition and pixel-art style reference; ignore ALL reference code, URLs and labels. Content is Ruby on Rails, never Laravel/PHP/Eloquent/Blade/artisan/store/Route::. Do not add villagers URLs, concrete villager IDs, puzzle answers or facts beyond subject. No return arrows from deleted rows, deletion is irreversible. Purple-grey chipped ancient stone, carved border, dark violet crypt background, tiny amethyst corner crystals, luminous lavender and pale cyan etched diagram. Three horizontal comparisons. Top red X redirect_to restores grey ghost book, green check redirect_to screen containing one surviving solid book with ash OUTSIDE screen and crossed undo symbol. Middle red X one target deletes two same-title books12 and13; green check target12 removes ONLY12,13 remains. Bottom red X receipt key and request key differ, green check matching key pair under magnifier. No names. Exact labels: redirect_to, id,12,13. Digits ONLY middle row.
```

初稿原画・編集入力: `/Users/ogasawarayuki/.codex/generated_images/01a24945-b794-7723-8417-c3f5d87b9059/exec-6eb47ab2-d892-4e48-8bb5-d8aebeeb57ac.png`。

局所編集プロンプト:

```text
Edit ONLY the two malformed ID labels in the middle horizontal band. On the tag below middle-left book change 'id,12' to '12'. On the middle-right label before arrow change 'id,12' to '12'. Keep13 tags, all other content, composition, pixel art and labels unchanged. Do not add or remove books or arrows. Output one opaque image.
```

最終原画: `/Users/ogasawarayuki/.codex/generated_images/01a24945-b794-7723-8417-c3f5d87b9059/exec-067018dd-d757-46fb-930d-a4ec00401d8b.png`。

判定: 採用。redirect_toは復元しない、同題でも削除は1件、キー照合を確認。初稿の不要なカンマを修正。

### d-required-4

内容の正本: `src/packs/rails/tablets.ts` の同ID。

初回画像入力: `public/lessons/laravel/d-required-4-960x600.png`、スタイル参照のみ。

初回プロンプト:

```text
Use case: scientific-educational. Create ONE standalone educational illustration for ROAD OF ENGINEER, landscape 8:5 target 960x600, opaque RGB PNG. Fine cute SFC-era 16-bit JRPG pixel art, crisp detailed pixel clusters and stone textures, top-left lighting, large legible monospaced exact code labels, generous spacing. One ancient stone tablet fills almost entire frame. No Japanese, invented writing, decorative runes, title, logo, watermark, UI frame, long prose. Use ONLY labels explicitly listed below and numerical IDs, arrow and mathematical symbols. Book titles if needed must be fantasy titles. Reference image is ONLY a stone material, color, composition and pixel-art style reference; ignore ALL reference code, URLs and labels. Content is Ruby on Rails, never Laravel/PHP/Eloquent/Blade/artisan/store/Route::. Do not add villagers URLs, concrete villager IDs, puzzle answers or facts beyond subject. No return arrows from deleted rows, deletion is irreversible. Purple-grey chipped ancient stone, carved border, dark violet crypt background, tiny amethyst corner crystals, luminous lavender and pale cyan etched diagram. Three spacious horizontal vignettes. Top eye reads a book table, full DB unchanged. Middle filtered display shows fewer book icons but connected DB still has all original rows, green check illustrates display filtering does not delete. Bottom magnifier confirms one target, DELETE envelope -> server box scissors -> DB with only selected row removed. Exact labels: Read, DB, DELETE.
```

初稿原画・編集入力: `/Users/ogasawarayuki/.codex/generated_images/01a24945-b794-7723-8417-c3f5d87b9059/exec-94e1ff25-6708-474e-ba97-a35321f2f2a6.png`。

局所編集プロンプト:

```text
Edit ONLY the red X at far left of bottom horizontal band. Replace that red X with a GREEN CHECK mark because verifying a target then DELETE through server removes one row correctly. The bottom scenario is correct, so must be marked green. Preserve all diagrams, labels, arrows, books, DBs and stone artwork exactly; no other changes. One opaque PNG.
```

最終原画: `/Users/ogasawarayuki/.codex/generated_images/01a24945-b794-7723-8417-c3f5d87b9059/exec-1e234260-308a-4555-8372-4dc3815ed095.png`。

判定: 採用。Readと表示絞り込みはDB3件を保持。サーバーDELETEだけ1件減少。正しい削除手順の誤った赤×を緑チェックへ修正。

### d-detail-4-a

内容の正本: `src/packs/rails/tablets.ts` の同ID。

初回画像入力: `public/lessons/laravel/d-detail-4-a-960x600.png`、スタイル参照のみ。

初回プロンプト:

```text
Use case: scientific-educational. Create ONE standalone educational illustration for ROAD OF ENGINEER, landscape 8:5 target 960x600, opaque RGB PNG. Fine cute SFC-era 16-bit JRPG pixel art, crisp detailed pixel clusters and stone textures, top-left lighting, large legible monospaced exact code labels, generous spacing. One ancient stone tablet fills almost entire frame. No Japanese, invented writing, decorative runes, title, logo, watermark, UI frame, long prose. Use ONLY labels explicitly listed below and numerical IDs, arrow and mathematical symbols. Book titles if needed must be fantasy titles. Reference image is ONLY a stone material, color, composition and pixel-art style reference; ignore ALL reference code, URLs and labels. Content is Ruby on Rails, never Laravel/PHP/Eloquent/Blade/artisan/store/Route::. Do not add villagers URLs, concrete villager IDs, puzzle answers or facts beyond subject. No return arrows from deleted rows, deletion is irreversible. Purple-grey chipped ancient stone, carved border, dark violet crypt background, tiny amethyst corner crystals, luminous lavender and pale cyan etched diagram. Read-verify-delete sequence. Upper-left Book.find(12) eye displays record12 and calendar icon, receipt beside magnifier matches12 and book title icon/calendar. Connected DB upper-right still has11,12,13, none removed. Downward arrow to DELETE /books/12 scissors, then final table11,13 only. Eye on final surviving table. Exact labels: Book.find(12), DB, DELETE /books/12, books, id,11,12,13. No invented calendar dates.
```

初稿原画・編集入力: `/Users/ogasawarayuki/.codex/generated_images/01a24945-b794-7723-8417-c3f5d87b9059/exec-ee705aab-14a6-452c-87d1-11db5d725991.png`。

局所編集プロンプト:

```text
Edit ONLY the top-left code plaque. It wrongly says Book:find(12) with a colon. Replace its text with EXACT Ruby code Book.find(12) with a single PERIOD (dot) between Book and find. Spelling B-o-o-k dot f-i-n-d left-parenthesis 1 2 right-parenthesis. Absolutely preserve every other element, text, table, arrows, colors, stone composition. One opaque PNG.
```

最終原画: `/Users/ogasawarayuki/.codex/generated_images/01a24945-b794-7723-8417-c3f5d87b9059/exec-dff17ef6-d55f-4d6c-9250-ff8c9c8d1981.png`。

判定: 採用。Book.find(12)のドットを修正。Read時11/12/13、DELETE後11/13、カレンダー照合と結果の目視。

### d-detail-4-b

内容の正本: `src/packs/rails/tablets.ts` の同ID。

初回画像入力: `public/lessons/laravel/d-detail-4-b-960x600.png`、スタイル参照のみ。

初回プロンプト:

```text
Use case: scientific-educational. Create ONE standalone educational illustration for ROAD OF ENGINEER, landscape 8:5 target 960x600, opaque RGB PNG. Fine cute SFC-era 16-bit JRPG pixel art, crisp detailed pixel clusters and stone textures, top-left lighting, large legible monospaced exact code labels, generous spacing. One ancient stone tablet fills almost entire frame. No Japanese, invented writing, decorative runes, title, logo, watermark, UI frame, long prose. Use ONLY labels explicitly listed below and numerical IDs, arrow and mathematical symbols. Book titles if needed must be fantasy titles. Reference image is ONLY a stone material, color, composition and pixel-art style reference; ignore ALL reference code, URLs and labels. Content is Ruby on Rails, never Laravel/PHP/Eloquent/Blade/artisan/store/Route::. Do not add villagers URLs, concrete villager IDs, puzzle answers or facts beyond subject. No return arrows from deleted rows, deletion is irreversible. Purple-grey chipped ancient stone, carved border, dark violet crypt background, tiny amethyst corner crystals, luminous lavender and pale cyan etched diagram. Three horizontal misconception comparisons, red X left, green check right. Top left pending turbo_confirm dialog plus already vanished book is WRONG; right pending dialog and FULL DB table unchanged is correct. Middle left chooses upper of two same-title books by list position, red X; right magnifier matches distinct ID keys, green check. Bottom left scissors then ignored result list, red X; right magnifier checks survivors after deletion, green check. Small show eye indicates existing reading action for confirmation, no invented confirmation action. Exact labels: turbo_confirm, DB, id, show.
```

初稿原画・編集入力: `/Users/ogasawarayuki/.codex/generated_images/01a24945-b794-7723-8417-c3f5d87b9059/exec-cc951b24-e207-46e7-a5e7-51c22a1bf376.png`。

局所編集プロンプト:

```text
Edit ONLY the two occurrences of word 'show' inside the TOP-LEFT and TOP-RIGHT turbo_confirm dialog panels: REMOVE those two 'show' text labels entirely, leaving the eye icons and turbo_confirm labels. This prevents implying show is a dedicated confirmation action. Do not replace them with any text. All remaining diagrams, book counts, arrows, labels, table rows, checks, X marks and stone artwork must remain unchanged. One opaque PNG.
```

最終原画: `/Users/ogasawarayuki/.codex/generated_images/01a24945-b794-7723-8417-c3f5d87b9059/exec-67dd098b-0ec0-4deb-9d36-9f355d528a86.png`。

判定: 採用。確認ダイアログ前に削除されない、順番で対象を決めない、残存行確認。turbo_confirmとshowが専用アクションのように見えないようshow表記を除去。

### d-required-5

内容の正本: `src/packs/rails/tablets.ts` の同ID。

初回画像入力: `public/lessons/laravel/d-required-5-960x600.png`、スタイル参照のみ。

初回プロンプト:

```text
Use case: scientific-educational. Create ONE standalone educational illustration for ROAD OF ENGINEER, landscape 8:5 target 960x600, opaque RGB PNG. Fine cute SFC-era 16-bit JRPG pixel art, crisp detailed pixel clusters and stone textures, top-left lighting, large legible monospaced exact code labels, generous spacing. One ancient stone tablet fills almost entire frame. No Japanese, invented writing, decorative runes, title, logo, watermark, UI frame, long prose. Use ONLY labels explicitly listed below and numerical IDs, arrow and mathematical symbols. Book titles if needed must be fantasy titles. Reference image is ONLY a stone material, color, composition and pixel-art style reference; ignore ALL reference code, URLs and labels. Content is Ruby on Rails, never Laravel/PHP/Eloquent/Blade/artisan/store/Route::. Do not add villagers URLs, concrete villager IDs, puzzle answers or facts beyond subject. No return arrows from deleted rows, deletion is irreversible. Purple-grey chipped ancient stone, carved border, dark violet crypt background, tiny amethyst corner crystals, luminous lavender and pale cyan etched diagram. One clear three-stage flow: magnifier compares anonymous book record/receipt and key id -> find one card -> destroy scissors erase only selected card to ash -> eye checks table showing every other anonymous book row intact, green check by survivors. Exact labels: id, find, destroy. No concrete IDs or names.
```

最終原画: `/Users/ogasawarayuki/.codex/generated_images/01a24945-b794-7723-8417-c3f5d87b9059/exec-aa406fb4-d31b-4005-9206-1ba984bbe7b4.png`。

判定: 採用。照合 → find → destroy → 残存行確認。汎用キーと本の図のみ。

### d-detail-5-a

内容の正本: `src/packs/rails/tablets.ts` の同ID。

初回画像入力: `public/lessons/laravel/d-detail-5-a-960x600.png`、スタイル参照のみ。

初回プロンプト:

```text
Use case: scientific-educational. Create ONE standalone educational illustration for ROAD OF ENGINEER, landscape 8:5 target 960x600, opaque RGB PNG. Fine cute SFC-era 16-bit JRPG pixel art, crisp detailed pixel clusters and stone textures, top-left lighting, large legible monospaced exact code labels, generous spacing. One ancient stone tablet fills almost entire frame. No Japanese, invented writing, decorative runes, title, logo, watermark, UI frame, long prose. Use ONLY labels explicitly listed below and numerical IDs, arrow and mathematical symbols. Book titles if needed must be fantasy titles. Reference image is ONLY a stone material, color, composition and pixel-art style reference; ignore ALL reference code, URLs and labels. Content is Ruby on Rails, never Laravel/PHP/Eloquent/Blade/artisan/store/Route::. Do not add villagers URLs, concrete villager IDs, puzzle answers or facts beyond subject. No return arrows from deleted rows, deletion is irreversible. Purple-grey chipped ancient stone, carved border, dark violet crypt background, tiny amethyst corner crystals, luminous lavender and pale cyan etched diagram. Two spacious paths. Main path initial books table IDs11,12,13 -> Book.find(12) -> book.destroy scissors removes12 -> final table11,13 only. Show 3 -> 2 row count clearly. Lower smaller path find missing12 -> RecordNotFound ->404; intact two-row table11,13 with shield, no deletion. Exact labels: books, id, Book.find(12), book.destroy, RecordNotFound,404,11,12,13,3,2. Missing path has no card12 to delete.
```

最終原画: `/Users/ogasawarayuki/.codex/generated_images/01a24945-b794-7723-8417-c3f5d87b9059/exec-72d018b3-9dce-403b-905e-4564be9edd56.png`。

判定: 採用。11/12/13から12だけ消し3→2。存在しない12はRecordNotFound→404、11/13は保持。

### d-detail-5-b

内容の正本: `src/packs/rails/tablets.ts` の同ID。

初回画像入力: `public/lessons/laravel/d-detail-5-b-960x600.png`、スタイル参照のみ。

初回プロンプト:

```text
Use case: scientific-educational. Create ONE standalone educational illustration for ROAD OF ENGINEER, landscape 8:5 target 960x600, opaque RGB PNG. Fine cute SFC-era 16-bit JRPG pixel art, crisp detailed pixel clusters and stone textures, top-left lighting, large legible monospaced exact code labels, generous spacing. One ancient stone tablet fills almost entire frame. No Japanese, invented writing, decorative runes, title, logo, watermark, UI frame, long prose. Use ONLY labels explicitly listed below and numerical IDs, arrow and mathematical symbols. Book titles if needed must be fantasy titles. Reference image is ONLY a stone material, color, composition and pixel-art style reference; ignore ALL reference code, URLs and labels. Content is Ruby on Rails, never Laravel/PHP/Eloquent/Blade/artisan/store/Route::. Do not add villagers URLs, concrete villager IDs, puzzle answers or facts beyond subject. No return arrows from deleted rows, deletion is irreversible. Purple-grey chipped ancient stone, carved border, dark violet crypt background, tiny amethyst corner crystals, luminous lavender and pale cyan etched diagram. Three outcome inspections. Top warning selected target key still in result table -> scissors not executed crossed-out icon. Middle warning protected keep-key absent while delete-target key remains, red X key mismatch. Bottom warning Book.destroy_all -> empty result table, red X. Separate prominent magnifier and receipt BEFORE scissors icon at bottom reminds pre-deletion verification. Anonymous different shaped keys, no concrete IDs or book names. Exact labels: id, Book.destroy_all.
```

初稿原画・編集入力: `/Users/ogasawarayuki/.codex/generated_images/01a24945-b794-7723-8417-c3f5d87b9059/exec-dc832afb-e516-45f9-86a4-062cb6f06ca9.png`。

局所編集プロンプト:

```text
Edit ONLY the MIDDLE horizontal warning row, final result table at RIGHT. Currently both red and green book rows remain. Remove the GREEN book row entirely from that RIGHT result table, leaving ONLY the RED book row. This illustrates the WRONG outcome where a protected book was deleted and intended red target still remains. The LEFT input table in this middle row must retain BOTH red and green books. Preserve all other rows and labels, no changes outside this one result table. One opaque PNG.
```

最終原画: `/Users/ogasawarayuki/.codex/generated_images/01a24945-b794-7723-8417-c3f5d87b9059/exec-f8824b6b-5ac2-4e33-b549-ca1f5b85459b.png`。

判定: 採用。未実行・対象違い・全削除の3つの結果。対象違いの結果表を修正し、残すべき緑本の消失と赤対象の残存を明示。

### undersea-review-basics-ui

内容の正本: `src/packs/rails/tablets.ts` の同ID。

初回画像入力: `public/lessons/laravel/undersea-review-basics-ui-960x600.png`、スタイル参照のみ。

初回プロンプト:

```text
Use case: scientific-educational. Create ONE standalone educational illustration for ROAD OF ENGINEER, landscape 8:5 target 960x600, opaque RGB PNG. Fine cute SFC-era 16-bit JRPG pixel art, crisp detailed pixel clusters and stone textures, top-left lighting, large legible monospaced exact code labels, generous spacing. One ancient stone tablet fills almost entire frame. No Japanese, invented writing, decorative runes, title, logo, watermark, UI frame, long prose. Use ONLY labels explicitly listed below and numerical IDs, arrow and mathematical symbols. Book titles if needed must be fantasy titles. Reference image is ONLY a stone material, color, composition and pixel-art style reference; ignore ALL reference code, URLs and labels. Content is Ruby on Rails, never Laravel/PHP/Eloquent/Blade/artisan/store/Route::. Do not add villagers URLs, concrete villager IDs, puzzle answers or facts beyond subject. No return arrows from deleted rows, deletion is irreversible. Blue-grey chipped ancient stone, dark deep teal underwater background, sparse seaweed and bubbles at edges, luminous cyan etched diagram. Component hierarchy inside a screen. Parent box above React child and Vue child. Downward props arrows to both children. In parent a React useState meter and Vue ref meter represent LOCAL owner state; children have NO pencil on props. Upward child->parent arrows: React callback, Vue emit. In parent meter changes -> refreshed screen icon. Exact labels: React, Vue, props, useState, ref, callback, emit. Make arrow directions unambiguous and state ownership clear.
```

最終原画: `/Users/ogasawarayuki/.codex/generated_images/01a24945-b794-7723-8417-c3f5d87b9059/exec-69618d02-78db-401c-8744-b0a7cc026619.png`。

判定: 採用。props下向き、callback/emit上向き、親のuseState/refと画面再描画。子のprops書換えなし。

### undersea-review-basics-server

内容の正本: `src/packs/rails/tablets.ts` の同ID。

初回画像入力: `public/lessons/laravel/undersea-review-basics-server-960x600.png`、スタイル参照のみ。

初回プロンプト:

```text
Use case: scientific-educational. Create ONE standalone educational illustration for ROAD OF ENGINEER, landscape 8:5 target 960x600, opaque RGB PNG. Fine cute SFC-era 16-bit JRPG pixel art, crisp detailed pixel clusters and stone textures, top-left lighting, large legible monospaced exact code labels, generous spacing. One ancient stone tablet fills almost entire frame. No Japanese, invented writing, decorative runes, title, logo, watermark, UI frame, long prose. Use ONLY labels explicitly listed below and numerical IDs, arrow and mathematical symbols. Book titles if needed must be fantasy titles. Reference image is ONLY a stone material, color, composition and pixel-art style reference; ignore ALL reference code, URLs and labels. Content is Ruby on Rails, never Laravel/PHP/Eloquent/Blade/artisan/store/Route::. Do not add unlisted villagers URLs, concrete villager IDs, puzzle answers or facts beyond subject. Generic villagers URLs are permitted ONLY when explicitly whitelisted in the subject; never use concrete villager IDs. No return arrows from deleted rows, deletion is irreversible. Blue-grey chipped ancient stone, dark deep teal underwater background, sparse seaweed and bubbles at edges, luminous cyan etched diagram. Rails request and MVC. Envelope labeled URL + HTTP -> config/routes.rb signpost -> Controller clerk. Controller requests Model (Active Record) librarian above-right, Model returns data using distinct reverse arrow. Controller then sends data to View (ERB) screen below-right. Generic BOOK icons/data only, no concrete URLs or villager names. Clear routing by URL and method. Exact labels: URL + HTTP, config/routes.rb, Controller, Model, Active Record, View, ERB.
```

最終原画: `/Users/ogasawarayuki/.codex/generated_images/01a24945-b794-7723-8417-c3f5d87b9059/exec-439614ea-57f1-4322-9f07-2fa1ffa011a5.png`。

判定: 採用。URL + HTTP → config/routes.rb → Controller、Model/Active Recordとの往復、View/ERBへの出力。Laravel固有語なし。

### undersea-review-read

内容の正本: `src/packs/rails/tablets.ts` の同ID。

初回画像入力: `public/lessons/laravel/undersea-review-read-960x600.png`、スタイル参照のみ。

初回プロンプト:

```text
Use case: scientific-educational. Create ONE standalone educational illustration for ROAD OF ENGINEER, landscape 8:5 target 960x600, opaque RGB PNG. Fine cute SFC-era 16-bit JRPG pixel art, crisp detailed pixel clusters and stone textures, top-left lighting, large legible monospaced exact code labels, generous spacing. One ancient stone tablet fills almost entire frame. No Japanese, invented writing, decorative runes, title, logo, watermark, UI frame, long prose. Use ONLY labels explicitly listed below and numerical IDs, arrow and mathematical symbols. Book titles if needed must be fantasy titles. Reference image is ONLY a stone material, color, composition and pixel-art style reference; ignore ALL reference code, URLs and labels. Content is Ruby on Rails, never Laravel/PHP/Eloquent/Blade/artisan/store/Route::. Do not add unlisted villagers URLs, concrete villager IDs, puzzle answers or facts beyond subject. Generic villagers URLs are permitted ONLY when explicitly whitelisted in the subject; never use concrete villager IDs. No return arrows from deleted rows, deletion is irreversible. Blue-grey chipped ancient stone, dark deep teal underwater background, sparse seaweed and bubbles at edges, luminous cyan etched diagram. Two separate horizontal paths. GET /villagers -> index -> reading eye beside FULL anonymous three-row table. GET /villagers/:id -> show -> one card is magnified from SAME full three-row table, no change. No concrete IDs or names. Bottom compact labels where beside several cards; first / find_by beside one card; find ->404 at missing empty card outline. Exact labels: GET /villagers, index, GET /villagers/:id, show, where, first, find_by, find,404. No concrete villagers URL or quiz answers.
```

初稿原画・編集入力: `/Users/ogasawarayuki/.codex/generated_images/01a24945-b794-7723-8417-c3f5d87b9059/exec-ca22477e-c929-4e4c-a869-b1f022c37e5a.png`。

局所編集プロンプト:

```text
Edit this same illustration preserving all art, composition, URLs, arrows, tables and labels except: (1) replace the 1,2,3 numeric ID cells in BOTH large tables with three differently shaped key ICONS, in identical order in both tables, so anonymous IDs are used. No digits in either large table, no new names. (2) bottom-right plaque reads 'find,404'; replace it with 'find → 404', using an arrow, NOT a comma. Keep404 digits only in this plaque. All other labels including GET /villagers and GET /villagers/:id unchanged. One opaque PNG.
```

最終原画: `/Users/ogasawarayuki/.codex/generated_images/01a24945-b794-7723-8417-c3f5d87b9059/exec-b7069e0b-e2b8-4ac7-a0ab-87882579085f.png`。

判定: 採用。本文どおり汎用のGET /villagersとGET /villagers/:id。具体IDは鍵アイコンに置換。index/showとも全3行保持。where複数、first/find_by単数、find→404。

### undersea-review-create

内容の正本: `src/packs/rails/tablets.ts` の同ID。

初回画像入力: `public/lessons/laravel/undersea-review-create-960x600.png`、スタイル参照のみ。

初回プロンプト:

```text
Use case: scientific-educational. Create ONE standalone educational illustration for ROAD OF ENGINEER, landscape 8:5 target 960x600, opaque RGB PNG. Fine cute SFC-era 16-bit JRPG pixel art, crisp detailed pixel clusters and stone textures, top-left lighting, large legible monospaced exact code labels, generous spacing. One ancient stone tablet fills almost entire frame. No Japanese, invented writing, decorative runes, title, logo, watermark, UI frame, long prose. Use ONLY labels explicitly listed below and numerical IDs, arrow and mathematical symbols. Book titles if needed must be fantasy titles. Reference image is ONLY a stone material, color, composition and pixel-art style reference; ignore ALL reference code, URLs and labels. Content is Ruby on Rails, never Laravel/PHP/Eloquent/Blade/artisan/store/Route::. Do not add unlisted villagers URLs, concrete villager IDs, puzzle answers or facts beyond subject. Generic villagers URLs are permitted ONLY when explicitly whitelisted in the subject; never use concrete villager IDs. No return arrows from deleted rows, deletion is irreversible. Blue-grey chipped ancient stone, dark deep teal underwater background, sparse seaweed and bubbles at edges, luminous cyan etched diagram. Upper new empty form beside unchanged three-row book DB. Lower POST -> create -> permit -> validation gem gate -> Book.new card -> save -> DB now FOUR rows with new fourth highlighted green. Need not depict precise runtime order of new and validation: place validation gate directly BEFORE save to be technically accurate. Better exact flow POST -> create/permit -> Book.new -> validation gate -> save ->4rows. Small Book.new alone card linked to unchanged3row DB through blocked arrow. Invalid gate return toward form, no insertion. Exact labels: new, POST, create, permit, Book.new, save, DB. Anonymous book icons, no names or concrete URLs.
```

初稿原画・編集入力: `/Users/ogasawarayuki/.codex/generated_images/01a24945-b794-7723-8417-c3f5d87b9059/exec-5d783bc6-b1eb-4c39-befd-ea88655b09ec.png`。

局所編集プロンプト:

```text
Edit ONLY the blank form paper at TOP LEFT. Add the short label 'new' above its blank input fields, centered on that paper. Keep all other diagrams, code labels, tables, row counts, arrows, Books and stone textures exactly unchanged. One opaque PNG.
```

最終原画: `/Users/ogasawarayuki/.codex/generated_images/01a24945-b794-7723-8417-c3f5d87b9059/exec-143624c2-6f69-4167-b162-54973b73023f.png`。

判定: 採用。new/Book.newだけでは保存されずDB3行。POST/create/permit、Book.new、validation、saveの先だけ4行。失敗はフォームへ戻る。

### undersea-review-update

内容の正本: `src/packs/rails/tablets.ts` の同ID。

初回画像入力: `public/lessons/laravel/undersea-review-update-960x600.png`、スタイル参照のみ。

初回プロンプト:

```text
Use case: scientific-educational. Create ONE standalone educational illustration for a fantasy RPG, landscape 8:5 target 960x600, opaque RGB PNG. Fine cute SFC-era 16-bit JRPG pixel art, crisp detailed pixel clusters and stone textures, top-left lighting, large legible monospaced exact code labels, generous spacing. One ancient stone tablet fills almost entire frame. Absolutely no title or heading text, no branding, no game name, no programming language name heading. No Japanese, invented writing, decorative runes, title, logo, watermark, UI frame, long prose. Use ONLY labels explicitly listed below and numerical IDs, arrow and mathematical symbols. Book titles if needed must be fantasy titles. Reference image is ONLY a stone material, color, composition and pixel-art style reference; ignore ALL reference code, URLs and labels. Content is Ruby on Rails, never Laravel/PHP/Eloquent/Blade/artisan/store/Route::. Do not add villagers URLs, concrete villager IDs, puzzle answers or facts beyond subject. No return arrows from deleted rows, deletion is irreversible. Blue-grey chipped ancient stone, dark deep teal underwater background, sparse seaweed and bubbles at edges, luminous cyan etched diagram. Upper edit form existing values beside full unchanged3row DB. Lower PATCH / PUT -> find one book by key -> update -> validation gem ->3row DB, only target row VALUE changes color, all3 ID keys retained. Small red X warning update_all has no condition and all3 row VALUES change. No concrete URLs or named villagers. Exact labels: edit, PATCH / PUT, find, update, update_all, id, DB. No row additions or deletions.
```

最終原画: `/Users/ogasawarayuki/.codex/generated_images/01a24945-b794-7723-8417-c3f5d87b9059/exec-04fbd1b1-b18c-4a30-860c-101fae6bdf92.png`。

判定: 採用。editではDB3行不変、PATCH/PUT→find→updateで1行の値だけ変更し3行維持、条件なしupdate_allは全行更新。

### undersea-review-delete

内容の正本: `src/packs/rails/tablets.ts` の同ID。

初回画像入力: `public/lessons/laravel/undersea-review-delete-960x600.png`、スタイル参照のみ。

初回プロンプト:

```text
Use case: scientific-educational. Create ONE standalone educational illustration for a fantasy RPG, landscape 8:5 target 960x600, opaque RGB PNG. Fine cute SFC-era 16-bit JRPG pixel art, crisp detailed pixel clusters and stone textures, top-left lighting, large legible monospaced exact code labels, generous spacing. One ancient stone tablet fills almost entire frame. Absolutely no title or heading text, no branding, no game name, no programming language name heading. No Japanese, invented writing, decorative runes, title, logo, watermark, UI frame, long prose. Use ONLY labels explicitly listed below and numerical IDs, arrow and mathematical symbols. Book titles if needed must be fantasy titles. Reference image is ONLY a stone material, color, composition and pixel-art style reference; ignore ALL reference code, URLs and labels. Content is Ruby on Rails, never Laravel/PHP/Eloquent/Blade/artisan/store/Route::. Do not add villagers URLs, concrete villager IDs, puzzle answers or facts beyond subject. No return arrows from deleted rows, deletion is irreversible. Blue-grey chipped ancient stone, dark deep teal underwater background, sparse seaweed and bubbles at edges, luminous cyan etched diagram. Magnifier matches receipt ID key to ONE row in3row anonymous BOOK table; two different keys protect other rows. Confirmation eye alone leaves full table unchanged. Main destroy scissors precisely removes matched row to irretrievable ashes, result table has2 remaining rows with green checks and inspecting eye. No return arrow from ash. No concrete villagers IDs, names, URLs or extra example facts. Exact labels: id, destroy, DB.
```

最終原画: `/Users/ogasawarayuki/.codex/generated_images/01a24945-b794-7723-8417-c3f5d87b9059/exec-c2de1c77-fcc4-40b3-ae86-3c96b1f8ba9a.png`。

判定: 採用。照合した1行だけdestroy。確認時は3行、削除後は2行を目視、灰化からの復元矢印なし。


