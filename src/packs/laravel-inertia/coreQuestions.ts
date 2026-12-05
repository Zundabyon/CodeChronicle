import type { Difficulty, Question } from '../../content';

const choice = (id: string, difficulty: Difficulty, topic: Question['topic'], prompt: string, options: [string,string,string,string], answer: number, explanation: string, extra: Partial<Question> = {}): Question => ({ id, difficulty, topic, kind: 'choice', prompt, options, answer, reveal: options[answer], explanation, ...extra });
export const coreQuestions: Question[] = [

  choice('i-b-1','beginner','connection','InertiaでLaravelからフロントのページへ渡す値は何と呼ぶ？',['props','migration','stylesheet','ref'],0,'Inertiaのページへ渡したデータはpropsとして受け取ります。',{inertia:true}),
  choice('i-b-2','beginner','connection','Inertiaで画面を表示する際、Laravel側が指定するものは？',['ページコンポーネント名','DOMの座標','CSSの画素数','ブラウザの履歴番号'],0,'サーバ側がページ名とpropsを返し、対応する画面を表示します。',{inertia:true}),
  choice('i-i-1','intermediate','connection','Inertiaのページ遷移で、通常のAPI JSONだけを返す代わりに使うものは？',['Inertiaレスポンス','CSSファイル','マイグレーション','コンソールログ'],0,'Inertiaはページ名とpropsを含む応答でサーバと画面をつなぎます。',{inertia:true}),
  choice('i-i-2','intermediate','connection','Inertiaページのpropsの型を決める主な利点は？',['受け取るデータの形を確認できる','DBが自動で消える','CSSが不要になる','通信が必ずゼロになる'],0,'TypeScriptの型でページが期待するデータを明確にできます。',{inertia:true}),
  choice('i-a-1','advanced','connection','Inertiaページへ渡すデータで優先すべき設計は？',['画面に必要な値だけ渡す','全モデルの全属性を常に渡す','DB接続情報も渡す','型をすべてanyにする'],0,'ページに不要な値や非公開情報を渡さないようにします。',{inertia:true}),
  choice('i-a-2','advanced','connection','フォームの検証エラーを画面に示すとき重要なのは？',['各入力と対応するエラーを表示する','すべて成功扱いにする','エラーをログだけに残す','フォームを消す'],0,'ユーザーが修正箇所を分かるよう、入力ごとにエラーを伝えます。',{inertia:true}),
];
