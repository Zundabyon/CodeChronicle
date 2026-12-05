import type { Difficulty, Question } from '../../content';

const choice = (id: string, difficulty: Difficulty, topic: Question['topic'], prompt: string, options: [string, string, string, string], answer: number, explanation: string, extra: Partial<Question> = {}): Question => ({ id, difficulty, topic, kind: 'choice', prompt, options, answer, reveal: options[answer], explanation, ...extra });
export const battleQuestionsCore: Question[] = [

  // Vue 初級（v-b-1〜4に対応）
  choice('bc2-v-b-1', 'beginner', 'frontend', '.vueファイルで、画面のHTMLの形を書くブロックは？', ['<script>', '<style>', '<template>', '<head>'], 2, '単一ファイルコンポーネントでは、<template>に画面の構造、<script>に処理、<style>に見た目を書きます。<head>はVueのブロックではありません。', { track: 'vue' }),
  choice('bc2-v-b-2', 'beginner', 'frontend', '<script setup>で、親から受け取るpropsを宣言する関数は？', ['defineEmits', 'ref', 'computed', 'defineProps'], 3, 'definePropsで受け取るpropsを宣言します。defineEmitsは子から親へ送るイベントの宣言、refとcomputedは自分の状態や導出値を作る関数です。', { track: 'vue' }),
  choice('bc2-v-b-3', 'beginner', 'frontend', "titleに '<b>太字</b>' が入っている。{{ title }} で表示するとどうなる？", ['タグも文字のまま表示される', '「太字」が太字で表示される', '何も表示されない', 'エラーになる'], 0, '{{ }} は値をHTMLではなくただの文字として表示します。そのため、タグは解釈されずに文字で見えます。外部の文字列がHTMLとして実行されない、安全な既定の動作です。', { track: 'vue' }),
  choice('bc2-v-b-4', 'beginner', 'frontend', '入力欄でEnterキーを押したときだけsearchを呼ぶ記法は？', ['@click.enter="search"', '@keyup.enter="search"', '@keyup="enter"', ':keyup.enter="search"'], 1, '@keyupにキー修飾子.enterを付けると、Enterキーのときだけ呼ばれます。@clickはクリックのイベント、:はイベントではなく属性を結び付ける記法です。', { track: 'vue' }),

  // Vue 中級（v-i-1〜3に対応）
  choice('bc2-v-i-1', 'intermediate', 'frontend', "script setupで const count = ref(0) と定義した。テンプレートで数を表示する書き方は？", ['{{ count.value }}', '{{ $count }}', '{{ count }}', '{{ ref(count) }}'], 2, 'script setupの最上位にあるrefは、テンプレート内で自動的に中身が取り出されます。そのため{{ count }}と書きます。.valueが必要なのはscript内です。テンプレートで.valueを付けると、数値のvalueを読もうとして何も表示されません。', { track: 'vue' }),
  choice('bc2-v-i-2', 'intermediate', 'frontend', "子のPostCardが emit('remove', post.id) する。親で受け取ってdeletePostを呼ぶ書き方は？", ['<PostCard :remove="deletePost" />', '<PostCard v-model="remove" />', '<PostCard #remove="deletePost" />', '<PostCard @remove="deletePost" />'], 3, '子が発行したイベントは親で@イベント名として受け取ります。emitの第2引数のpost.idはdeletePostの引数に渡ります。:はpropsを渡す記法、#はスロットの記法です。', { track: 'vue' }),
  choice('bc2-v-i-3', 'intermediate', 'frontend', '<li v-for="n in 3">{{ n }}</li> で表示される数は？', ['1, 2, 3', '0, 1, 2', '3だけ', '0, 1, 2, 3'], 0, 'v-forに整数を渡すと、1からその数までを繰り返します。配列の添字のように0から始まるわけではありません。', { track: 'vue' }),

  // Vue 上級（v-a-1〜3に対応）
  choice('bc2-v-a-1', 'advanced', 'frontend', 'computedのgetterの中で行ってよい処理は？', ['fetchで通信を始める', '依存する値から結果を計算して返す', '別のrefへ値を代入する', 'DOMを直接書き換える'], 1, 'computedのgetterは副作用のない計算だけにします。通信や他の状態の変更、DOMの操作は、依存が変わるたびに思わぬ形で起き得るので、watchやイベント処理へ分けます。', { track: 'vue' }),
  choice('bc2-v-a-2', 'advanced', 'frontend', 'Vue 3.4以降。子の入力欄を、親の <TitleInput v-model="title" /> と双方向に結びたい。子での基本の書き方は？', ['propsのtitleへ直接v-modelを付ける', 'ref(props.title)に移して使うだけ', 'const title = defineModel() として v-model="title"', 'watchで親のDOMを書き換える'], 2, 'defineModelは親のv-modelに対応するpropと更新イベントをまとめて扱います。propsを直接書き換えるのは不可で、ref(props.title)は初期値の写しになるので親と同期しません。', { track: 'vue' }),
  choice('bc2-v-a-3', 'advanced', 'frontend', 'const state = reactive({ count: 0 }) から let { count } = state と取り出した。このcountは？', ['refに自動で変換される', '読み取り専用のcomputedになる', '代入するとエラーになる', '反応性を失った、ただの数値'], 3, 'reactiveの反応性はプロパティへのアクセスで追跡されます。分割代入すると値だけがコピーされ、変更が画面へ伝わりません。保ちたい場合はtoRefs(state)を使います。', { track: 'vue' }),
];

