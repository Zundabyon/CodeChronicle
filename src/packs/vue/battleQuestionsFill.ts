import type { Question } from '../../content';
export const battleQuestionsFill: Question[] = [
  {
    "id": "bf2-vue-beginner-1",
    "difficulty": "beginner",
    "topic": "frontend",
    "kind": "fill-choice",
    "prompt": "入力の前後の空白を自動で取り除いてからtitleに入れるために、①を埋めてください。",
    "code": "<script setup lang=\"ts\">\nimport { ref } from 'vue';\nconst title = ref('');\n</script>\n\n<template>\n  <section>\n    <input v-model.【①】=\"title\" />\n    <p>文字数：{{ title.length }}</p>\n  </section>\n</template>",
    "filename": "TitleInput.vue",
    "reveal": "trim",
    "explanation": "v-modelの.trim修飾子は、入力値の前後の空白を除いてから状態に入れます。.numberは数値への変換、.lazyはinputではなくchangeイベントで同期するための修飾子です。.preventはイベントの既定動作を止める修飾子で、v-modelには使いません。",
    "track": "vue",
    "options": [
      "number",
      "lazy",
      "trim",
      "prevent"
    ],
    "answer": 2
  },
  {
    "id": "bf2-vue-beginner-2",
    "difficulty": "beginner",
    "topic": "frontend",
    "kind": "fill-input",
    "prompt": "importした関数を使い、0から始まってボタンを押すたびに増える状態を作るために、①を埋めてください。",
    "code": "<script setup lang=\"ts\">\nimport { ref } from 'vue';\nconst likes = 【①】(0);\n</script>\n\n<template>\n  <button @click=\"likes++\">\n    いいね：{{ likes }}\n  </button>\n</template>",
    "filename": "LikeButton.vue",
    "reveal": "ref",
    "explanation": "refは値をリアクティブな入れ物で包み、変更されると表示を更新します。テンプレートでは自動で展開されるため、likes++やlikesと書けます。普通の変数では変更しても表示が更新されません。",
    "track": "vue",
    "accepted": [
      "ref"
    ]
  },
  {
    "id": "bf2-vue-intermediate-1",
    "difficulty": "intermediate",
    "topic": "frontend",
    "kind": "fill-choice",
    "prompt": "親コンポーネントから渡される投稿を受け取って表示するために、①を埋めてください。",
    "code": "<script setup lang=\"ts\">\ntype Post = { id: number; title: string; author: string };\nconst props = 【①】<{ post: Post }>();\n</script>\n\n<template>\n  <article>\n    <h3>{{ props.post.title }}</h3>\n    <p>投稿者：{{ props.post.author }}</p>\n  </article>\n</template>",
    "filename": "PostCard.vue",
    "reveal": "defineProps",
    "explanation": "script setupでは、definePropsで親から受け取るpropsを宣言します。型引数で受け取る項目と型を指定でき、importは不要です。defineEmitsは子から親へ知らせるイベントの宣言で、refやreactiveはコンポーネント内の状態を作るもので親の値を受け取りません。",
    "track": "vue",
    "options": [
      "defineEmits",
      "defineProps",
      "ref",
      "reactive"
    ],
    "answer": 1
  },
  {
    "id": "bf2-vue-intermediate-2",
    "difficulty": "intermediate",
    "topic": "frontend",
    "kind": "fill-input",
    "prompt": "削除ボタンを押したとき、親コンポーネントへdeletedイベントと投稿IDを知らせるために、①を埋めてください。",
    "code": "<script setup lang=\"ts\">\nconst props = defineProps<{ postId: number }>();\nconst emit = 【①】<{\n  (e: 'deleted', id: number): void\n}>();\n\nfunction remove() {\n  emit('deleted', props.postId);\n}\n</script>\n\n<template>\n  <button @click=\"remove\">削除</button>\n</template>",
    "filename": "DeleteButton.vue",
    "reveal": "defineEmits",
    "explanation": "defineEmitsで子が発行できるイベントを宣言し、返された関数でイベントを親へ送ります。親は@deletedで受け取ります。子がpropsを直接書き換えて親へ知らせることはしません。",
    "track": "vue",
    "accepted": [
      "defineEmits"
    ]
  },
  {
    "id": "bf2-vue-advanced-1",
    "difficulty": "advanced",
    "topic": "frontend",
    "kind": "fill-choice",
    "prompt": "コンポーネントが画面から外れたときにresizeの監視を解除し、不要な処理が残らないようにするために、①を埋めてください。",
    "code": "<script setup lang=\"ts\">\nimport { ref, onBeforeMount, onMounted, onUpdated, onUnmounted } from 'vue';\nconst width = ref(window.innerWidth);\nfunction update() {\n  width.value = window.innerWidth;\n}\nonMounted(() => window.addEventListener('resize', update));\n【①】(() => window.removeEventListener('resize', update));\n</script>\n\n<template>\n  <p>画面幅：{{ width }}px</p>\n</template>",
    "filename": "WindowWidth.vue",
    "reveal": "onUnmounted",
    "explanation": "windowへの登録はコンポーネントが消えても残るため、onUnmountedで解除します。onMountedで解除すると登録直後に外れてしまい、onUpdatedは再描画のたびに解除するだけで外れたときの後始末になりません。onBeforeMountは表示前に1回呼ばれるもので、解除の時点として不適切です。",
    "track": "vue",
    "options": [
      "onMounted",
      "onUpdated",
      "onBeforeMount",
      "onUnmounted"
    ],
    "answer": 3
  },
  {
    "id": "bf2-vue-advanced-2",
    "difficulty": "advanced",
    "topic": "frontend",
    "kind": "fill-input",
    "prompt": "userIdが変わったときだけでなく、コンポーネント作成直後の初回にも投稿を取得するために、①を埋めてください。",
    "code": "<script setup lang=\"ts\">\nimport { ref, watch } from 'vue';\nconst props = defineProps<{ userId: number }>();\nconst posts = ref<{ id: number; title: string }[]>([]);\n\nwatch(() => props.userId, async id => {\n  const res = await fetch(`/api/users/${id}/posts`);\n  posts.value = await res.json();\n}, { 【①】: true });\n</script>\n\n<template>\n  <p v-for=\"post in posts\" :key=\"post.id\">{{ post.title }}</p>\n</template>",
    "filename": "UserPosts.vue",
    "reveal": "immediate",
    "explanation": "watchは既定では監視対象が変わったときだけ実行されます。immediate: trueを指定すると作成直後にも1回実行されます。deepは入れ子のオブジェクトの変化まで監視する指定、onceは1回だけ実行する指定で、初回の実行にはなりません。",
    "track": "vue",
    "accepted": [
      "immediate"
    ]
  },
];

