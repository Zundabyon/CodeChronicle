import type { Difficulty, Question } from '../../content';

const choice = (
  id: string, difficulty: Difficulty, topic: Question['topic'], prompt: string,
  options: [string, string, string, string], answer: number, explanation: string,
  extra: Partial<Question> = {},
  slotOverride?: number,
): Question => {
  const slot = slotOverride ?? [...id].reduce((value, character) => (value * 31 + character.charCodeAt(0)) >>> 0, 7) % 4;
  const shuffled: [string, string, string, string] = [...options];
  [shuffled[answer], shuffled[slot]] = [shuffled[slot], shuffled[answer]];
  return { id, difficulty, topic, kind: 'choice', prompt, options: shuffled, answer: slot, reveal: shuffled[slot], explanation, ...extra };
};

export const moreQuestions: Question[] = [

  // Vue: 表示 → 入力 → 更新
  choice('v-b-5', 'beginner', 'frontend', '投稿の配列をテンプレートで繰り返し表示するディレクティブは？', ['v-for', 'v-if', 'v-model', 'v-show'], 0, 'v-forで配列の各投稿を繰り返し描画します。', { track: 'vue' }),
  choice('v-b-6', 'beginner', 'frontend', '投稿タイトルの入力欄をリアクティブな値と同期する記法は？', ['v-model', 'v-for', 'v-once', ':key'], 0, 'v-modelはフォーム入力と状態の同期に使えます。', { track: 'vue' }),
  choice('v-b-7', 'beginner', 'frontend', '投稿が0件のときだけ案内を表示するディレクティブは？', ['v-if', 'v-for', 'v-html', 'v-bind'], 0, 'v-ifで条件に応じて要素を表示できます。', { track: 'vue' }),

  choice('v-i-4', 'intermediate', 'frontend', '投稿フォームの通常送信を止めてsaveを呼ぶ記法は？', ['@submit.prevent="save"', '@click="save"だけ', ':submit="save"', 'v-for="save"'], 0, '.prevent修飾子で通常送信を止め、saveを呼びます。', { track: 'vue' }),
  choice('v-i-5', 'intermediate', 'frontend', '投稿カードをv-forで表示するとき、安定した識別子は？', [':key="post.id"', ':key="Math.random()"', ':key="posts.length"', ':key="index"を常に使う'], 0, '投稿ごとに固有で安定したIDをkeyにします。', { track: 'vue' }),
  choice('v-i-6', 'intermediate', 'frontend', '子の投稿カードから親に削除を知らせる方法は？', ['イベントをemitして投稿IDを渡す', 'propsの配列を直接削除する', '親のDOMを直接消す', 'v-modelを外す'], 0, '子は削除イベントをemitし、親が一覧の状態を更新します。', { track: 'vue' }),

  choice('v-a-4', 'advanced', 'frontend', 'postsとqueryから検索結果を表示したい。導出値に適切なのは？', ['computed', '同じ配列を別のrefへ常に複製', 'document.querySelector', 'マイグレーション'], 0, 'computedは依存する状態が変わると検索結果を再計算します。', { track: 'vue' }),
  choice('v-a-5', 'advanced', 'frontend', '投稿削除の通信が成功した後、一覧からその投稿を除く式は？', ['posts.value = posts.value.filter(p => p.id !== id)', 'props.posts.splice(id, 1)', 'document.body.innerHTML = ""', 'posts = null'], 0, '新しい配列をrefの.valueへ代入すると一覧へ反映されます。', { track: 'vue', code: 'const posts = ref<Post[]>([]);' }),
  choice('v-a-6', 'advanced', 'frontend', '親から受けた投稿のtitleを編集する子コンポーネント。保存時の基本的な流れは？', ['編集結果をemitし、親が状態を更新する', 'props.titleへ直接代入する', '型をanyにして代入する', '表示文字だけDOMで書き換える'], 0, 'propsは入力として扱い、変更結果を親へイベントで伝えます。', { track: 'vue' }),

  choice('v-b-8', 'beginner', 'frontend', '投稿カード内のリンク先をpost.urlに合わせるVueの指定は？', [':href="post.url"', 'href="post.url"', '@href="post.url"', 'v-for="post.url"'], 0, ':hrefでリンク先の属性をデータに結び付けます。', { track: 'vue' }),
  choice('v-b-9', 'beginner', 'frontend', '投稿保存中のボタンを無効にするVueの属性指定は？', [':disabled="saving"', 'disabled="saving"だけ', '@disabled="saving"', 'v-for="saving"'], 0, ':disabledで真偽値の状態をHTML属性へ結び付けます。', { track: 'vue' }),
  choice('v-i-7', 'intermediate', 'frontend', '入力の前後の空白をv-modelで除きたい。使える修飾子は？', ['v-model.trim', 'v-model.filter', 'v-model.clean', 'v-model.strip'], 0, 'v-model.trimは入力値の前後の空白を除く修飾子です。', { track: 'vue' }),
  choice('v-i-8', 'intermediate', 'frontend', '検索語が変わるたびに非同期で投稿を取得したい。副作用を起こす用途に適するのは？', ['watch', 'computedだけ', 'v-for', 'defineProps'], 0, 'watchはリアクティブな値の変化に応じて通信などの副作用を実行できます。', { track: 'vue' }),
  choice('v-a-7', 'advanced', 'frontend', '検索条件を変えて再取得するとき、前回の通信を止める処理を登録する場所は？', ['watchのクリーンアップ', 'computedの戻り値だけ', 'v-forのkey', 'propsの直接変更'], 0, 'watchのクリーンアップで古い通信を中止すると、古い応答による上書きを防げます。', { track: 'vue' }),
  choice('v-a-8', 'advanced', 'frontend', '投稿を日付順に表示したい。元のref配列を変更せずにcomputedで返す式は？', ['[...posts.value].sort(comparePosts)', 'posts.value.sort(comparePosts)', 'posts.value.reverse()', 'posts.value.splice(0, 1)'], 0, 'sortは配列を直接変更するので、コピーしてから並べ替えます。', { track: 'vue' }),
];
