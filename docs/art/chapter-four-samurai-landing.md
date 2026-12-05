# 第四章「新大陸上陸」機巧侍ステータス イベント挿絵

制作日: 2026-12-05（JST）。結果: 画像1枚を制作し、組み込み担当へ引き渡す。

## 対象と仕様

機巧侍ステータス（仮）が新大陸の浜辺と街道の境で大地を割ってせり上がる場面。依頼の固有設定と、制作時点の `.agents/skills/game-art/SKILL.md`、`docs/art-direction.md`、`docs/production/uses/backgrounds.md`、`docs/production/templates/record.md` を使用した。`src/quests/chapterScenes.ts` の既存場面も読み取りで確認した。

## 参照画像

実際に生成入力へ渡した画像: `public/prologue/chapter-four/gate-queue.png`。

役割は画風、描き込み密度、陰影、横長比率の参照のみ。城門・道化師・行列などの内容は引き継がない。参照画像は目視し、1086×362px・PNGと実測した。

## 制作方法・成果物

着手時に組み込み `image_gen.imagegen` の存在を確認し、1回使用した。API/CLI課金経路は使用していない。指定した引数は `prompt`、`referenced_image_paths`、`transparent_background:false`。

生成原画: `/Users/ogasawarayuki/.codex/generated_images/01a24578-3156-7082-86ba-d62771571ebe/exec-852774db-60c6-48d3-97e2-85a4047d8c76.png`（2172×724px）。

納品画像: `public/prologue/chapter-four/samurai-landing.png`。sharpで1086×362pxへ50%等比縮小しPNG保存した。生成原画と縦横比は一致。トリミング、文字や物体の描き足しは行っていない。最終画像はRGB・alphaなし、全面不透明。イベント絵のためタイル単位のcrop・anchor登録は行わない。

## 実際の生成プロンプト

```text
Use case: illustration-story. Create ONE original panoramic story event illustration for CodeChronicle, 3:1 landscape, exactly 1086x362 pixels if possible. The supplied image is ONLY a STYLE reference: match its richly detailed crisp SFC-era Japanese fantasy RPG illustration, fine pixel-like stepped shading, inked contours, painterly sky, material textures and density. Replace the entire scene and every character; do NOT copy its city, gate, queue, posters or jester.
New scene: the beach of a newly reached continent, at the transition from sandy shore to an inland dirt road. A terrifying modern mechanical SAMURAI ROBOT, an elite demon-army general, is rising out of a single straight split in the earth. Dominant large central samurai, full helmet visible with margin above crest, massive steel lamellar Japanese armor, angular mechanical joints, dark steel and silver highlights. His helmet's maedate frontal crest is formed unmistakably from the upright RED glowing digits "403", in correct left-to-right order, clearly readable. Small red glowing three-digit codes "403", "404", "200" run along a few armor seams and along his sword SCABBARD, individually readable. There is NO other writing anywhere.
Samurai holds a calm intimidating iaijutsu-ready stance with one hand on hilt and the other holding the scabbard; the katana remains COMPLETELY SHEATHED, no exposed blade. The ground is split in one powerful straight line from near foreground through his feet, lifted slabs of sand and earth on both sides, golden white light and billowing ochre dust rise from the opening. Show the moment he rises with overwhelming strength. Ocean and surf visible on one side, beach merging into road and distant low coastal land on other side, detailed clouded pale sky. Low dramatic camera, distant horizon. Red armor light and warm fissure glow contrast with cool steel and sea; clear readable silhouette, lavish detail consistent with reference, not photorealistic or smooth 3D.
No protagonist is necessary; samurai and split earth are the unmistakable focus. Keep crest, head, hands and sheathed sword entirely within the wide framing. One full-bleed opaque scene, no panels, borders, UI, captions, logos, watermark, pseudo-writing, alphabetic letters, extra symbols or text. ONLY the specified three-digit numerical codes are permitted.
```

## 確認結果と採否

- 生成原画と保存後の最終PNGを目視確認した。
- 参照と納品の寸法・形式はともに1086×362px、PNGで一致した。
- 参照に近い細密な輪郭、段階的な陰影、絵画的な雲と材質表現を確認した。
- 主役は鋼の鎧の機巧侍。前立ての赤い「403」が読み取れ、鎧と鞘に「403」「404」「200」の数字が見える。
- 刀は鞘に納まっており、両手で構える。前立て、兜、手、鞘が画面内に収まる。
- 浜辺と街道、一直線の地割れ、せり上がる地面、裂け目の光、土煙が読める。
- 指定の数字以外の文字、字幕、ロゴ、透かしは目視では見当たらない。
- `npm run check:art`: PASS（295 PNG headers、95 asset references、14 terrain sets、既知警告10件、エラー0件）。
- 指定2ファイルのみを書き込む制約に従い、コード登録・履歴索引の更新・buildによる出力は行っていない。PC/スマホのゲーム内表示確認とbuildは組み込み担当に引き継ぐ。通行・戦闘処理の変更はない。
- commit/pushは行っていない。

