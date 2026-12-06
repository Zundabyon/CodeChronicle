---
name: language-pack
description: ROAD OF ENGINEER（旧CodeChronicle）の学習の中身を、プログラミング言語・フレームワークごとの「言語パック」として追加・変更する。新しい言語（Rails、Django など）のパックを足す、既存パックに概念の問題・石板・ヒントを足す、物語とパックの境界を確かめるときに使う。1問ずつの作問・レビューは /question-author、画像の制作は /game-art。
---

# 言語パック

正本は [言語パック設計](../../../docs/architecture/language-packs.md)。ここには手順だけを書く。設計を変えるときは正本を直し、この Skill に決まりを複製しない。

## 1. 形を確かめる

- 全パックの入口は `src/packs/index.ts`。ゲームは問題と不正解の理由をここからだけ読む。
- パックは `src/packs/<パック>/index.ts` で `questions`（`tagPack` で pack・concept・story を付けたもの）と `reasons` を出す。
- パックの種類：裏側（`laravel`）、画面側（`react`、`vue`）、つなぎこみ（`laravel-inertia`、`http-api`）。学習設定から使うパックを決めるのは `activePacks`（`src/packs/classify.ts`）。
- 概念ID・学習目標・使う場面は正本の「2. 物語と概念」の表。概念を足すときは `ConceptId` と正本の表を同時に直す。

## 2. 新しいパックを足す

1. `src/packs/<パック>/` を作り、問題ファイルと `index.ts` を置く。問題IDは全パックで一意にする（既存IDの頭文字に合わせる必要はない。概念は `tagPack` で付ける）。
2. `index.ts` で `tagPack('<パック>', [...], { story: [[ボス用の問題ID, 概念], ...], lesson: id => 概念 })` を書く。
3. `PackId` と `src/packs/index.ts` の `packs` に足す。裏側パックなら `activePacks` と学習設定の選択肢（`src/App.tsx` の `frontendChoices` と、裏側の表示）も直す。
4. 裏側パックは、物語のボスが求める概念ごとに次をそろえる：ボス用の問題（各ボスの出題数以上）、`bossHints`、守護者の修復（`guardianStages`）、石板の文（`tablets`）、案内人の台詞（`guideLines`）、部屋名（`roomNames`）。そろわない概念があるパックは、物語では使えない（通常の戦闘と復習だけ）。
5. 同じ概念でもフレームワークで正解が変わる（N+1の問い合わせ回数、未ログイン時の扱い、検証失敗の状態コード、Rails の create の意味など）。ボス用の問題には「どの言語でも共通」か「パック固有」かの印を付け、公式ドキュメントで確かめる。
6. 問題を足したら `npm run catalog:export` で D1 用の版を作り直す。

## 3. 境界を守る

- 物語・地図・看板の文に、フレームワーク名とAPI名を書かない。HTTPの状態コード・CRUD・N+1 は共通語として物語で使ってよい。
- 例外：図書館（言語ごとの階を持つ世界の一部。最初の町の図書館は Laravel の図書館と決めている）と裏会議。新しい言語の図書館が要るときは、後の章の別の町に置く。
- `tests/pack-boundary.test.mjs` が物語と地図のファイルを確かめる。新しい物語のファイルを足したら、このテストの対象にも足す。

## 4. 画像

石板の画像は `public/lessons/<パック>/<石板ID>-960x600.png`。パスは `lessonImage`（`src/world/dungeonLessons.ts`）の1か所でだけ組み立てる。石板は文章が必須で、画像は任意（なければ文章だけで表示）。画像は `/agent-coordination` に従って Codex へ頼み、制作は `/game-art`。

## 5. 確かめる

- `npx tsc --noEmit -p .`、`npm test`（`tests/language-packs.test.mjs` が、全問がちょうど1つのパックに属する・IDが重複しない・各ボスの問題数とヒント・画像の存在を確かめる）。
- 学習設定を変えたら、関係するe2e（`tests/e2e/`）を流す。
- `node scripts/production-inventory.mjs --write` と `--check`。
- 公開の順番：seed を D1 に入れる → 新しい版が published になったか確かめる → デプロイ。逆にすると全員が読み込み画面で止まる。
