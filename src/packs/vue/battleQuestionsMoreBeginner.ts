import type { Difficulty, Question } from '../../content';

// options[0]を正解として書き、slotで表示位置を指定する（バッチ内で0〜3を均等に分散）。
const choice = (
  id: string, difficulty: Difficulty, topic: Question['topic'], prompt: string,
  options: [string, string, string, string], explanation: string,
  extra: Partial<Question>, slot: number,
): Question => {
  const shuffled: [string, string, string, string] = [...options];
  [shuffled[0], shuffled[slot]] = [shuffled[slot], shuffled[0]];
  return { id, difficulty, topic, kind: 'choice', prompt, options: shuffled, answer: slot, reveal: shuffled[slot], explanation, ...extra };
};
export const battleQuestionsMoreBeginner: Question[] = [

  // Vue（v-b-5〜v-b-9に対応）
  choice('bmb2-v-b-5', 'beginner', 'frontend', 'v-forで投稿を表示するとき、各投稿が何番目か（index）も受け取る書き方は？', ['v-for="(post, index) in posts"', 'v-for="(index, post) in posts"', 'v-if="(post, index) in posts"', 'v-model="(post, index) in posts"'], 'v-forでは1つ目に要素、2つ目に位置の番号を受け取ります。順番を逆にすると、indexという名前の変数に投稿が入ります。v-ifは条件表示、v-modelは入力の同期で、繰り返しには使いません。', { track: 'vue' }, 2),
  choice('bmb2-v-b-6', 'beginner', 'frontend', '投稿本文を複数行で入力する<textarea>を、refのbodyと同期する書き方は？', ['<textarea v-model="body"></textarea>', '<textarea>{{ body }}</textarea>', '<textarea :model="body"></textarea>', '<textarea @model="body"></textarea>'], 'textareaもv-modelで同期します。textareaの中に{{ body }}と書いても補間されません。:modelや@modelはmodelという属性やイベントの指定になり、入力を同期しません。', { track: 'vue' }, 3),
  choice('bmb2-v-b-7', 'beginner', 'frontend', '投稿が0件のときはv-ifで案内を出し、それ以外のときは一覧を出したい。一覧の要素に付けるディレクティブは？', ['v-else', 'v-else-if', 'v-show', 'v-once'], 'v-elseはすぐ前のv-ifが偽のときに表示され、条件式は書きません。v-else-ifは別の条件を書くときに使います。v-showやv-onceはv-ifとの組み合わせを作りません。', { track: 'vue' }, 0),
  choice('bmb2-v-b-8', 'beginner', 'frontend', 'post.pinnedがtrueの投稿カードだけにクラスpinnedを付けるVueの指定は？', [':class="{ pinned: post.pinned }"', ':class="{ post.pinned: pinned }"', 'class="{ pinned: post.pinned }"', '@class="{ pinned: post.pinned }"'], ':classにオブジェクトを渡すと、値がtrueのキーがクラス名として付きます。キーと値を逆にすると成り立ちません。:のないclassは文字列のまま、@はイベントの指定です。', { track: 'vue' }, 1),
  choice('bmb2-v-b-9', 'beginner', 'frontend', '「読み込み中…」の要素を消さずに残したまま、loadingの値に合わせて表示と非表示を切り替えるディレクティブは？', ['v-show', 'v-if', 'v-for', 'v-model'], 'v-showは要素を残し、CSSのdisplayで表示を切り替えます。v-ifは条件が偽のとき要素そのものを描画しません。v-forは繰り返し、v-modelは入力の同期です。', { track: 'vue' }, 2),
];

export const battleQuestionsMoreBeginnerReasons: Record<string, Record<string, string>> = {
  'bmb2-v-b-5': { 'v-for="(index, post) in posts"': 'v-forは1つ目に要素、2つ目に番号を受け取ります。この順番では、indexという名前の変数に投稿が入ってしまいます。', 'v-if="(post, index) in posts"': 'v-ifは条件によって表示するかどうかを決めるもので、配列を繰り返しません。繰り返しにはv-forを使います。', 'v-model="(post, index) in posts"': 'v-modelは入力欄と値を同期するためのもので、繰り返し表示には使えません。繰り返しはv-forです。' },
  'bmb2-v-b-6': { '<textarea>{{ body }}</textarea>': 'textareaの中に書いた{{ body }}は補間されず、入力とも同期しません。Vueではtextareaにもv-modelを使います。', '<textarea :model="body"></textarea>': ':modelはmodelという属性に値を渡すだけで、入力した内容はbodyへ戻りません。双方向の同期にはv-modelです。', '<textarea @model="body"></textarea>': '@はイベントを受け取る記法で、modelというイベントは入力の同期を行いません。v-modelを使います。' },
  'bmb2-v-b-7': { 'v-else-if': 'v-else-ifは別の条件式を書くときに使います。「それ以外すべて」を表すには条件のいらないv-elseです。', 'v-show': 'v-showは自分の条件で表示を切り替えるだけで、直前のv-ifと組み合わせて「それ以外」を表しません。', 'v-once': 'v-onceは一度だけ描画し、その後は更新しない指定です。条件による出し分けとは関係ありません。' },
  'bmb2-v-b-8': { ':class="{ post.pinned: pinned }"': 'オブジェクトのキーがクラス名、値が付けるかどうかの条件です。キーと値が逆なうえ、post.pinnedはキーとして書けません。', 'class="{ pinned: post.pinned }"': ':のないclassはデータと結び付かず、書いた文字がそのままクラス名になります。条件で付けるには:classを使います。', '@class="{ pinned: post.pinned }"': '@はイベントを受け取る記法で、クラスを付ける指定ではありません。クラスの結び付けは:classです。' },
  'bmb2-v-b-9': { 'v-if': 'v-ifは条件が偽のとき要素そのものを描画しません。要素を残したまま表示を切り替えるのはv-showです。', 'v-for': 'v-forは配列などを繰り返し表示するためのもので、表示・非表示の切り替えには使いません。', 'v-model': 'v-modelは入力欄と値を同期するためのもので、要素の表示・非表示は切り替えません。' },
};