受け入れ条件を満たす素材として採用候補を返却する。実画面での最終採用判断は組み込み担当が行う。

## 2026-12-05 追記：右肩火縄砲とボス戦・会話素材

結果: 既存上陸絵1枚の参照編集と、新規7枚を制作した。組み込み image_gen.imagegen を計10回使用（8用途＋顔の装飾修正＋驚きの余白修正）。API/CLI課金経路は使っていない。画像ごとに1回ずつ生成し、1枚1ファイルで納品した。

使用仕様: game-art Skill、imagegen Skill、共通美術基準、dialogue-portraits / map-sprites / combat-art / state-variants、制作履歴ひな形。固有仕様は今回の依頼書を優先。キャラ原本は本ファイル前半の上陸絵。全用途で本人の右肩（正面像では画面左）に火縄砲を装備し、赤い目・鋼の和鎧・403前立て・納刀を共通化した。

### 成果物と実測

| 保存先 | 実寸 | 透過 | 採用確認 |
|---|---|---|---|
| public/prologue/chapter-four/samurai-landing.png | 1086×362 | なし・全面不透明 | 原本構図と海岸・地割れを保ち右肩砲追加 |
| public/sprites/samurai-right.png | 1254×1254 | 実alpha 0〜255 | 右向き全身、右肩砲・足先・納刀を確認 |
| public/sprites/samurai-64.png | 64×64 | 実alpha 0〜255 | 砲身・木銃床・兜が原寸でも識別可能 |
| public/portraits/chapter-four/face-samurai.png | 384×512 | なし・全面不透明 | 暗紺背景、顔と右肩砲を収録 |
| public/portraits/chapter-four/standing-samurai-normal.png | 384×512 | 実alpha 0〜255 | 両手を納刀した刀に添えた基本姿勢 |
| public/portraits/chapter-four/standing-samurai-propose.png | 384×512 | 実alpha 0〜255 | 右肩砲を構え、左手で印を結ぶ決め姿勢 |
| public/portraits/chapter-four/standing-samurai-down.png | 384×512 | 実alpha 0〜255 | 片膝をつき、胸の3段が500へ乱れる |
| public/portraits/chapter-four/standing-samurai-surprised.png | 384×512 | 実alpha 0〜255 | のけぞり・開いた手・丸い赤目、上端余白を修正 |

最終画像はsharpで指定寸法へ等比縮小しPNG保存。上陸絵と顔はremoveAlphaで不透明化、それ以外は生成alphaを保持。トリミング、反転、手描き加筆、背景の色抜きはしていない。原画は上陸絵2172×724、戦闘・マップ1254×1254、肖像・立ち絵1086×1448。原画の生成保存はツール既定の .codex/generated_images 内で、プロジェクトへの書き込みは指定の8画像とこの記録に限定した。

### 生成原画と実際に渡した参照

原画ディレクトリ: /Users/ogasawarayuki/.codex/generated_images/01a24581-4dea-7531-9321-2c349ea7d7fe/

| 用途 | 最終原画名 | 生成入力（順序通り）と役割 |
|---|---|---|
| 上陸 | exec-c92ad0c1-235b-4810-a54a-a555b548997a.png | 編集前 samurai-landing.png：構図・キャラ・画風の編集対象 |
| 戦闘 | exec-cd46009e-d264-4593-b43e-e077779dd991.png | 編集後 samurai-landing.png：キャラ、clown-right.png：画風・向き・余白 |
| マップ | exec-86fa96b3-0362-4a51-b47c-5f679ff42410.png | samurai-right.png：キャラ、clown-64.png：俯瞰・チップ構図 |
| 顔 | exec-8b680ce2-9928-495c-8859-f00a7bb7c588.png | 初回は編集後 samurai-landing.png：キャラ、face-clown.png：画風・構図。修正は初回の face-samurai.png のみ |
| normal | exec-e7058134-2528-4b85-b24f-6fd4deb01683.png | 編集後 samurai-landing.png：キャラ、standing-clown-normal.png：全身構図・画風 |
| propose | exec-dcb4e7c7-91d8-4bd8-9fab-191c31ad5a37.png | standing-samurai-normal.png：同一人物、standing-clown-propose.png：構図・画風 |
| down | exec-ccead896-ac19-44b8-91a9-d97573980c49.png | standing-samurai-normal.png：同一人物、standing-clown-down.png：表現・画風 |
| surprised | exec-1556c0e8-8fe9-49c4-bfa3-34ad4a361591.png | 初回は standing-samurai-normal.png：同一人物、standing-clown-surprised.png：表現・画風。修正は初回原画 exec-640e067c-43a3-4566-a09d-4317738c4ab2.png のみ |

初回顔原画: exec-799d596c-76d4-4898-be87-ab3fd20a5dcc.png。真鍮部の文字に見える彫刻を花型へ直した。surprised初回は前立ての光が上端に接近していたため余白修正を採用した。参照画像は全て生成前に目視済み。道化師の外見・衣装・小道具は引き継がない。

