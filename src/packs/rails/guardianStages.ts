// The ruin guardian's repairs (chapter one boss), written in Rails' terms: one command per guard.
export const guardianStages = [
  {
    title: '失われた処理',
    prompt: '守護者がNotesControllerのファイルを消した。ルートは残っている。標準のコントローラを生成して、処理の入口を取り戻そう。',
    code: 'uninitialized constant NotesController\n確認：app/controllers/notes_controller.rb がない。',
    reveal: 'bin/rails generate controller Notes',
    explanation: 'generate controller はコントローラの雛形を生成します。名前は複数形の Notes を渡すと NotesController ができます。ルートを調べるだけでは、消えたファイルは戻りません。実際の開発では、元の処理も復元する必要があります。',
    hints: ['ルートではなく、リクエストを処理するクラスが失われています。Railsの生成コマンドを使おう。', 'bin/rails generate controller 名前 の形です。渡す名前は Notes（Controller は付けない）。'],
    restored: 'NotesControllerの雛形が戻った！ 守護者の第一の防御が崩れた。',
  },
  {
    title: '空になった記録庫',
    prompt: '今度はnotesテーブルがない。テーブル定義のマイグレーションは用意されているが、まだ実行されていない。開発用DBへ適用しよう。',
    code: 'ActiveRecord::PendingMigrationError: Migrations are pending.\nDB接続：正常 / データ：空\ncreate_notes：down（内容は確認済み）',
    reveal: 'bin/rails db:migrate',
    explanation: 'db:migrate は未実行のマイグレーションを適用します。db:migrate:status は確認だけ、generate migration は定義ファイルの生成だけです。db:reset や db:migrate:reset は既存のテーブルを作り直すので、今回の操作とは区別します。',
    hints: ['定義はすでにあります。生成や確認ではなく、未実行の定義をDBへ適用しよう。', 'bin/rails db:migrate を使います。:status を付けると確認だけになってしまいます。'],
    restored: 'notesテーブルが作成された！ 守護者の第二の防御が崩れた。',
  },
  {
    title: '古い設定の封印',
    prompt: '開発環境の config/application.rb を直したのに、古い設定のまま動いている。config の変更はサーバーを起動し直すまで読み込まれない。他のものは消さずに、サーバーだけを再起動しよう。',
    code: 'config/application.rb：直した\n画面：古い設定のまま\nサーバー：起動したまま（再起動していない）',
    reveal: 'bin/rails restart',
    explanation: 'bin/rails restart は動いているサーバーに再起動を頼みます（tmp/restart.txt を更新する）。tmp:clear は一時ファイルを消すだけで、読み込み済みの設定は変わりません。db:reset はデータベースを作り直すので、今回の目的とは関係ありません。',
    hints: ['データや一時ファイルではなく、サーバーに設定を読み直させます。', 'bin/rails restart の形です。tmp:clear とは目的が違います。'],
    restored: '新しい設定が読み込まれた！ 最後の防御を崩し、知識の扉を開こう。',
  },
] as const;

/** Grades a typed repair command; equivalent forms are recognized, and nothing is ever run. */
export function gradeRepair(stage: number, input: string): { correct: boolean; reason: string } {
  const tokens = input.trim().split(/\s+/).map(token => token.replace(/^(['"])(.*)\1$/, '$2'));
  const head = tokens.shift();
  if (head !== 'bin/rails' && head !== './bin/rails' && head !== 'rails') return { correct: false, reason: 'Railsのコマンドで操作します。bin/rails に続けてコマンドを入力しよう。' };
  const args = tokens.filter(token => token !== '--quiet' && token !== '-q');
  const valid = stage === 0 ? args.length === 3 && ['generate', 'g'].includes(args[0]) && args[1] === 'controller' && ['Notes', 'notes'].includes(args[2])
    : stage === 1 ? args.length === 1 && args[0] === 'db:migrate'
    : args.length === 1 && args[0] === 'restart';
  if (valid) return { correct: true, reason: guardianStages[stage].restored };
  const reason = stage === 0 ? '今回はNotesControllerの標準の雛形が必要です。generate controller に渡す名前（Notes）と生成方法を確認しよう。'
    : stage === 1 ? '必要なのは未実行のマイグレーションの適用です。確認だけの操作や、テーブルを作り直す操作とは違います。'
    : 'サーバーの再起動だけが対象です。一時ファイルの削除や、データベースを作り直す操作とは区別しよう。';
  return { correct: false, reason };
}