export const battleQuestionsCoreReasons: Record<string, Record<string, string>> = {
  'bc2-v-b-1': { '<script>': '<script>には処理を書きます。画面のHTMLの形は<template>に書きます。', '<style>': '<style>は見た目のCSSを書くブロックです。画面の構造は書きません。', '<head>': '<head>は.vueファイルのブロックではありません。画面の形は<template>に書きます。' },
  'bc2-v-b-2': { 'defineEmits': 'defineEmitsは、子から親へ送るイベントを宣言する関数です。受け取るpropsにはdefinePropsを使います。', 'ref': 'refは部品自身のリアクティブな値を作る関数です。親からの入力は宣言できません。', 'computed': 'computedは他の値から導く値を作る関数です。propsの宣言にはdefinePropsを使います。' },
  'bc2-v-b-3': { '「太字」が太字で表示される': '{{ }} は値をHTMLとして解釈しないため、タグは効きません。', '何も表示されない': '値は表示されます。タグを含めた文字列が、そのまま文字として見えます。', 'エラーになる': 'タグを含む文字列でもエラーにはなりません。安全な文字として表示されます。' },
  'bc2-v-b-4': { '@click.enter="search"': '@clickはクリックのイベントです。キーの入力を受け取るには@keyupを使います。', '@keyup="enter"': 'この書き方では、どのキーでもenterという名前の処理を呼ぼうとします。Enterだけに絞るには.enter修飾子を付けます。', ':keyup.enter="search"': ':は属性を結び付ける記法です。イベントの処理には@を使います。' },
  'bc2-v-i-1': { '{{ count.value }}': 'テンプレートではrefの中身が自動で取り出されます。.valueを付けると、数値のvalueを読んでしまい表示されません。', '{{ $count }}': '$countという変数は定義されていません。script setupで定義した名前のままcountと書きます。', '{{ ref(count) }}': 'refは値を作る関数で、テンプレートで表示のために呼ぶものではありません。' },
  'bc2-v-i-2': { '<PostCard :remove="deletePost" />': ':はpropsを渡す記法です。子のemitしたイベントは@removeで受け取ります。', '<PostCard v-model="remove" />': 'v-modelは値の双方向の同期に使います。removeイベントの処理には結び付きません。', '<PostCard #remove="deletePost" />': '#はスロットの記法です。イベントの受け取りには使いません。' },
  'bc2-v-i-3': { '0, 1, 2': '整数を渡したv-forは、0ではなく1から数えます。', '3だけ': 'v-forは1から3まで繰り返すので、3つの要素が表示されます。', '0, 1, 2, 3': '0は含まれません。1から指定した数までの3回の繰り返しです。' },
  'bc2-v-a-1': { 'fetchで通信を始める': 'getterは依存が変わるたびに評価されるため、通信のような副作用には向きません。watchで行います。', '別のrefへ値を代入する': 'getterで他の状態を変えると、更新の流れが追いにくくなります。値を計算して返すだけにします。', 'DOMを直接書き換える': 'DOMの操作は副作用です。computedではなくテンプレートやライフサイクルで扱います。' },
  'bc2-v-a-2': { 'propsのtitleへ直接v-modelを付ける': 'propsは読み取り専用なので、子から直接書き換えられません。', 'ref(props.title)に移して使うだけ': '初期値を写すだけになり、変更が親へ伝わらず、親の変更も反映されません。', 'watchで親のDOMを書き換える': '子が親のDOMを直接操作すると、データの流れが崩れます。v-modelの値として親へ伝えます。' },
  'bc2-v-a-3': { 'refに自動で変換される': '分割代入では自動でrefになりません。refとして取り出すにはtoRefs(state)を使います。', '読み取り専用のcomputedになる': '分割代入の結果は、ただの値のコピーです。computedにはなりません。', '代入するとエラーになる': 'letで受けた普通の変数なので、代入してもエラーにはなりません。ただし画面には反映されません。' },
};