### 実際のプロンプト

全呼び出しで prompt と referenced_image_paths を指定。transparent_background は上陸・顔のみ false、それ以外 true。以下は実際の各呼び出し指示。

#### 上陸・右肩追加

```text
Use case: precise-object-edit. Edit this exact CodeChronicle panoramic illustration. Preserve its 3:1 composition, samurai identity, dimensions/proportions, painting style, beach, sky, earth fissure, all armor, red eyes, frontal red "403" crest and sheathed sword. ONLY ADD a clearly visible long Japanese tanegashima matchlock cannon bolted onto the samurai robot's ANATOMICAL RIGHT shoulder, which is on the VIEWER LEFT of this frontal image. Long dark steel barrel extending diagonally upwards toward upper left, warm walnut wooden gunstock and brass fittings, exposed curling match cord and small brass flash pan readable as a matchlock. It must fit entirely within canvas with sky margin; do not cover crest or face. Cannon carried on shoulder, sword remains fully sheathed. Only text allowed anywhere is the existing red numeric "403", "404", "200"; no letters, logos, watermark. Keep rich detailed SFC fantasy RPG illustration, crisp contour and stepped shading. One opaque full-bleed image, not a collage.
```

#### 戦闘

```text
Use case: stylized-concept. ONE full body battle enemy sprite, square canvas, genuine transparent background. Image 1 is exact character identity reference: retain same steel mechanical samurai armor, gold fittings, red rope, red mechanical eyes, red upright 403 maedate crest and shoulder matchlock cannon, sheathed katana. Image 2 is ONLY style, facing, full-body scale and transparent margins reference; do not copy jester. Rich crisp SFC Japanese fantasy RPG detailed stepped pixel-like shading matching reference 2. Samurai turned to the RIGHT of the picture in a three-quarter side view, feet and gaze point RIGHT, alert intimidating stance with both hands near fully sheathed katana across waist. Full helmet, crest, feet, sheath and cannon inside canvas with about 6 percent top/bottom transparent padding. Character occupies about 85 percent height. Cannon MUST be on his ANATOMICAL RIGHT shoulder, nearer viewer in this right-facing pose: obvious long dark steel barrel points to upper RIGHT, walnut wood stock, brass fittings, visible match cord and brass flash pan; no second cannon. Keep shoulder mount visibly attached. Glowing digits only "403" on crest and chest, "404", "200" on chest/scabbard. No other text, letters, watermarks, scenery, ground or platform. Single isolated character, no panels.
```

#### マップ

```text
Use case: stylized-concept. Create ONE standalone tiny map sprite for CodeChronicle, actual intended display 64x64 pixels, square transparent canvas. Image 1 is exact character identity. Image 2 is map sprite composition, overhead viewpoint, head/body ratio, pixel density and margin reference ONLY; do not copy jester. Small full-body chibi steel samurai ROBOT facing front slightly right in three-quarter overhead RPG view, dark steel lamellar armor, brass edging, red cords, glowing red mechanical eyes, helmet red "403" crest. Fully sheathed sword across waist. His ANATOMICAL RIGHT shoulder (viewer LEFT) bears a VERY CLEAR oversize long tanegashima matchlock cannon: dark barrel projects upper left, walnut wood stock, brass band, curling lit match cord and flash pan. Prioritize readable cannon silhouette at tiny size. Crisp deliberate SFC pixel clusters, no blurry miniature painting. Head, cannon, sword, feet inside frame, 4 pixel equivalent transparent margins. Only digits 403/404/200 on armor, no other text. No scenery, shadows on floor, platforms or panels.
```

#### 顔・初回

```text
Use case: stylized-concept. ONE dialogue FACE portrait, vertical 3:4, opaque dark navy background, intended 384x512. Image 1 is exact mechanical samurai identity; image 2 is only painted SFC fantasy RPG portrait style and framing reference, never copy clown. Show helmet, full red 403 crest, red robotic eyes, steel face mask, shoulders and chest of SAME samurai: steel lamellar armor with brass trim and red rope. Calm imposing expression, front slightly turned right. CRUCIAL: include ENTIRE long tanegashima MATCHLOCK CANNON on his ANATOMICAL RIGHT shoulder, VIEWER LEFT, clearly identifiable dark barrel with walnut wooden stock, brass fittings, exposed match cord and flash pan. Angle cannon UP along left side of frame to fit its full silhouette alongside helmet, keep margin above crest and muzzle. Compose chest-up relatively wide enough for cannon, no cut off muzzle. Chest glowing red "403", "404", "200"; helmet crest "403". Katana stays sheathed if visible. Rich fine contours, stepped detailed painted shading, consistent with reference. Only those digits; no other letters, labels, logo or watermark. Single image.
```

#### 顔・装飾修正

