import type { Difficulty, Question } from '../../content';

// options[0]を正解として書き、slotで表示位置を指定する（バッチ内で0〜3を均等に分散）。
const choice = (
  id: string, difficulty: Difficulty, topic: Question['topic'], prompt: string,
  options: [string, string, string, string], explanation: string,
  extra: Partial<Question>, slot: number,
): Question => {
  const shuffled: [string, string, string, string] = [...options];
  [shuffled[0], shuffled[slot]] = [shuffled[slot], shuffled[0]];
  return { id, difficulty, topic, kind: 'choice', prompt, options: shuffled, answer: slot, reveal: shuffled[slot], explanation, ...extra };
};
export const battleQuestionsMoreBeginner: Question[] = [

  // Laravel（l-b-4〜l-b-9に対応）
  choice('bmb2-l-b-4', 'beginner', 'laravel', 'Laravelに標準で付いている、HTMLにデータを埋め込んで画面を作るテンプレートの仕組みは？', ['Blade', 'Eloquent', 'Artisan', 'Composer'], 'Bladeは.blade.phpファイルに{{ $title }}のように値を埋め込むテンプレートです。Eloquentはデータベース操作、Artisanはコマンドライン、ComposerはPHPのパッケージ管理です。', {}, 3),
  choice('bmb2-l-b-5', 'beginner', 'laravel', '名前を指定しない場合、EloquentのPostモデルが対応するテーブル名は？', ['posts', 'post', 'Posts', 'post_table'], 'Eloquentはモデル名を小文字のスネークケースにし、複数形にしたテーブルを使います。Postならpostsです。単数形や大文字のままにはなりません。', {}, 0),
  choice('bmb2-l-b-6', 'beginner', 'laravel', '新しい投稿を書くための入力フォームを表示する、リソースコントローラのメソッドは？', ['create', 'store', 'edit', 'index'], 'createは新規作成フォームを表示し、送信された内容の保存はstoreが担当します。editは既存の投稿を編集するフォーム、indexは一覧の表示です。', {}, 1),
  choice('bmb2-l-b-7', 'beginner', 'laravel', "Route::get('/posts/{post}', ...) の {post} は何を表す？", ['URLの一部を受け取るルートパラメータ', '投稿の本文をそのまま書く場所', 'CSSのクラス名', 'データベースの名前'], '{post}は/posts/7の「7」のように、URLの変わる部分を受け取ります。受け取った値はコントローラで使えます。本文やクラス名、データベース名を書く場所ではありません。', {}, 2),
  choice('bmb2-l-b-8', 'beginner', 'laravel', '投稿1件を削除する、リソースコントローラのメソッドは？', ['destroy', 'delete', 'remove', 'store'], 'リソースコントローラでは、DELETEリクエストをdestroyメソッドが受けます。HTTPメソッド名のdeleteや、一般的な言葉のremoveは標準のメソッド名ではありません。storeは新規保存です。', {}, 3),
  choice('bmb2-l-b-9', 'beginner', 'laravel', 'マイグレーションでbody列を作る。投稿本文には255文字を超える長い文章も入る。適切な指定は？', ["$table->text('body')", "$table->string('body')", "$table->integer('body')", "$table->boolean('body')"], 'textは長い文章を入れる列です。長さを指定しないstringは255文字までの短い文字列向けです。integerは整数、booleanは真偽値で、文章は入りません。', {}, 0),
];

export const battleQuestionsMoreBeginnerReasons: Record<string, Record<string, string>> = {
  'bmb2-l-b-4': { 'Eloquent': 'EloquentはデータベースのデータをモデルとしてあつかうORMです。HTMLを作るテンプレートはBladeです。', 'Artisan': 'Artisanはphp artisanで使うコマンドラインの道具です。画面のテンプレートではありません。', 'Composer': 'ComposerはPHPのパッケージを管理する道具です。HTMLに値を埋め込む仕組みはBladeです。' },
  'bmb2-l-b-5': { 'post': 'Eloquentはモデル名を複数形にしたテーブル名を使うため、単数形のpostにはなりません。', 'Posts': 'テーブル名はモデル名をスネークケースの小文字にした複数形です。大文字を含むPostsにはなりません。', 'post_table': 'Eloquentは名前の後ろに_tableを付けません。Postモデルの既定はpostsです。' },
  'bmb2-l-b-6': { 'store': 'storeはフォームから送られた内容を保存する処理です。入力フォームを表示するのはcreateです。', 'edit': 'editは既存の投稿を編集するフォームを表示します。新しい投稿を書くフォームはcreateです。', 'index': 'indexは投稿の一覧を表示する処理です。新規作成のフォームではありません。' },
  'bmb2-l-b-7': { '投稿の本文をそのまま書く場所': '{post}はURLの変わる部分を受け取る印です。投稿本文を書き込む場所ではありません。', 'CSSのクラス名': 'ルート定義の{post}は見た目とは関係なく、URLの一部を受け取るためのものです。', 'データベースの名前': 'データベース名は.envなどの設定で決めます。{post}は/posts/7の「7」のようなURLの値を受け取ります。' },
  'bmb2-l-b-8': { 'delete': 'DELETEはHTTPメソッドの名前で、リソースコントローラのメソッド名はdestroyです。', 'remove': 'removeは一般的な言葉ですが、リソースコントローラの標準のメソッド名ではありません。削除はdestroyです。', 'store': 'storeは新しい投稿を保存する処理です。削除はdestroyが担当します。' },
  'bmb2-l-b-9': { "$table->string('body')": '長さを指定しないstringは255文字までの短い文字列向けの列です。それより長い本文にはtextを使います。', "$table->integer('body')": 'integerは整数を入れる列で、文章は入りません。', "$table->boolean('body')": 'booleanはtrue/falseを入れる列で、文章は入りません。' },
};
