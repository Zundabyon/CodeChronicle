// Room names in the CRUD dungeons; the suffix names the framework's action for that room (Rails).
export const roomNames: Record<'c' | 'r' | 'u' | 'd', string[]> = {
  c: ['登録画面の間：new','入力と検証の間：create','保存結果の間：create','失敗と再入力の間','登録をつなぐ実践の間'],
  r: ['一覧の間：index','一覧と条件の間：index','詳細の間：show','存在しない記録の間','読む流れの実践の間'],
  u: ['編集画面の間：edit','変更を検証する間：update','対象を絞る間：update','保存結果を確かめる間','編集をつなぐ実践の間'],
  d: ['削除対象を選ぶ間','削除リクエストの間：destroy','対象を絞る間：destroy','削除結果を確かめる間','残す記録を守る実践の間'],
};