```text
Use case: precise-object-edit. Keep this exact opaque samurai face portrait completely unchanged: identical composition, character, cannon, colors, red 403/404/200, armor, red eyes, navy background and 3:4 proportions. Make ONLY ONE tiny correction: on the curved BRASS PLATE at the lower left side of the cannon walnut stock (above shoulder, around x=235 y=640 in this 1086x1448 image), remove the small engraved marks that look like letters or extra numbers. Replace that plate decoration with a plain clean brass surface and a simple floral rosette, NO writing. All cannon brass fittings must have only floral ornamental marks, no alphabetic or numeric engravings. The ONLY written digits in the entire image remain red 403 on helmet crest, 403/404/200 on chest. No other changes.
```

#### normal

```text
Use case: identity-preserve. ONE full body dialogue standing sprite NORMAL, transparent, vertical 3:4 intended 384x512. Image 1 samurai exact identity; image 2 ONLY standing full body framing, margin, art style reference, no clown features. Same steel robotic samurai with red eyes, steel lamellar Japanese armor, brass trim, red cords, red numeric "403" maedate crest. Front three-quarter slightly right, calm imposing stable stance, both hands on fully SHEATHED katana across waist. ANATOMICAL RIGHT shoulder (viewer LEFT) always carries obvious long tanegashima matchlock cannon, steel barrel angled upward left, wooden walnut stock, brass bands, exposed match cord and brass flash pan; all equipment entire inside frame. Only numeric "403" crest and chest, "404","200" chest/scabbard. Cannon brass decoration must be plain floral rosettes, NEVER engrave writing or numbers there. Whole body including helmet crest and boots with 4-6 percent transparent top/bottom margins, feet level bottom like reference. Rich SFC fantasy RPG painted stepped shading, fine contours, no photorealistic 3D. No scenery, floor, label, logo, watermark, alphabet or other text. One isolated character.
```

#### propose

```text
Use case: identity-preserve. Edit same samurai into ONE full-body PROPOSE special attack standing pose, 3:4 transparent canvas intended 384x512. Image 1 exact normal samurai identity, scale, steel lamellar armor, red cords, gold trim, red eyes and 403 crest; image 2 only pose framing/style reference, no clown features. Change pose: mechanical samurai braces wide and turns torso slightly RIGHT, raises his RIGHT arm to grip/support his ANATOMICAL RIGHT shoulder-mounted tanegashima cannon and aims its long muzzle toward UPPER LEFT of picture in a dramatic victorious special move pose; left hand makes a focused two-finger ritual hand seal before chest. Cannon remains attached to his RIGHT shoulder, viewer LEFT, clearly walnut stock, brass bands, exposed lit match cord, brass flash pan, long dark steel barrel. Katana remains fully SHEATHED at belt, no drawn blade, no projectile or explosion. Same red numeric codes 403 crest and chest, 404 and 200 chest/scabbard, all correct left-to-right. No writing on cannon brass; only floral rosettes. Full crest, cannon muzzle, hands, sheath and both feet within canvas with transparent margins, same body proportion and feet baseline as normal. SFC fantasy RPG fine contours and detailed stepped painted shading. No scenery, floor, captions, other text, logo, watermark, or multiple panels.
```

#### down

```text
Use case: identity-preserve. Create ONE DOWN defeated standing dialogue variant of exact samurai image 1, 3:4 transparent intended 384x512. Image 2 only reference for expression genre/style and framing, not clown identity. Same robot steel Japanese lamellar samurai armor, brass fittings, red cords, red eyes, same helmet red "403" crest. Change ONLY pose and malfunction: kneel on ONE knee, head bowed and shoulders sagging, right hand on grounded knee, left hand supports sheathed katana at waist. Chest armor red codes NOW visibly read "500", "500", "500" with a few small red flickering fragments, no other digits except permitted 403/404/200 on crest and sheath. This image only permits 500. Keep fully SHEATHED sword, no blade. ANATOMICAL RIGHT shoulder viewer LEFT carries same obvious attached long tanegashima matchlock cannon, angled upper left, walnut stock, brass bands, distinct curling match cord and brass flash pan. Do not remove or break cannon; same size and identity. Full body including kneeling knee, feet, crest, cannon muzzle and sheath within transparent canvas margins. Keep same body scale as normal, leave more empty space above kneeling figure rather than enlarging torso. Rich fine contours and stepped SFC fantasy RPG shading. Only specified codes; no brass inscriptions, text, scenery, platform, logo or watermark.
```

#### surprised・初回

