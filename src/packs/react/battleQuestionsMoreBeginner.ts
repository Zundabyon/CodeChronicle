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
  // React（r-b-5〜r-b-9に対応）
  choice('bmb2-r-b-5', 'beginner', 'frontend', '投稿の配列から、ピン留め（pinnedがtrue）の投稿だけを集めた新しい配列を作るメソッドは？', ['filter', 'map', 'find', 'some'], 'filterは条件を満たす要素をすべて残した新しい配列を返します。mapは各要素の変換、findは最初の1件だけ、someは「1件でもあるか」の真偽値を返します。', { track: 'react' }, 1),
  choice('bmb2-r-b-6', 'beginner', 'frontend', '「公開する」チェックボックスのオン・オフをstateのisPublicと同期したい。valueの代わりにisPublicを渡す属性は？', ['checked', 'value', 'selected', 'defaultChecked'], 'チェックボックスのオン・オフはcheckedで指定し、onChangeでe.target.checkedをsetterへ渡します。valueは送信される値、selectedは<option>用、defaultCheckedは最初の表示だけを決めて以後stateと同期しません。', { track: 'react' }, 2),
  choice('bmb2-r-b-7', 'beginner', 'frontend', 'ログイン中（isLoggedInがtrue）のときだけ投稿ボタンを表示するTSXは？', ['{isLoggedIn && <button>投稿</button>}', '{isLoggedIn || <button>投稿</button>}', '<button v-if="isLoggedIn">投稿</button>', '{if (isLoggedIn) <button>投稿</button>}'], '&&は左がtrueのときだけ右の要素を表示します。||は逆にfalseのときに表示します。v-ifはVueの記法で、JSXの波括弧の中にはif文を書けません。', { track: 'react' }, 3),
  choice('bmb2-r-b-8', 'beginner', 'frontend', '入力欄に1文字打つたびに、入力された値をsetTitleでstateへ入れたい。<input>に付けるReactのイベントは？', ['onChange', 'onClick', 'onSubmit', 'onBlur'], 'ReactのonChangeは、入力欄の値が1文字変わるたびに呼ばれます。onClickは入力欄をクリックしたとき、onSubmitはフォームを送信したとき、onBlurは入力欄から離れたときだけ呼ばれます。', { track: 'react' }, 0),
  choice('bmb2-r-b-9', 'beginner', 'frontend', '投稿の画像をpost.imageUrlのURLで表示するTSXは？', ['<img src={post.imageUrl} />', '<img src="post.imageUrl" />', '<img src="{post.imageUrl}" />', '<img :src="post.imageUrl" />'], '属性に変数の値を渡すときは、引用符を付けずに波括弧で囲みます。引用符で囲むと「post.imageUrl」などの文字そのものがURLになります。:srcはVueの記法です。', { track: 'react' }, 1),
];

export const battleQuestionsMoreBeginnerReasons: Record<string, Record<string, string>> = {
  'bmb2-r-b-5': { 'map': 'mapは各要素を別の値へ変換し、要素の数は変わりません。条件に合う投稿だけを残すにはfilterを使います。', 'find': 'findは条件に合う最初の1件だけを返し、配列にはなりません。ピン留めの投稿をすべて集めるにはfilterです。', 'some': 'someは条件に合う要素が1件でもあるかをtrue/falseで返すだけです。投稿を集めた配列は作りません。' },
  'bmb2-r-b-6': { 'value': 'チェックボックスのvalueは、送信時に使う値です。オン・オフの状態はcheckedで指定します。', 'selected': 'selectedは<select>の中の<option>で選択を表す属性です。チェックボックスのオン・オフにはcheckedを使います。', 'defaultChecked': 'defaultCheckedは最初の表示だけを決め、その後はstateと同期しません。常にisPublicと合わせるにはcheckedです。' },
  'bmb2-r-b-7': { '{isLoggedIn || <button>投稿</button>}': '||は左がfalseのときに右を表示するため、ログインしていないときにボタンが出ます。trueのときだけ表示するには&&です。', '<button v-if="isLoggedIn">投稿</button>': 'v-ifはVueのテンプレートの記法で、ReactのJSXでは条件表示として働きません。JSXでは{isLoggedIn && ...}のように式で書きます。', '{if (isLoggedIn) <button>投稿</button>}': 'JSXの波括弧の中には式しか書けず、if文はそのまま書けません。条件表示には&&や三項演算子を使います。' },
  'bmb2-r-b-8': { 'onClick': 'onClickは入力欄をクリックしたときに呼ばれます。文字を打っても呼ばれないので、入力した値をstateへ入れられません。', 'onSubmit': 'onSubmitは<form>を送信したときのイベントです。1文字打つたびには呼ばれません。', 'onBlur': 'onBlurは入力欄から離れたときに1回呼ばれるだけです。打つたびに値を入れるにはonChangeです。' },
  'bmb2-r-b-9': { '<img src="post.imageUrl" />': '引用符で囲むと「post.imageUrl」という文字そのものがURLになります。変数の値を渡すには波括弧を使います。', '<img src="{post.imageUrl}" />': '引用符の中の波括弧は式にならず、ただの文字として扱われます。src={post.imageUrl}と引用符なしで書きます。', '<img :src="post.imageUrl" />': ':srcはVueの属性バインドの記法です。ReactのJSXでは波括弧で値を渡します。' },
};
