import type { Question } from '../../content';
export const battleQuestionsFill: Question[] = [
  {
    "id": "bf2-inertia-beginner-1",
    "difficulty": "beginner",
    "topic": "connection",
    "kind": "fill-choice",
    "prompt": "useFormで作ったフォームのtitleと入力欄を同期するために、①を埋めてください。",
    "code": "<script setup lang=\"ts\">\n// Vue版InertiaのuseFormを使用\nimport { useForm } from '@inertiajs/vue3';\nconst form = useForm({ title: '' });\nfunction submit() {\n  form.post('/posts');\n}\n</script>\n\n<template>\n  <form @submit.prevent=\"submit\">\n    <input v-model=\"【①】.title\" />\n    <button type=\"submit\">保存</button>\n  </form>\n</template>",
    "filename": "PostCreate.vue",
    "reveal": "form",
    "explanation": "useFormが返すformは入力値をform.titleのように直接持ち、v-modelで入力欄と同期できます。form.postはこの値を送信します。propsはサーバーから受け取る値、routerはページ移動用の機能で、pageという変数はこのコードにありません。",
    "inertia": true,
    "options": [
      "props",
      "router",
      "page",
      "form"
    ],
    "answer": 3
  },
  {
    "id": "bf2-inertia-beginner-2",
    "difficulty": "beginner",
    "topic": "connection",
    "kind": "fill-input",
    "prompt": "ブラウザのタブに「投稿一覧」と表示するため、Headコンポーネントへ渡す属性名で①を埋めてください。",
    "code": "<script setup lang=\"ts\">\n// Vue版InertiaのHeadコンポーネントを使用\nimport { Head } from '@inertiajs/vue3';\ndefineProps<{ posts: { id: number; title: string }[] }>();\n</script>\n\n<template>\n  <!-- ブラウザのタブに「投稿一覧」と表示する -->\n  <Head 【①】=\"投稿一覧\" />\n  <h1>投稿一覧</h1>\n  <ul>\n    <li v-for=\"post in posts\" :key=\"post.id\">{{ post.title }}</li>\n  </ul>\n</template>",
    "filename": "PostIndex.vue",
    "reveal": "title",
    "explanation": "InertiaのHeadコンポーネントはtitle属性でページのタイトルを設定します。ページごとに書くと、移動したときにタブの表示も切り替わります。h1は画面上の見出しで、タブのタイトルにはなりません。",
    "inertia": true,
    "accepted": [
      "title"
    ]
  },
  {
    "id": "bf2-inertia-intermediate-1",
    "difficulty": "intermediate",
    "topic": "connection",
    "kind": "fill-choice",
    "prompt": "入力が初期値から変わっているときだけ「未保存の変更があります」と表示するために、①を埋めてください。",
    "code": "<script setup lang=\"ts\">\n// Vue版InertiaのuseFormを使用\nimport { useForm } from '@inertiajs/vue3';\nconst props = defineProps<{ post: { id: number; title: string } }>();\nconst form = useForm({ title: props.post.title });\n</script>\n\n<template>\n  <form @submit.prevent=\"form.patch(`/posts/${props.post.id}`)\">\n    <input v-model=\"form.title\" />\n    <!-- 入力が初期値から変わっているときだけ表示する -->\n    <p v-if=\"form.【①】\">未保存の変更があります</p>\n    <button type=\"submit\">更新</button>\n  </form>\n</template>",
    "filename": "PostEdit.vue",
    "reveal": "isDirty",
    "explanation": "isDirtyは、フォームの値が初期値から変わっているとtrueになります。processingは送信中、hasErrorsは検証エラーがあるとき、wasSuccessfulは直前の送信が成功したときにtrueになるもので、入力の変更有無は表しません。",
    "inertia": true,
    "options": [
      "isDirty",
      "processing",
      "hasErrors",
      "wasSuccessful"
    ],
    "answer": 0
  },
  {
    "id": "bf2-inertia-intermediate-2",
    "difficulty": "intermediate",
    "topic": "connection",
    "kind": "fill-input",
    "prompt": "検索語を変えるたびに一覧を取り直しても、入力中の検索欄などページ内の状態を捨てないために、①を埋めてください。",
    "code": "// Vue版Inertiaのrouterを使用\nimport { ref, watch } from 'vue';\nimport { router } from '@inertiajs/vue3';\n\nconst search = ref('');\n\nwatch(search, value => {\n  router.get('/posts', { search: value }, {\n    // ページを再描画しても、入力中の検索欄などの状態を捨てない\n    【①】: true,\n    replace: true,\n  });\n});",
    "filename": "postSearch.ts",
    "reveal": "preserveState",
    "explanation": "router.getの訪問は既定でpreserveStateがfalseで、同じページでもコンポーネントが作り直され、入力やフォーカスが失われます。preserveState: trueで状態を保ちます。preserveScrollはスクロール位置だけを保つ指定、replaceは履歴を積まずに置き換える指定です。",
    "inertia": true,
    "accepted": [
      "preserveState"
    ]
  },
  {
    "id": "bf2-inertia-advanced-1",
    "difficulty": "advanced",
    "topic": "connection",
    "kind": "fill-choice",
    "prompt": "入力欄の値は変えずに、送信するデータだけ空白を除いてタグを配列に整形するために、①を埋めてください。",
    "code": "// Vue版InertiaのuseFormを使用\nimport { useForm } from '@inertiajs/vue3';\nconst form = useForm({ title: '', tags: '' });\n\nfunction submit() {\n  // 入力欄の値は変えず、送信するデータだけ整形する\n  form\n    .【①】(data => ({\n      title: data.title.trim(),\n      tags: data.tags.split(',').map(tag => tag.trim()),\n    }))\n    .post('/posts');\n}",
    "filename": "postForm.ts",
    "reveal": "transform",
    "explanation": "transformは送信直前にデータを変換する関数を登録し、form自体の値は変えません。resetは値を初期値に戻し、defaultsは初期値を設定し直し、setErrorはエラーを手動で設定するもので、送信データの整形には使えません。",
    "inertia": true,
    "options": [
      "reset",
      "defaults",
      "transform",
      "setError"
    ],
    "answer": 2
  },
  {
    "id": "bf2-inertia-advanced-2",
    "difficulty": "advanced",
    "topic": "connection",
    "kind": "fill-input",
    "prompt": "ログインの送信が成功しても検証エラーで失敗しても、送信が終わったらpasswordを空にするために、①を埋めてください。",
    "code": "// Vue版InertiaのuseFormを使用\nimport { useForm } from '@inertiajs/vue3';\nconst form = useForm({ email: '', password: '' });\n\nfunction login() {\n  form.post('/login', {\n    // 成功でも検証エラーでも、送信が終わったらpasswordを空にする\n    【①】: () => form.reset('password'),\n  });\n}\n\n// テンプレートの送信イベントからloginを呼ぶ",
    "filename": "loginForm.ts",
    "reveal": "onFinish",
    "explanation": "onFinishは送信の成功・失敗にかかわらず、訪問が終わったときに呼ばれます。onSuccessは成功時だけ、onErrorは検証エラー時だけ呼ばれるため、片方では条件を満たしません。reset('password')はpasswordだけを初期値に戻し、emailは残します。",
    "inertia": true,
    "accepted": [
      "onFinish"
    ]
  },
];

export const battleQuestionsFillReasons: Record<string, Record<string, string>> = {
  'bf2-inertia-beginner-1':{'props':'propsはサーバーから受け取るページの値です。useFormで作った入力値はformが持っています。','router':'routerはページ移動や再読み込みに使う機能です。入力値のtitleは持っていません。','page':'pageという変数はこのコードに定義されていません。入力欄と同期するのはuseFormが返したformです。'},
  'bf2-inertia-intermediate-1':{'processing':'processingは送信中だけtrueになります。入力が初期値から変わったかどうかは表しません。','hasErrors':'hasErrorsは検証エラーがあるときにtrueになります。未保存の変更の有無とは別です。','wasSuccessful':'wasSuccessfulは直前の送信が成功したときにtrueになります。入力の変更があるかどうかは表しません。'},
  'bf2-inertia-advanced-1':{'reset':'resetはフォームの値を初期値に戻すメソッドです。送信データを整形する関数は受け取りません。','defaults':'defaultsはフォームの初期値を設定し直すメソッドです。送信直前のデータ変換には使いません。','setError':'setErrorはエラーを手動で設定するメソッドです。送信するデータの整形はtransformで行います。'},
};