```text
Use case: identity-preserve. Create ONE SURPRISED recoil standing dialogue variant of samurai image 1, 3:4 transparent intended 384x512. Image 2 ONLY surprised gesture, framing and SFC RPG style reference, no clown features. Preserve exact robotic steel lamellar samurai with brass trim, red cords, helmet red 403 crest, red robotic eyes, armored face mask. Change pose: visibly LEAN BACK with torso and head recoiling, one foot steps back, knees bent, open articulated left hand raised in alarm, right hand near hilt of still fully SHEATHED katana. Widen red eyes subtly, no human face. ANATOMICAL RIGHT shoulder viewer LEFT carries same clearly attached long tanegashima cannon angled upper left, dark barrel, walnut stock, brass bands, curling match cord and brass flash pan; remain visible during recoil. Crest reads 403, chest 403/404/200, scabbard 403/404/200 only. No inscriptions on brass cannon. Entire crest, cannon muzzle, sheath, open hand and feet INSIDE canvas with transparent margin, keep same body proportions and approximate feet baseline as normal. Detailed crisp painted stepped SFC fantasy RPG shading, no photorealism, no scenery/floor, no words, labels, logo, watermark, or panels.
```

#### surprised・余白修正

```text
Use case: identity-preserve. Preserve this EXACT surprised samurai sprite, identical recoil pose, red round eyes, armor, 403 crest and chest 403/404/200, red cords, fully sheathed katana, tanegashima cannon on ANATOMICAL RIGHT shoulder viewer LEFT with wooden stock, brass bands, match cord and flash pan. Fix framing only: scale the whole figure down uniformly about 8 percent within SAME 3:4 transparent canvas so that helmet crest, red glow, cannon muzzle, open hand, sheath and boots all have clean transparent margin on EVERY side, especially at least 5 percent empty transparent space ABOVE crest and BELOW boots. Do not crop, rotate, mirror, change anatomy, add items, or change pose. Crisp detailed SFC RPG shading. No new text, no background, no floor. Deliver one isolated fully transparent-background sprite.
```

### 検証・採否・引き継ぎ

- 最終保存後の8枚を目視し、全身素材の装備・頭部・足先、透過境界、右肩の木と真鍮の火縄砲を確認した。戦闘素材は右向き、砲身は右肩から背面側へ伸びる。
- 指定外の文字・ロゴ・透かしは最終画像の目視で見当たらない。500はdownの胸のみ。64pxの数字は小さく、全文を明瞭に判読する用途には向かないが、前立て・赤目・右肩砲のシルエットを確認した。
- sharp metadata/statsで指定寸法と不透明/実alphaを測定した。各参照と寸法・透過形式が一致する。
- npm run check:art: PASS（302 PNG headers、95 asset references、14 terrain sets、既知警告10、エラー0）。
- src/CharacterPortrait.tsx のsamurai顔・4立ち絵の参照先と、src/quests/chapterScenes.ts の上陸イベント参照を読み取りで確認。srcは変更していない。
- コード登録・PC/スマホの実ゲーム表示・戦闘での切替・buildはClaudeの組み込み工程へ引き継ぐ。指定以外への書き込み制約によりbuild出力や履歴索引変更は行わない。通行や戦闘処理は変更しない。
- 素材として採用候補。実ゲームでの最終的な表示確認は未実施。commit/pushなし。

## 2026-12-05 再追記：ユーザー指定による背負い式への変更

ユーザーの「背中に背負って、肩越しに砲身が見える」指定を受け、上記8枚を参照編集で差し替えた。従前の肩据え付け式の記述は過去の制作履歴であり、現在の採用候補は本節の背負い式。本人の右肩越しに砲身を上向きに出し、銃床を背中側へ隠し、革の負い紐で背負う構造へ統一した。proposeは右手を負い紐へ添え、左手の印を維持した。

使用方法: 組み込み image_gen.imagegen を8回。全て prompt、referenced_image_paths、transparent_background を指定。API/CLI経路は不使用。初回は上陸絵のみ、残る7枚は各変更前画像を編集対象、変更後上陸絵を背負い方の参照として渡した。全参照を生成前に目視した。

### 保存先・原画・指定寸法

| 保存先 | 寸法 | 透過 | 生成原画 |
|---|---|---|---|
| public/prologue/chapter-four/samurai-landing.png | 1086×362 | 全面不透明 | /Users/ogasawarayuki/.codex/generated_images/01a24581-4dea-7531-9321-2c349ea7d7fe/exec-92bdb6c3-70e0-4aa1-b0bd-cfed78fb09de.png |
| public/sprites/samurai-right.png | 1254×1254 | 実alphaあり | /Users/ogasawarayuki/.codex/generated_images/01a24581-4dea-7531-9321-2c349ea7d7fe/exec-748ec1e7-fd55-494b-848e-c83820a4455c.png |
| public/sprites/samurai-64.png | 64×64 | 実alphaあり | /Users/ogasawarayuki/.codex/generated_images/01a24581-4dea-7531-9321-2c349ea7d7fe/exec-71e4b3f7-f0a4-4014-9f8f-077933ce5f8c.png |
| public/portraits/chapter-four/face-samurai.png | 384×512 | 全面不透明 | /Users/ogasawarayuki/.codex/generated_images/01a24581-4dea-7531-9321-2c349ea7d7fe/exec-4958b840-9cb3-458d-b6a0-9368673235ae.png |
| public/portraits/chapter-four/standing-samurai-normal.png | 384×512 | 実alphaあり | /Users/ogasawarayuki/.codex/generated_images/01a24581-4dea-7531-9321-2c349ea7d7fe/exec-ffad1d86-f1e2-4ba6-82cd-cb453923e14e.png |
| public/portraits/chapter-four/standing-samurai-propose.png | 384×512 | 実alphaあり | /Users/ogasawarayuki/.codex/generated_images/01a24581-4dea-7531-9321-2c349ea7d7fe/exec-aec76bda-205e-429c-a6ff-1b3fd30110c5.png |
| public/portraits/chapter-four/standing-samurai-down.png | 384×512 | 実alphaあり | /Users/ogasawarayuki/.codex/generated_images/01a24581-4dea-7531-9321-2c349ea7d7fe/exec-247c8af9-1a16-444d-ada1-5d0d07599024.png |
| public/portraits/chapter-four/standing-samurai-surprised.png | 384×512 | 実alphaあり | /Users/ogasawarayuki/.codex/generated_images/01a24581-4dea-7531-9321-2c349ea7d7fe/exec-883b5a92-6488-417e-815e-81164ae2b5f0.png |

