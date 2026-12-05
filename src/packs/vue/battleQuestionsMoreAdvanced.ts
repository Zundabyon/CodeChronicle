import type { Difficulty, Question } from '../../content';

// 正解をoptions[0]に書き、slotで表示位置を指定する（バッチ内で正解位置を分散させるため）。
const choice = (
  id: string, difficulty: Difficulty, topic: Question['topic'], prompt: string,
  options: [string, string, string, string], slot: number, explanation: string,
  extra: Partial<Question> = {},
): Question => {
  const shuffled: [string, string, string, string] = [...options];
  [shuffled[0], shuffled[slot]] = [shuffled[slot], shuffled[0]];
  return { id, difficulty, topic, kind: 'choice', prompt, options: shuffled, answer: slot, reveal: shuffled[slot], explanation, ...extra };
};
export const battleQuestionsMoreAdvanced: Question[] = [

  // Vue（v-a-4〜v-a-8に対応）
  choice('bma2-v-1', 'advanced', 'frontend', '検索語が変わるたびにAPIから結果を取得して表示したい。Vueで取得処理を書く場所として適切なのは？', [
    'watchで検索語を監視し、取得結果をrefへ入れる',
    'computedの中でfetchし、そのPromiseを返す',
    'onMountedで1回だけ取得する',
    'v-forで描画する各要素の中で取得関数を呼ぶ',
  ], 2, '通信のような副作用はwatchで扱い、結果をリアクティブな状態に入れます。computedは値を導出する純粋な計算用で、Promiseを返しても画面には結果の配列が入りません。onMountedだけでは検索語の変更に反応しません。描画中に通信を呼ぶと再描画のたびに要求が増えます。', { track: 'vue' }),
  choice('bma2-v-2', 'advanced', 'frontend', 'const state = reactive({ posts: [], loading: false })から、loadingだけを取り出して変化に追従させたい。適切なのは？', [
    'const { loading } = toRefs(state)',
    'const { loading } = state',
    'const loading = state.loading',
    'const loading = ref(state.loading)',
  ], 3, 'reactiveの値を分割代入や代入で取り出すと、その時点の真偽値がコピーされるだけで追従しません。toRefsは各プロパティを元のstateにつながるrefに変換します。ref(state.loading)は初期値をコピーした別のrefになり、stateとはつながりません。', { track: 'vue' }),
  choice('bma2-v-3', 'advanced', 'frontend', '親から受けた投稿titleを子で編集する。「保存」を押すまで親へ反映せず、「取消」で元に戻せるようにしたい。子の設計は？', [
    'propsの値をローカルrefへ写して編集し、保存時だけemitする',
    'defineModelで親の値と直接双方向に結ぶ',
    'props.titleへ入力値を直接代入する',
    'getterだけのcomputedをv-modelに渡す',
  ], 0, '確定前の下書きは子のローカル状態に持ち、保存時に結果をemitします。取消ではローカルの値を捨てればよいです。defineModelは入力のたびに親へ反映されるため、確定までの保留ができません。propsは子から変更しません。getterだけのcomputedは読み取り専用で、v-modelからは書き込めません。', { track: 'vue' }),
  choice('bma2-v-4', 'advanced', 'frontend', 'filtersはreactive({ tag: "", page: 1 })。tagが変わったときだけ再取得し、pageの変更では取得しない。適切なwatchは？', [
    'watch(() => filters.tag, fetchPosts)',
    'watch(filters.tag, fetchPosts)',
    'watch(filters, fetchPosts)',
    'computed(() => fetchPosts(filters.tag))',
  ], 1, 'reactiveの特定のプロパティはgetter関数で監視します。filters.tagを直接渡すとその時点の文字列が渡されるだけで、監視対象になりません。reactiveオブジェクト全体を監視すると、pageの変更でも実行されます。computedは副作用を書く場所ではありません。', { track: 'vue' }),
  choice('bma2-v-5', 'advanced', 'frontend', '公開済みの投稿だけを表示し、非公開の投稿のDOM要素は作りたくない。Vue 3での書き方は？', [
    'computedで公開済みに絞った配列をv-forで回す',
    '同じ要素にv-forとv-if="post.published"を書く',
    '各要素にv-show="post.published"を書く',
    'v-forの:keyにpost.publishedを使う',
  ], 2, 'Vue 3では同じ要素のv-ifがv-forより先に評価されるため、v-ifからpostを参照できません。v-showは要素を作ったうえでCSSで隠すだけです。keyは表示の有無を決めず、真偽値では一意にもなりません。先に絞り込んだcomputedを使うのが公式の推奨です。', { track: 'vue' }),
];

export const battleQuestionsMoreAdvancedReasons: Record<string, Record<string, string>> = {
  'bma2-v-1': {
    'computedの中でfetchし、そのPromiseを返す': 'computedは値を導出する計算用で、通信のような副作用には使いません。Promiseを返しても結果の配列は表示されません。',
    'onMountedで1回だけ取得する': 'マウント時に1回取得するだけなので、検索語が変わっても再取得されません。',
    'v-forで描画する各要素の中で取得関数を呼ぶ': '描画中に通信を呼ぶと、再描画のたびに要求が増えます。検索語の変化に合わせて取得する方法ではありません。',
  },
  'bma2-v-2': {
    'const { loading } = state': 'reactiveを分割代入すると、その時点の値をコピーするだけです。後の変化に追従しません。',
    'const loading = state.loading': '真偽値を代入した時点でコピーされ、stateとのつながりが切れます。',
    'const loading = ref(state.loading)': '初期値をコピーした別のrefになります。state.loadingが変わってもこのrefは変わりません。',
  },
  'bma2-v-3': {
    'defineModelで親の値と直接双方向に結ぶ': '入力のたびに親へ反映されるので、保存まで保留したり取消で戻したりできません。',
    'props.titleへ入力値を直接代入する': 'propsは親から受け取る読み取り専用の入力です。子で書き換えると親の状態とずれます。',
    'getterだけのcomputedをv-modelに渡す': 'getterだけのcomputedは読み取り専用なので、v-modelから書き込めません。',
  },
  'bma2-v-4': {
    'watch(filters.tag, fetchPosts)': 'filters.tagはその時点の文字列にすぎず、監視できる対象ではありません。getter関数で渡します。',
    'watch(filters, fetchPosts)': 'reactiveオブジェクト全体を監視するので、pageだけを変えたときも再取得されます。',
    'computed(() => fetchPosts(filters.tag))': 'computedは値の導出に使い、通信のような副作用は書きません。値の変化に応じて処理するのはwatchです。',
  },
  'bma2-v-5': {
    '同じ要素にv-forとv-if="post.published"を書く': 'Vue 3ではv-ifがv-forより先に評価されるので、v-ifからpostを参照できません。',
    '各要素にv-show="post.published"を書く': 'v-showは要素を作ったうえでCSSで隠すだけです。非公開投稿のDOM要素も作られます。',
    'v-forの:keyにpost.publishedを使う': 'keyは要素を見分けるためのもので、表示するかどうかは決めません。真偽値では一意にもなりません。',
  },
};
