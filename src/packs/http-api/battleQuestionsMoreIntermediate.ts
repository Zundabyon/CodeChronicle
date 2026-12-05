import type { Difficulty, Question } from '../../content';

// 正解位置を0→1→2→3の順に回し、バッチ内で偏らないようにする。
let ordinal = 21;
const choice = (
  id: string, difficulty: Difficulty, topic: Question['topic'], prompt: string,
  options: [string, string, string, string], answer: number, explanation: string,
  extra: Partial<Question> = {},
): Question => {
  const slot = ordinal++ % 4;
  const shuffled: [string, string, string, string] = [...options];
  [shuffled[answer], shuffled[slot]] = [shuffled[slot], shuffled[answer]];
  return { id, difficulty, topic, kind: 'choice', prompt, options: shuffled, answer: slot, reveal: shuffled[slot], explanation, ...extra };
};
export const battleQuestionsMoreIntermediate: Question[] = [

  // API
  choice('bmi2-api-i-1', 'intermediate', 'connection', 'fetchで送った投稿が検証に失敗したとき、リダイレクトではなく422のJSONを受け取りたい。追加するヘッダーは？', ["Accept: 'application/json'", "Content-Type: 'text/html'", "Cache-Control: 'no-cache'", "Accept: 'text/html'"], 0, 'LaravelはリクエストがJSONを求めているとき、検証エラーを422のJSONで返します。fetchは自動でそう伝えないため、Acceptでapplication/jsonを指定します。Content-Typeは送る本文の形式を表すヘッダーです。', { inertia: false }),
  choice('bmi2-api-i-2', 'intermediate', 'connection', 'Laravelが422で検証エラーを返した。titleの最初のエラー文を読む式は？', ['body.errors.title[0]', 'body.title', 'body.message.title', 'response.errors.title'], 0, 'Laravelの検証エラーJSONは、messageと、項目名ごとのエラー文の配列を持つerrorsを返します。titleの文は配列なので[0]で読みます。responseはjson()で読む前の応答なのでerrorsを持ちません。', { inertia: false, code: 'const body = await response.json();' }),
  choice('bmi2-api-i-3', 'intermediate', 'connection', 'fetchのGETで投稿を検索語で絞り込みたい。検索語を送る場所は？', ["URLのクエリ（/api/posts?q=...）", 'bodyにJSONで入れる', 'Content-Typeヘッダーに入れる', "methodを'SEARCH'にする"], 0, 'GETの条件はURLのクエリで送ります。fetchはGETにbodyを指定するとエラーになります。Content-Typeは本文の形式を伝えるヘッダーで、条件の入れ物ではありません。', { inertia: false }),
  choice('bmi2-api-i-4', 'intermediate', 'connection', 'このコードでdata.titleがundefinedになった。原因は？', ['response.json()の結果をawaitしていない', 'Content-Typeを指定していない', 'GETで取得している', 'JSON.stringifyを使っていない'], 0, 'response.json()はPromiseを返すので、awaitして中身を受け取ります。Promiseにはtitleがないためundefinedになります。JSON.stringifyは送信時の変換で、受信には使いません。', { inertia: false, code: "const response = await fetch('/api/posts/7');\nconst data = response.json();\nconsole.log(data.title);" }),
  choice('bmi2-api-i-5', 'intermediate', 'connection', 'APIトークンで認証する投稿APIへ送るとき、トークンを入れる一般的なヘッダーは？', ['Authorization: `Bearer ${token}`', 'Accept: token', 'Content-Type: token', 'URLの末尾に#tokenを付ける'], 0, 'トークン認証ではAuthorizationヘッダーにBearerとトークンを入れます。Acceptは受け取る形式、Content-Typeは本文の形式を伝えるヘッダーです。#以降はサーバへ送られません。', { inertia: false }),
];

export const battleQuestionsMoreIntermediateReasons: Record<string, Record<string, string>> = {
  'bmi2-api-i-1': {
    "Content-Type: 'text/html'": 'Content-Typeは送る本文の形式を伝えるヘッダーです。応答をJSONにしてほしいという指定にはなりません。',
    "Cache-Control: 'no-cache'": 'キャッシュの扱いを指定するヘッダーです。検証エラーの返し方は変わりません。',
    "Accept: 'text/html'": 'HTMLを求めると、Laravelは通常の画面向けにリダイレクトで応答します。',
  },
  'bmi2-api-i-2': {
    'body.title': 'エラー文はerrorsの下に項目名ごとに入ります。最上位にtitleはありません。',
    'body.message.title': 'messageは全体の要約の文字列です。項目ごとのエラーを持つオブジェクトではありません。',
    'response.errors.title': 'responseはjson()で読む前の応答オブジェクトで、errorsを持ちません。読み取ったbodyを使います。',
  },
  'bmi2-api-i-3': {
    'bodyにJSONで入れる': 'fetchはGETにbodyを付けるとエラーにします。GETの条件はURLのクエリで送ります。',
    'Content-Typeヘッダーに入れる': 'Content-Typeは本文の形式を表すヘッダーです。検索語を入れる場所ではありません。',
    "methodを'SEARCH'にする": '一般的なAPIで、検索のためにHTTPメソッドを変えることはありません。取得はGETのまま、条件はクエリで送ります。',
  },
  'bmi2-api-i-4': {
    'Content-Typeを指定していない': 'Content-Typeは本文を送るときのヘッダーです。この取得でundefinedになる原因ではありません。',
    'GETで取得している': '1件の取得にGETを使うのは正しい方法です。問題はjson()のPromiseをawaitしていないことです。',
    'JSON.stringifyを使っていない': 'JSON.stringifyは送信時にオブジェクトを文字列へ変換するものです。受信したデータを読むときは使いません。',
  },
  'bmi2-api-i-5': {
    'Accept: token': 'Acceptは受け取りたい応答の形式を伝えるヘッダーです。認証には使われません。',
    'Content-Type: token': 'Content-Typeは本文の形式を伝えるヘッダーです。トークンを入れてもサーバーは認証に使いません。',
    'URLの末尾に#tokenを付ける': '#以降のフラグメントはサーバーへ送られません。トークンがサーバーに届きません。',
  },
};