sharpで指定寸法に縮小しPNG保存。上陸絵と顔のみremoveAlpha、その他は生成alphaを保持。上陸原画の約3:1の比率から指定1086×362へ整えた。他の画像への加筆・色抜き・反転はしていない。書き込みは従前の指定8画像と本記録のみ。

### 各画像の実際のプロンプト

#### public/prologue/chapter-four/samurai-landing.png

```text
Use case: precise-object-edit. Edit ONLY the cannon carrying arrangement in this exact panoramic 3:1 samurai illustration. The samurai must carry the tanegashima matchlock cannon SLUNG DIAGONALLY ON HIS BACK like a rifle in a back scabbard, NOT mounted onto the shoulder armor. Remove the current horizontal cannon and shoulder turret bracket. Restore the natural curved steel lamellar right shoulder armor unobstructed in front. The wooden stock and brass matchlock action are BEHIND his upper back, mostly OCCLUDED by his torso and shoulder. The long dark barrel rises diagonally up and outward, its muzzle visible JUST ABOVE his ANATOMICAL RIGHT shoulder (viewer LEFT), to the left of helmet. A brown leather sling running from behind the shoulder across side of chest makes back carrying clear. Use a steep upward barrel angle, NOT a horizontal shoulder weapon. Brass bands, walnut wood, match cord and flash pan still recognizable where they peek from behind, without any text engraved on brass. Keep crest highest, enough sky margin around muzzle. Preserve EXACT samurai identity, red eyes, steel armor, red 403 crest, chest/scabbard 403/404/200, sheathed katana, hand pose, beach, sky, earth fissure, composition, art style, and full opaque background. Only allowed writing is 403/404/200. One image, no other changes.
```

#### public/sprites/samurai-right.png

```text
Use case: precise-object-edit. Image 1 is the EDIT TARGET; preserve its exact samurai identity, pose, facing, armor, red eyes, digits, katana and framing. Image 2 shows the approved NEW cannon carrying arrangement ONLY. Change the old shoulder-mounted cannon to a tanegashima matchlock cannon SLUNG DIAGONALLY ON THE BACK, secured with a brown leather rifle sling across chest. Restore natural uninterrupted steel lamellar shoulder armor in front; NO shoulder turret bracket. Walnut stock and brass matchlock action sit BEHIND upper back, mostly occluded by torso/right shoulder. Long dark barrel rises steeply upward from behind his ANATOMICAL RIGHT shoulder (viewer LEFT for frontal views), with muzzle visible above that shoulder beside the helmet. It must read as a rifle carried on the back, NOT a gun resting atop shoulder armor. Brass bands, walnut wood, match cord, flash pan still identifiable where visible; only floral brass ornaments, no inscriptions. Keep the same detailed SFC fantasy RPG style, red 403 crest and chest 403/404/200, sheathed katana, transparent margins or opaque background as specified. No other text, logos or watermark, single image. Target is square 1254x1254 battle sprite, genuine transparency. Keep right-facing full-body stance and feet facing RIGHT. Cannon is behind his back, barrel rises toward upper LEFT behind his nearer anatomical right shoulder. Full figure and barrel within canvas; maintain 5 percent padding.
```

#### public/sprites/samurai-64.png

