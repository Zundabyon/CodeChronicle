// Dungeon guides' lines that name the framework (Rails).
export const guideLines = {
  // What the adventurer by each dungeon's spring reminds you of.
  advice: {
    c: ['newは登録フォームを表示するだけ。POSTを受けるcreateが入力を検証し、新しい記録を保存する。', '保存に失敗したら、入力エラーを直してもう一度。フォームを開いた回数だけ記録が増えることはない。'],
    r: ['indexは一覧、showは特定の1件。画面が似ていても、受け取る対象と渡すデータの形が違う。', '見つからないIDを指定されたとき、findは例外を起こして404になる。別の村人の記録を代わりに見せないことが大切だ。'],
    u: ['editは現在の値が入った編集画面を表示する。PATCHやPUTを受けるupdateで、検証した変更を保存する。', '住所を直す前に、誰の住所かIDで確かめよう。update_allのような条件のない一括更新は、村じゅうの住所を書き換えてしまう。'],
    d: ['destroyは対象を特定して削除する処理。確認画面を表示しただけでは、名簿を消さない。', '同姓同名でも別の村人かもしれない。消すべき重複行のIDを確かめ、残す記録が残ったかも確認しよう。'],
  } as Record<'c' | 'r' | 'u' | 'd', string[]>,
  apiTraveler: [
    'ここで学ぶのは、HTMLの画面を持つ通常のリソースだ。',
    'APIだけのアプリでは、フォーム画面を表示するnewとeditを除いた五つになる。保存用のcreateとupdateは残る。',
    '七つの名前を暗記するだけでなく、画面を開く操作とデータを書き換える操作を区別しよう。',
  ],
  resourceIntro: 'この旅は画面を持つ通常のresourcesを学ぶ。C・R・U・Dの四つの操作を、Railsでは七つのアクションに分けている。',
};
