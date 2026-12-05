import type { ConceptId } from '../classify';

// Hints the story bosses show, written in Laravel's terms. Another backend pack writes its own.
export const bossHints: Partial<Record<ConceptId | 'advanced', string>> = {
  'crud-read': '読解の書庫の石板：番号なしの GET は一覧の index、番号付きの GET は1件の show。どちらも読むだけで記録は変わらない。',
  'crud-create': '創生の工房の石板：create はフォームを開くだけ。store は検証を通った入力だけを新しい1行として保存する。',
  'crud-update': '改変の回廊の石板：edit で対象を確かめ、IDを指定した update でその行だけを書き換える。条件のない更新は全行に届く。',
  'crud-delete': '忘却の墓所の石板：控えと照合したIDだけを destroy で消す。消した行は戻らない。',
  crud: '四つの記憶を思い出そう：一覧と詳細は読むだけ、フォームを開くだけでも変わらない。保存・更新・削除はどの行に届くかを確かめる。',
  advanced: '図鑑の牙が食い込む……。落ち着いて、問いの条件を一つずつ確かめよう。',
  'n-plus-one': '学者の覚え書き：ループの中で毎回つながりを辿ると、件数ぶん問い合わせが増える。with でまとめて先に読み込めば2回で済む。',
  'http-authz': '学者の覚え書き：401は名乗っていない（誰か分からない）、403は名乗ったうえで許されない。認可は Policy に書き、authorize で門を閉じる。',
  'crud-review': 'ふり返りの石板：名前ではなく中身で役割を見る。取り出す番号・絞り込み・保存の有無を一つずつ確かめよう。',
};
