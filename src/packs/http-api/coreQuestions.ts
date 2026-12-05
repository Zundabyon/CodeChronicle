import type { Difficulty, Question } from '../../content';

const choice = (id: string, difficulty: Difficulty, topic: Question['topic'], prompt: string, options: [string,string,string,string], answer: number, explanation: string, extra: Partial<Question> = {}): Question => ({ id, difficulty, topic, kind: 'choice', prompt, options, answer, reveal: options[answer], explanation, ...extra });
export const coreQuestions: Question[] = [

  choice('api-b-1','beginner','connection','フロントとLaravelをAPIでつなぐとき、一般的な応答形式は？',['JSON','PNG','CSS','TSX'],0,'JSONはフロントとサーバのデータ交換で広く使われます。',{inertia:false}),
  choice('api-b-2','beginner','connection','一覧データを取得するHTTPメソッドは通常どれ？',['GET','POST','PATCH','DELETE'],0,'取得には通常GETを使います。',{inertia:false}),
  choice('api-i-1','intermediate','connection','fetchでJSON応答を読む処理は？',['response.json()','response.css()','response.tsx()','response.migrate()'],0,'fetchのResponseからJSON本文を読むにはjson()を呼びます。',{inertia:false}),
  choice('api-i-2','intermediate','connection','API通信中に画面で管理したい状態は？',['読み込み中と失敗','文字色だけ','端末の時刻だけ','コンポーネント名だけ'],0,'通信には待機と失敗があるため、画面でも状態を分けます。',{inertia:false}),
  choice('api-a-1','advanced','connection','APIが401を返した。まず確認すべき意味は？',['認証が必要、または認証できない','必ずサーバが落ちた','CSSに構文エラー','JSON配列が空'],0,'401は認証に関するHTTPステータスです。',{inertia:false}),
  choice('api-a-2','advanced','connection','APIへの書き込みでフロント側だけの検証では足りない理由は？',['サーバへ直接リクエストできるから','TypeScriptが無効になるから','画面が必ず白くなるから','GETしか使えないから'],0,'クライアント側を迂回できるため、サーバ側でも検証します。',{inertia:false}),
];