```text
Use case: precise-object-edit. Image 1 is the EDIT TARGET; preserve its exact samurai identity, pose, facing, armor, red eyes, digits, katana and framing. Image 2 shows the approved NEW cannon carrying arrangement ONLY. Change the old shoulder-mounted cannon to a tanegashima matchlock cannon SLUNG DIAGONALLY ON THE BACK, secured with a brown leather rifle sling across chest. Restore natural uninterrupted steel lamellar shoulder armor in front; NO shoulder turret bracket. Walnut stock and brass matchlock action sit BEHIND upper back, mostly occluded by torso/right shoulder. Long dark barrel rises steeply upward from behind his ANATOMICAL RIGHT shoulder (viewer LEFT for frontal views), with muzzle visible above that shoulder beside the helmet. It must read as a rifle carried on the back, NOT a gun resting atop shoulder armor. Brass bands, walnut wood, match cord, flash pan still identifiable where visible; only floral brass ornaments, no inscriptions. Keep the same detailed SFC fantasy RPG style, red 403 crest and chest 403/404/200, sheathed katana, transparent margins or opaque background as specified. No other text, logos or watermark, single image. Target is tiny 64x64 map sprite, square genuine transparency. Keep chibi overhead RPG view and proportions, exact intended tiny pixel density. Emphasize a readable dark barrel projecting up from BEHIND the right shoulder viewer LEFT and clear leather sling, shoulder armor visible IN FRONT of weapon. Match cord tiny curl, brass bands. Preserve feet, margins. Small codes only 403/404/200.
```

#### public/portraits/chapter-four/face-samurai.png

```text
Use case: precise-object-edit. Image 1 is the EDIT TARGET; preserve its exact samurai identity, pose, facing, armor, red eyes, digits, katana and framing. Image 2 shows the approved NEW cannon carrying arrangement ONLY. Change the old shoulder-mounted cannon to a tanegashima matchlock cannon SLUNG DIAGONALLY ON THE BACK, secured with a brown leather rifle sling across chest. Restore natural uninterrupted steel lamellar shoulder armor in front; NO shoulder turret bracket. Walnut stock and brass matchlock action sit BEHIND upper back, mostly occluded by torso/right shoulder. Long dark barrel rises steeply upward from behind his ANATOMICAL RIGHT shoulder (viewer LEFT for frontal views), with muzzle visible above that shoulder beside the helmet. It must read as a rifle carried on the back, NOT a gun resting atop shoulder armor. Brass bands, walnut wood, match cord, flash pan still identifiable where visible; only floral brass ornaments, no inscriptions. Keep the same detailed SFC fantasy RPG style, red 403 crest and chest 403/404/200, sheathed katana, transparent margins or opaque background as specified. No other text, logos or watermark, single image. Target is dialogue face portrait 384x512, 3:4 opaque dark navy background. Keep face size and helmet crest inside canvas. Cannon barrel above RIGHT shoulder viewer LEFT must fit fully with top/left margin. Chest up framing unchanged, stock hidden behind shoulder; clear brown sling over chest.
```

#### public/portraits/chapter-four/standing-samurai-normal.png

```text
Use case: precise-object-edit. Image 1 is the EDIT TARGET; preserve its exact samurai identity, pose, facing, armor, red eyes, digits, katana and framing. Image 2 shows the approved NEW cannon carrying arrangement ONLY. Change the old shoulder-mounted cannon to a tanegashima matchlock cannon SLUNG DIAGONALLY ON THE BACK, secured with a brown leather rifle sling across chest. Restore natural uninterrupted steel lamellar shoulder armor in front; NO shoulder turret bracket. Walnut stock and brass matchlock action sit BEHIND upper back, mostly occluded by torso/right shoulder. Long dark barrel rises steeply upward from behind his ANATOMICAL RIGHT shoulder (viewer LEFT for frontal views), with muzzle visible above that shoulder beside the helmet. It must read as a rifle carried on the back, NOT a gun resting atop shoulder armor. Brass bands, walnut wood, match cord, flash pan still identifiable where visible; only floral brass ornaments, no inscriptions. Keep the same detailed SFC fantasy RPG style, red 403 crest and chest 403/404/200, sheathed katana, transparent margins or opaque background as specified. No other text, logos or watermark, single image. Target is normal standing full body portrait 384x512 3:4 genuine transparency. Preserve both hands on sheathed katana, calm stance, same feet baseline and body scale. Cannon behind back must NOT rest on shoulder, barrel rises over right shoulder viewer LEFT. Whole body, crest, muzzle and boots inside margins.
```

#### public/portraits/chapter-four/standing-samurai-propose.png

```text
Use case: precise-object-edit. Image 1 is the EDIT TARGET; preserve its exact samurai identity, pose, facing, armor, red eyes, digits, katana and framing. Image 2 shows the approved NEW cannon carrying arrangement ONLY. Change the old shoulder-mounted cannon to a tanegashima matchlock cannon SLUNG DIAGONALLY ON THE BACK, secured with a brown leather rifle sling across chest. Restore natural uninterrupted steel lamellar shoulder armor in front; NO shoulder turret bracket. Walnut stock and brass matchlock action sit BEHIND upper back, mostly occluded by torso/right shoulder. Long dark barrel rises steeply upward from behind his ANATOMICAL RIGHT shoulder (viewer LEFT for frontal views), with muzzle visible above that shoulder beside the helmet. It must read as a rifle carried on the back, NOT a gun resting atop shoulder armor. Brass bands, walnut wood, match cord, flash pan still identifiable where visible; only floral brass ornaments, no inscriptions. Keep the same detailed SFC fantasy RPG style, red 403 crest and chest 403/404/200, sheathed katana, transparent margins or opaque background as specified. No other text, logos or watermark, single image. Target is PROPOSE special move standing portrait 384x512 3:4 genuine transparency. SPECIFIC POSE ADJUSTMENT: keep wide stance, left hand two-finger ritual seal, but move his raised RIGHT hand from gripping the old cannon to gripping the leather SLING beside right shoulder at collarbone height. Cannon stays STOWED on back, untouched by hand, barrel pointing steeply upward from behind right shoulder viewer LEFT. Do not hold a cannon forward. Sheathed katana at waist, digits unchanged. Full body and equipment fit margins.
```

