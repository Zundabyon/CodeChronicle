import type { Difficulty, Question } from '../../content';

const choice = (id: string, difficulty: Difficulty, topic: Question['topic'], prompt: string, options: [string, string, string, string], answer: number, explanation: string, extra: Partial<Question> = {}): Question => ({ id, difficulty, topic, kind: 'choice', prompt, options, answer, reveal: options[answer], explanation, ...extra });
export const battleQuestionsCore: Question[] = [

  // API 初級（api-b-1〜2に対応）
  choice('bc2-api-b-1', 'beginner', 'connection', 'JSONで文字列の値を囲む記号は？', ["シングルクォート（'）", 'バッククォート（`）', '囲まない', 'ダブルクォート（"）'], 3, 'JSONの文字列とキーは必ずダブルクォートで囲みます。JavaScriptでは使えるシングルクォートやバッククォートは、JSONでは不正な形式です。', { inertia: false }),
  choice('bc2-api-b-2', 'beginner', 'connection', 'APIがHTTPステータス404を返した。意味は？', ['指定した対象が見つからない', '作成に成功した', 'サーバー内部でエラーが起きた', 'ログインが必要'], 0, '404 Not Foundは、URLやIDに対応するものがないことを表します。作成成功は201、サーバー内部のエラーは500、認証が必要なときは401です。', { inertia: false }),

  // API 中級（api-i-1〜2に対応）
  choice('bc2-api-i-1', 'intermediate', 'connection', 'const res = await fetch(url) の後、res.json() が返すものは？', ['解析済みのオブジェクト（すぐ使える）', '解析結果になるPromise（awaitが必要）', 'JSONの文字列', '同じResponseオブジェクト'], 1, 'json()は本文を読み終えてから解析するため、Promiseを返します。awaitせずに使うと、データではなくPromiseを扱ってしまいます。文字列が欲しい場合はtext()です。', { inertia: false }),
  choice('bc2-api-i-2', 'intermediate', 'connection', 'http://localhost:5173 の画面から http://localhost:8000 のAPIへfetchしたら、ブラウザに止められた。主にサーバー側で設定するものは？', ['Content-Typeをtext/htmlにする', 'マイグレーションを実行する', 'CORSで画面のオリジンを許可する', 'CSSの読み込み順を変える'], 2, 'ポートが違うと別のオリジンになり、APIがCORSで許可しない限り、ブラウザは応答を画面に渡しません。Content-TypeやDB、CSSはこの制限と関係ありません。', { inertia: false }),

  // API 上級（api-a-1〜2に対応）
  choice('bc2-api-a-1', 'advanced', 'connection', '別オリジンの画面から、Cookieによるセッション認証のAPIをfetchで呼ぶ。Cookieを送るためのfetchの指定は？', ["mode: 'no-cors'", "cache: 'no-store'", "headers: { Accept: 'text/html' }", "credentials: 'include'"], 3, "credentials: 'include'で別オリジンにもCookieを送ります。サーバー側もCORSで資格情報の送信を許可する必要があります。no-corsは応答を読めなくし、cacheとAcceptは認証情報の送信に関係しません。", { inertia: false }),
  choice('bc2-api-a-2', 'advanced', 'connection', '「注文する」のPOSTがタイムアウト後に自動で再送され、注文が2件登録された。再送しても安全にする設計は？', ['要求ごとの一意なキーを送り、サーバーで同じ要求かを判定する', 'ボタンを押せなくするだけにする', 'POSTをGETに変える', 'タイムアウトを無くす'], 0, '同じキーの要求をサーバーが2回目以降として処理しなければ、再送しても1件だけになります。ボタンの無効化は自動の再送を防げず、GETは状態を変える操作に適しません。タイムアウトを無くしても通信の途切れは起こり得ます。', { inertia: false }),
];

export const battleQuestionsCoreReasons: Record<string, Record<string, string>> = {
  'bc2-api-b-1': { "シングルクォート（'）": 'JavaScriptでは使えますが、JSONの文字列には使えません。ダブルクォートで囲みます。', 'バッククォート（`）': 'バッククォートはJavaScriptのテンプレートリテラルの記号で、JSONでは不正です。', '囲まない': 'JSONの文字列は囲まないと解析できません。囲まずに書けるのは数値や真偽値です。' },
  'bc2-api-b-2': { '作成に成功した': '作成に成功したときは、201 Createdなどを返します。', 'サーバー内部でエラーが起きた': 'サーバー内部のエラーは500番台です。404は対象が見つからないことを表します。', 'ログインが必要': 'ログインが必要なときは401です。404とは意味が違います。' },
  'bc2-api-i-1': { '解析済みのオブジェクト（すぐ使える）': 'json()は本文を読み終えるのを待つため、Promiseを返します。awaitしてからデータとして使います。', 'JSONの文字列': 'json()は文字列ではなく、解析した結果を返します。文字列が欲しいならtext()です。', '同じResponseオブジェクト': 'json()はResponseそのものではなく、本文を解析した結果になるPromiseを返します。' },
  'bc2-api-i-2': { 'Content-Typeをtext/htmlにする': '形式を変えても、別のオリジンへのアクセス制限は解けません。', 'マイグレーションを実行する': 'DBの構造とは関係なく、ブラウザがオリジンの違いで止めています。', 'CSSの読み込み順を変える': 'CSSは見た目の指定で、通信の許可には関係しません。' },
  'bc2-api-a-1': { "mode: 'no-cors'": 'no-corsにすると応答の中身を読めなくなるため、APIの結果を使えません。', "cache: 'no-store'": 'cacheはキャッシュの扱いを決める指定です。Cookieを送るかどうかは変わりません。', "headers: { Accept: 'text/html' }": 'Acceptは受け取りたい形式を伝えるヘッダーで、Cookieの送信とは関係ありません。' },
  'bc2-api-a-2': { 'ボタンを押せなくするだけにする': '人の連打は防げますが、通信の自動再送は防げません。', 'POSTをGETに変える': 'GETはデータを読むための操作です。注文のように状態を変える処理には使いません。', 'タイムアウトを無くす': '通信が途中で切れることは防げないため、再送による二重登録の対策になりません。' },
};
