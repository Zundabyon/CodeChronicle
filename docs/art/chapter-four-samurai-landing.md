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

