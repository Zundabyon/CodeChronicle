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

  // API（api-b-3〜api-b-7に対応）
  choice('bmb2-api-b-3', 'beginner', 'connection', 'fetchの前に書いて、APIの応答が届くまで待つキーワードは？', ['await', 'async', 'static', 'const'], 'awaitを付けると、fetchの結果が届くまで待ってから次の行へ進みます。asyncはawaitを使う関数の前に付ける印で、待つ働きはありません。staticやconstは待機と関係ありません。', { inertia: false }, 2),
  choice('bmb2-api-b-4', 'beginner', 'connection', 'APIで新しい投稿の作成に成功したときに返る、「作成された」を表すHTTPステータスコードは？', ['201', '404', '401', '500'], '201 Createdは新しいリソースの作成成功を表します。404は対象が見つからない、401は認証が必要、500はサーバ内部のエラーです。', { inertia: false }, 3),
  choice('bmb2-api-b-5', 'beginner', 'connection', '存在しない投稿ID 999をGETで取得しようとしたとき、APIが一般的に返すHTTPステータスコードは？', ['404', '201', '204', '401'], '404 Not Foundは、指定した投稿が見つからないことを表します。201は作成成功、204は本文のない成功、401は認証が必要という意味です。', { inertia: false }, 0),
  choice('bmb2-api-b-6', 'beginner', 'connection', 'APIへ送るJSONの本文として、正しい書き方は？', ['{"title": "はじめまして"}', "{'title': 'はじめまして'}", '{title: "はじめまして"}', 'title=はじめまして'], 'JSONではキーも文字列も二重引用符で囲みます。単一引用符や、引用符のないキーはJavaScriptでは書けてもJSONとしては不正です。title=...はフォーム送信の形式です。', { inertia: false }, 1),
  choice('bmb2-api-b-7', 'beginner', 'connection', 'タイトルに「祭り」を含む投稿を検索するAPIリクエストとして、クエリ文字列を使った形は？', ['GET /api/posts?q=祭り', 'GET /api/posts#q=祭り', 'GET /api/posts&q=祭り', 'DELETE /api/posts?q=祭り'], 'クエリ文字列はURLの?の後に書きます。#以降はサーバへ送られず、?のない&はクエリの始まりになりません。DELETEでは検索ではなく削除の要求になります。', { inertia: false }, 2),
];

export const battleQuestionsMoreBeginnerReasons: Record<string, Record<string, string>> = {
  'bmb2-api-b-3': { 'async': 'asyncはawaitを使う関数の前に付ける印で、それ自体は応答を待ちません。待つのはawaitです。', 'static': 'staticはクラスの静的メンバーを表す語で、非同期の待機とは関係ありません。', 'const': 'constは変数を宣言する語です。const response = await fetch(...)のように、待つにはawaitが必要です。' },
  'bmb2-api-b-4': { '404': '404は指定したものが見つからないことを表し、作成の成功ではありません。', '401': '401は認証が必要、またはログイン情報が正しくないことを表します。作成成功は201です。', '500': '500はサーバ内部でエラーが起きたことを表します。作成に成功したときは201です。' },
  'bmb2-api-b-5': { '201': '201は新しいリソースを作成できたときの成功です。存在しない投稿の取得には404が返ります。', '204': '204は本文のない成功を表します。投稿が見つからない場合は成功ではなく404です。', '401': '401は認証が必要なことを表します。ログインしていても、投稿が存在しなければ404です。' },
  'bmb2-api-b-6': { "{'title': 'はじめまして'}": 'JSONでは単一引用符を使えず、キーも文字列も二重引用符で囲みます。', '{title: "はじめまして"}': 'JavaScriptのオブジェクトではキーの引用符を省けますが、JSONではキーも二重引用符で囲む必要があります。', 'title=はじめまして': 'これはフォーム送信などで使うURLエンコード形式で、JSONではありません。' },
  'bmb2-api-b-7': { 'GET /api/posts#q=祭り': '#以降はページ内の位置を表す部分で、サーバへは送られません。検索条件は?の後に書きます。', 'GET /api/posts&q=祭り': 'クエリ文字列は?で始まります。&は2つ目以降の条件をつなぐ記号です。', 'DELETE /api/posts?q=祭り': 'DELETEは削除の要求です。投稿を検索して取得するにはGETを使います。' },
};
