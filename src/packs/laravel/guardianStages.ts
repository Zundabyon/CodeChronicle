// The ruin guardian's repairs (chapter one boss), written in Laravel's terms: one command per guard.
export const guardianStages = [
  {
    title: '失われた処理',
    prompt: '守護者がNoteControllerのファイルを消した。ルートは残っている。標準のコントローラを生成して、処理の入口を取り戻そう。',
    code: "Target class [App\\Http\\Controllers\\NoteController] does not exist.\n確認：app/Http/Controllers/NoteController.php がない。",
    reveal: 'php artisan make:controller NoteController',
    explanation: 'make:controller はコントローラの雛形を生成します。ルートを調べるだけでは、消えたファイルは戻りません。実際の開発では、元の処理も復元する必要があります。',
    hints: ['ルートではなく、リクエストを処理するクラスが失われています。Artisanの生成コマンドを使おう。', 'php artisan make:controller 名前 の形です。必要なクラス名は NoteController。'],
    restored: 'NoteControllerの雛形が戻った！ 守護者の第一の防御が崩れた。',
  },
  {
    title: '空になった記録庫',
    prompt: '今度はnotesテーブルがない。テーブル定義のマイグレーションは用意されているが、まだ実行されていない。開発用DBへ適用しよう。',
    code: "SQLSTATE: no such table: notes\nDB接続：正常 / データ：空\ncreate_notes_table：Pending（内容は確認済み）",
    reveal: 'php artisan migrate',
    explanation: 'migrate は未実行のマイグレーションを適用します。migrate:status は確認だけ、make:migration は定義ファイルの生成だけです。fresh や refresh は既存のテーブルを作り直すので、今回の操作とは区別します。',
    hints: ['定義はすでにあります。生成や確認ではなく、未実行の定義をDBへ適用しよう。', 'php artisan migrate を使います。:status を付けると確認だけになってしまいます。'],
    restored: 'notesテーブルが作成された！ 守護者の第二の防御が崩れた。',
  },
  {
    title: '古い設定の封印',
    prompt: '開発環境の.envを直したのに、古いアプリ名が表示される。設定キャッシュが原因と確認できた。他のキャッシュは残して、設定キャッシュだけを消そう。',
    code: '.env の APP_NAME：RoadOfEngineer\nconfig("app.name")：CodeChronicle\nbootstrap/cache/config.php：存在する',
    reveal: 'php artisan config:clear',
    explanation: 'config:clear は設定キャッシュを削除し、新しい設定を読み込めるようにします。cache:clear はアプリのデータキャッシュで、設定キャッシュとは別です。optimize:clear は他のキャッシュも消すため、今回の条件には合いません。',
    hints: ['アプリのデータではなく、設定（config）のキャッシュを解除します。', 'php artisan config:clear の形です。cache:clear とは対象が違います。'],
    restored: '新しい設定が読み込まれた！ 最後の防御を崩し、知識の扉を開こう。',
  },
] as const;