#### public/portraits/chapter-four/standing-samurai-down.png

```text
Use case: precise-object-edit. Image 1 is the EDIT TARGET; preserve its exact samurai identity, pose, facing, armor, red eyes, digits, katana and framing. Image 2 shows the approved NEW cannon carrying arrangement ONLY. Change the old shoulder-mounted cannon to a tanegashima matchlock cannon SLUNG DIAGONALLY ON THE BACK, secured with a brown leather rifle sling across chest. Restore natural uninterrupted steel lamellar shoulder armor in front; NO shoulder turret bracket. Walnut stock and brass matchlock action sit BEHIND upper back, mostly occluded by torso/right shoulder. Long dark barrel rises steeply upward from behind his ANATOMICAL RIGHT shoulder (viewer LEFT for frontal views), with muzzle visible above that shoulder beside the helmet. It must read as a rifle carried on the back, NOT a gun resting atop shoulder armor. Brass bands, walnut wood, match cord, flash pan still identifiable where visible; only floral brass ornaments, no inscriptions. Keep the same detailed SFC fantasy RPG style, red 403 crest and chest 403/404/200, sheathed katana, transparent margins or opaque background as specified. No other text, logos or watermark, single image. Target is DOWN portrait 384x512 3:4 genuine transparency. IMPORTANT preserve defeated one-knee kneeling pose, bowed head, and the chest codes 500/500/500 EXACTLY; do NOT change chest to normal codes. Crest remains 403, scabbard 404/200. Preserve existing empty space above kneeling figure and feet/knee baseline. Only change carrying arrangement to rifle slung on BACK, its barrel visible rising behind right shoulder viewer LEFT, clear sling. No extra symbols or digits.
```

#### public/portraits/chapter-four/standing-samurai-surprised.png

```text
Use case: precise-object-edit. Image 1 is the EDIT TARGET; preserve its exact samurai identity, pose, facing, armor, red eyes, digits, katana and framing. Image 2 shows the approved NEW cannon carrying arrangement ONLY. Change the old shoulder-mounted cannon to a tanegashima matchlock cannon SLUNG DIAGONALLY ON THE BACK, secured with a brown leather rifle sling across chest. Restore natural uninterrupted steel lamellar shoulder armor in front; NO shoulder turret bracket. Walnut stock and brass matchlock action sit BEHIND upper back, mostly occluded by torso/right shoulder. Long dark barrel rises steeply upward from behind his ANATOMICAL RIGHT shoulder (viewer LEFT for frontal views), with muzzle visible above that shoulder beside the helmet. It must read as a rifle carried on the back, NOT a gun resting atop shoulder armor. Brass bands, walnut wood, match cord, flash pan still identifiable where visible; only floral brass ornaments, no inscriptions. Keep the same detailed SFC fantasy RPG style, red 403 crest and chest 403/404/200, sheathed katana, transparent margins or opaque background as specified. No other text, logos or watermark, single image. Target is SURPRISED full-body portrait 384x512 3:4 genuine transparency. Preserve recoil leaning-back pose, open raised LEFT hand, round alarmed red eyes, right hand at sheathed katana. Keep current clean margins all around, especially above crest and under boots. Cannon remains carried on BACK during recoil, barrel protrudes steeply upward over right shoulder viewer LEFT. Preserve full equipment and pose within canvas.
```

### 確認結果

- 全8原画と最終サイズの上陸・64pxチップ・proposeを目視。銃が肩鎧の後ろへ隠れ、右肩越しに砲身が見えること、負い紐、火縄・火皿・木銃床・真鍮部の意匠を確認した。
- 全画像の寸法・alphaはsharpとPNGヘッダ検査で確認。指定の寸法と透過/不透明を維持。納刀・403前立て・赤い目を維持、downのみ胸500。余計な文字・ロゴ・透かしは目視で見当たらない。64pxでは数字全文より兜と砲身の輪郭による識別を優先する。
- npm run check:art: PASS、302 PNG headers、95 asset references、14 terrain sets、既知警告10、エラー0。
- src変更、commit、pushなし。実ゲームのPC/スマホ表示とbuildは未実施であり、先の引き継ぎ通り組み込み工程で確認する。



