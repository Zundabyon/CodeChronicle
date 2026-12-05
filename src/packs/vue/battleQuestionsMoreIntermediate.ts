import type { Difficulty, Question } from '../../content';

// 正解位置を0→1→2→3の順に回し、バッチ内で偏らないようにする。
let ordinal = 5;
const choice = (
  id: string, difficulty: Difficulty, topic: Question['topic'], prompt: string,
  options: [string, string, string, string], answer: number, explanation: string,
  extra: Partial<Question> = {},
): Question => {
  const slot = ordinal++ % 4;
  const shuffled: [string, string, string, string] = [...options];
  [shuffled[answer], shuffled[slot]] = [shuffled[slot], shuffled[answer]];
  return { id, difficulty, topic, kind: 'choice', prompt, options: shuffled, answer: slot, reveal: shuffled[slot], explanation, ...extra };
};
export const battleQuestionsMoreIntermediate: Question[] = [

  // Vue
  choice('bmi2-v-i-1', 'intermediate', 'frontend', '検索欄でEnterキーを離したときだけsearchを呼ぶ記法は？', ['@keyup.enter="search"', '@keyup.prevent="search"', '@enter="search"', '@keyup.stop="search"'], 0, '.enterはキー修飾子で、Enterキーのときだけハンドラを呼びます。.preventと.stopは既定動作や伝播を止める修飾子でキーを絞りません。enterという名前のDOMイベントはありません。', { track: 'vue' }),
  choice('bmi2-v-i-2', 'intermediate', 'frontend', '頻繁に開閉する絞り込みパネル。要素を残したまま表示だけ切り替えたい。適するディレクティブは？', ['v-show', 'v-if', 'v-for', 'v-once'], 0, 'v-showは要素を残してdisplayだけ切り替えるので、頻繁な切り替えに向きます。v-ifは条件ごとに要素を作り直します。v-onceは一度だけ描画し、以後は更新しません。', { track: 'vue' }),
  choice('bmi2-v-i-3', 'intermediate', 'frontend', '親が<TitleInput v-model="title" />と書く。defineModelを使わずpropsとemitで実装するとき、子が値の変更を伝えるイベント名は？', ["emit('update:modelValue', value)", "emit('input', value)", "emit('change', value)", 'props.modelValue = value'], 0, 'Vue 3のコンポーネントのv-modelは、modelValueのpropsとupdate:modelValueイベントの組み合わせです。inputはVue 2の慣習で、changeも既定では使われません。propsへの代入は親の値を変えません。', { track: 'vue' }),
  choice('bmi2-v-i-4', 'intermediate', 'frontend', '「1ページの表示件数」の入力値を数値として受け取りたい。v-modelの修飾子は？', ['v-model.number', 'v-model.trim', 'v-model.lazy', 'v-model.int'], 0, '.numberはparseFloatで数値に変換できる入力を数値として保存します。.trimは空白の除去、.lazyはchangeで同期する修飾子です。.intという修飾子はありません。', { track: 'vue' }),
  choice('bmi2-v-i-5', 'intermediate', 'frontend', 'props.postIdが変わるたびに投稿を読み込み直したい。適切な書き方は？', ['watch(() => props.postId, load)', 'watch(props.postId, load)', 'computed(() => load(props.postId))', 'onMounted(load)'], 0, 'propsの一つのプロパティはゲッター関数で監視します。props.postIdをそのまま渡すと、その時点の数値を渡すだけで監視できません。computedは値を導くためのもので通信などの副作用には使いません。onMountedは最初の一回だけです。', { track: 'vue' }),
];

export const battleQuestionsMoreIntermediateReasons: Record<string, Record<string, string>> = {
  'bmi2-v-i-1': {
    '@keyup.prevent="search"': '.preventは既定動作を止める修飾子で、キーの種類を絞りません。どのキーでもsearchが呼ばれます。',
    '@enter="search"': 'enterという名前のDOMイベントはありません。Enterキーで絞るには、keyupにキー修飾子.enterを付けます。',
    '@keyup.stop="search"': '.stopはイベントの伝播を止める修飾子です。押されたキーは区別しません。',
  },
  'bmi2-v-i-2': {
    'v-if': 'v-ifは条件が変わるたびに要素を作り直します。要素を残したまま頻繁に切り替える用途にはv-showが向きます。',
    'v-for': 'v-forは配列を繰り返し描画するディレクティブです。表示と非表示の切り替えには使いません。',
    'v-once': 'v-onceは一度だけ描画し、それ以降は更新しません。開閉の切り替えができなくなります。',
  },
  'bmi2-v-i-3': {
    "emit('input', value)": 'Vue 2の慣習との混同です。Vue 3のコンポーネントのv-modelはupdate:modelValueを待っています。',
    "emit('change', value)": 'changeは既定のv-modelが受け取るイベント名ではないので、親のtitleは更新されません。',
    'props.modelValue = value': 'propsは読み取り専用の入力で、子が代入しても親の値は変わりません。親へはイベントで伝えます。',
  },
  'bmi2-v-i-4': {
    'v-model.trim': '.trimは前後の空白を除くだけです。値は文字列のままになります。',
    'v-model.lazy': '.lazyは同期のタイミングをchangeイベントに遅らせる修飾子です。数値には変換しません。',
    'v-model.int': '.intという修飾子はVueにありません。数値への変換は.numberで行います。',
  },
  'bmi2-v-i-5': {
    'watch(props.postId, load)': 'これはその時点の数値を渡すだけなので、Vueは変化を追えません。propsの一つのプロパティはゲッター関数で監視します。',
    'computed(() => load(props.postId))': 'computedは値を導くためのものです。通信のような副作用を入れるとタイミングを制御できません。',
    'onMounted(load)': 'onMountedはマウント時に1回だけ動きます。後でpostIdが変わっても読み込み直しません。',
  },
};
