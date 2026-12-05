import type { Difficulty, Question } from '../../content';

const choice = (id: string, difficulty: Difficulty, topic: Question['topic'], prompt: string, options: [string,string,string,string], answer: number, explanation: string, extra: Partial<Question> = {}): Question => ({ id, difficulty, topic, kind: 'choice', prompt, options, answer, reveal: options[answer], explanation, ...extra });
const cli = (id: string, difficulty: Difficulty, topic: Question['topic'], prompt: string, accepted: string[], explanation: string, extra: Partial<Question> = {}): Question => ({ id, difficulty, topic, kind: 'cli', prompt, accepted, reveal: accepted[0], explanation, ...extra });

export const coreQuestions: Question[] = [

  choice('l-b-1','beginner','laravel','LaravelでURLと処理を結びつける設定は？',['ルート','コンポーネント','props','ref'],0,'ルートはリクエストの行き先を定義します。'),
  choice('l-b-2','beginner','laravel','HTTPリクエストを受け、処理をまとめるクラスは？',['コントローラ','コンポーネント','スタイルシート','型エイリアス'],0,'コントローラはリクエストへの応答処理を整理します。'),
  choice('l-b-3','beginner','laravel','入力値が条件を満たすか確認する処理は？',['バリデーション','レンダリング','スタイリング','マウント'],0,'バリデーションは入力の形式や必須条件を確かめます。'),
  cli('l-b-cli','beginner','laravel','LaravelのCLIで使う実行ファイル名を入力せよ。',['artisan','php artisan'],'artisanはLaravelのコマンドラインツールです。'),
  cli('l-b-cli-2','beginner','laravel','Artisanで利用可能なコマンドの一覧を表示するコマンドを入力せよ。',['php artisan list','artisan list'],'listで使えるArtisanコマンドを確認できます。'),
  cli('l-b-cli-3','beginner','laravel','Artisanコマンドのヘルプを表示するコマンドを入力せよ。',['php artisan help','artisan help'],'helpでコマンドの説明や引数を確認できます。'),
  choice('l-i-1','intermediate','laravel','フォーム入力を保存する前にまず行うべきことは？',['バリデーション','CSSの変更','ブラウザ再起動','ルート削除'],0,'サーバ側で入力を検証してから利用します。'),
  choice('l-i-2','intermediate','laravel','データベースのテーブル構造の変更履歴を管理するものは？',['マイグレーション','props','TSX','Fragment'],0,'マイグレーションはDBスキーマの変更をコードで管理します。'),
  choice('l-i-3','intermediate','laravel','このルートが受け付けるHTTPメソッドは？',['GET','POST','PUT','DELETE'],1,'Route::postはPOSTリクエストを扱います。',{code:"Route::post('/notes', [NoteController::class, 'store']);"}),
  cli('l-i-cli','intermediate','laravel','Laravelの登録済みルートを一覧表示するコマンドを入力せよ。',['php artisan route:list','artisan route:list'],'route:listでルート一覧を確認できます。'),
  cli('l-i-cli-2','intermediate','laravel','PostControllerを作成するArtisanコマンドを入力せよ。',['php artisan make:controller PostController','artisan make:controller PostController'],'make:controllerでコントローラの雛形を作れます。'),
  cli('l-i-cli-3','intermediate','laravel','マイグレーションの適用状況を表示するコマンドを入力せよ。',['php artisan migrate:status','artisan migrate:status'],'migrate:statusで各マイグレーションの実行状態を確認できます。'),
  choice('l-a-1','advanced','laravel','閲覧権限を複数のルートへ共通で適用したい。適切な場所は？',['ミドルウェア','CSS','コンポーネント名','マイグレーション名'],0,'ミドルウェアはルートの前後で共通のリクエスト処理を担います。'),
  choice('l-a-2','advanced','laravel','入力値を画面へ戻す前に考慮すべきものは？',['型と公開してよいデータの範囲','変数名の長さだけ','画面の色だけ','配列の順序だけ'],0,'応答では必要なデータだけを渡し、型と公開範囲を意識します。'),
  choice('l-a-3','advanced','laravel','レコードが見つからない場合に404として扱いやすい取得は？',['findOrFail','all','count','pluck'],0,'findOrFailは対象がなければモデル未発見の例外を投げます。'),
  cli('l-a-cli','advanced','laravel','Laravelの未実行マイグレーションを実行するコマンドを入力せよ。',['php artisan migrate','artisan migrate'],'migrateで未実行のマイグレーションを適用します。'),
  cli('l-a-cli-2','advanced','laravel','指定した名前でForm Requestを作成するArtisanコマンドを入力せよ。',['php artisan make:request StorePostRequest','artisan make:request StorePostRequest'],'make:requestでバリデーション用のForm Requestクラスを作れます。'),
  cli('l-a-cli-3','advanced','laravel','ルートキャッシュを削除するArtisanコマンドを入力せよ。',['php artisan route:clear','artisan route:clear'],'route:clearは生成済みのルートキャッシュを削除します。'),
];