export const battleQuestionsFillReasons: Record<string, Record<string, string>> = {
  'bf2-vue-beginner-1':{'number':'.numberは入力値を数値に変換する修飾子です。前後の空白を取り除くのは.trimです。','lazy':'.lazyは同期のタイミングをinputからchangeへ遅らせる修飾子です。空白は取り除かれません。','prevent':'.preventはイベントの既定動作を止める修飾子で、v-modelには使いません。空白の除去は.trimです。'},
  'bf2-vue-intermediate-1':{'defineEmits':'defineEmitsは子から親へ送るイベントの宣言です。親から値を受け取るにはdefinePropsを使います。','ref':'refはコンポーネント内の状態を作る関数です。親から渡されたpostを受け取る仕組みではありません。','reactive':'reactiveはオブジェクトの状態をコンポーネント内で作る関数です。親から渡される値はdefinePropsで受け取ります。'},
  'bf2-vue-advanced-1':{'onMounted':'onMountedは表示直後に呼ばれます。ここで解除すると、登録した直後に監視が外れてしまいます。','onUpdated':'onUpdatedは再描画のたびに呼ばれます。画面から外れたときの後始末にはならず、監視が早く外れます。','onBeforeMount':'onBeforeMountは表示の前に1回だけ呼ばれます。外れるときに監視を解除する時点としては不適切です。'},
};
