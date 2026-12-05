import type { Question } from '../../content';
export const fillQuestions: Question[] = [
  {
    "id": "fill-vue-beginner-1",
    "difficulty": "beginner",
    "topic": "frontend",
    "kind": "fill-choice",
    "prompt": "入力とタイトル表示を同期するために、①を埋めてください。",
    "code": "<script setup lang=\"ts\">\nimport { ref } from 'vue';\nconst title = ref('');\n</script>\n\n<template>\n  <section>\n    <input 【①】=\"title\" />\n    <p>{{ title }}</p>\n  </section>\n</template>",
    "filename": "PostForm.vue",
    "reveal": "v-model",
    "explanation": "v-modelは入力を状態と同期します。テンプレートではトップレベルのrefが自動で展開されるためtitleと書きます。",
    "track": "vue",
    "options": [
      "v-once",
      "v-if",
      "v-for",
      "v-model"
    ],
    "answer": 3
  },
  {
    "id": "fill-vue-beginner-2",
    "difficulty": "beginner",
    "topic": "frontend",
    "kind": "fill-input",
    "prompt": "入力とタイトル表示を同期するために、①を埋めてください。",
    "code": "<script setup lang=\"ts\">\nimport { ref } from 'vue';\nconst title = ref('');\n</script>\n\n<template>\n  <section>\n    <input v-model=\"title\" />\n    <p>{{ 【①】 }}</p>\n  </section>\n</template>",
    "filename": "PostForm.vue",
    "reveal": "title",
    "explanation": "v-modelは入力を状態と同期します。テンプレートではトップレベルのrefが自動で展開されるためtitleと書きます。",
    "track": "vue",
    "accepted": [
      "title"
    ]
  },
  {
    "id": "fill-vue-intermediate-1",
    "difficulty": "intermediate",
    "topic": "frontend",
    "kind": "fill-choice",
    "prompt": "スクリプト内でクリック数を1増やすために、①を埋めてください。",
    "code": "<script setup lang=\"ts\">\nimport { ref } from 'vue';\nconst count = ref(0);\nfunction increment() {\n  【①】 = count.value + 1;\n}\n</script>\n\n<template>\n  <button @click=\"increment\">{{ count }}</button>\n</template>",
    "filename": "Counter.vue",
    "reveal": "count.value",
    "explanation": "スクリプト内ではrefの.valueを読み書きします。現在の値に1を加えて代入します。",
    "track": "vue",
    "options": [
      "count.value",
      "count",
      "count.current",
      "ref.value"
    ],
    "answer": 0
  },
  {
    "id": "fill-vue-intermediate-2",
    "difficulty": "intermediate",
    "topic": "frontend",
    "kind": "fill-input",
    "prompt": "スクリプト内でクリック数を1増やすために、①を埋めてください。",
    "code": "<script setup lang=\"ts\">\nimport { ref } from 'vue';\nconst count = ref(0);\nfunction increment() {\n  count.value = 【①】;\n}\n</script>\n\n<template>\n  <button @click=\"increment\">{{ count }}</button>\n</template>",
    "filename": "Counter.vue",
    "reveal": "count.value + 1",
    "explanation": "スクリプト内ではrefの.valueを読み書きします。現在の値に1を加えて代入します。",
    "track": "vue",
    "accepted": [
      "count.value + 1",
      "count.value+1",
      "1 + count.value",
      "1+count.value"
    ]
  },
  {
    "id": "fill-vue-advanced-1",
    "difficulty": "advanced",
    "topic": "frontend",
    "kind": "fill-choice",
    "prompt": "投稿や検索語の変化に追従する検索結果を作るために、①を埋めてください。",
    "code": "<script setup lang=\"ts\">\nimport { ref, computed } from 'vue';\nconst posts = ref<{ id: number; title: string }[]>([]);\nconst query = ref('');\nconst visiblePosts = 【①】(() =>\n  posts.value.filter(post => post.title.includes(query.value))\n);\n</script>\n\n<template>\n  <input v-model=\"query\" />\n  <p v-for=\"post in visiblePosts\" :key=\"post.id\">{{ post.title }}</p>\n</template>",
    "filename": "SearchPosts.vue",
    "reveal": "computed",
    "explanation": "computedで依存する状態から表示一覧を導出します。スクリプトの検索語はquery.valueで参照します。",
    "track": "vue",
    "options": [
      "ref",
      "computed",
      "String",
      "Array"
    ],
    "answer": 1
  },
  {
    "id": "fill-vue-advanced-2",
    "difficulty": "advanced",
    "topic": "frontend",
    "kind": "fill-input",
    "prompt": "投稿や検索語の変化に追従する検索結果を作るために、①を埋めてください。",
    "code": "<script setup lang=\"ts\">\nimport { ref, computed } from 'vue';\nconst posts = ref<{ id: number; title: string }[]>([]);\nconst query = ref('');\nconst visiblePosts = computed(() =>\n  posts.value.filter(post => post.title.includes(【①】))\n);\n</script>\n\n<template>\n  <input v-model=\"query\" />\n  <p v-for=\"post in visiblePosts\" :key=\"post.id\">{{ post.title }}</p>\n</template>",
    "filename": "SearchPosts.vue",
    "reveal": "query.value",
    "explanation": "computedで依存する状態から表示一覧を導出します。スクリプトの検索語はquery.valueで参照します。",
    "track": "vue",
    "accepted": [
      "query.value"
    ]
  },
];
