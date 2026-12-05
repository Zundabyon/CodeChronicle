import type { Question } from '../../content';
export const fillQuestions: Question[] = [
  {
    "id": "fill-inertia-beginner-1",
    "difficulty": "beginner",
    "topic": "connection",
    "kind": "fill-choice",
    "prompt": "新しい投稿を保存し、成功した場合だけ入力を戻すために①を埋めてください。",
    "code": "// Vue版InertiaのuseFormを使用\nimport { useForm } from '@inertiajs/vue3';\nconst form = useForm({ title: '' });\n\nfunction submit() {\n  form.【①】(\"/posts\", {\n    onSuccess: () => form.reset(),\n  });\n}\n\n// テンプレートの送信イベントからsubmitを呼ぶ\n// form.processingで送信中を表示する",
    "filename": "postForm.ts",
    "reveal": "post",
    "explanation": "作成はpost、部分更新はpatch、削除はdeleteを使います。resetはフォームの入力を初期値に戻します。",
    "inertia": true,
    "options": [
      "get",
      "post",
      "patch",
      "delete"
    ],
    "answer": 1
  },
  {
    "id": "fill-inertia-beginner-2",
    "difficulty": "beginner",
    "topic": "connection",
    "kind": "fill-input",
    "prompt": "新しい投稿を保存し、成功した場合だけ入力を戻すために①を埋めてください。",
    "code": "// Vue版InertiaのuseFormを使用\nimport { useForm } from '@inertiajs/vue3';\nconst form = useForm({ title: '' });\n\nfunction submit() {\n  form.post(\"/posts\", {\n    onSuccess: () => form.【①】(),\n  });\n}\n\n// テンプレートの送信イベントからsubmitを呼ぶ\n// form.processingで送信中を表示する",
    "filename": "postForm.ts",
    "reveal": "reset",
    "explanation": "作成はpost、部分更新はpatch、削除はdeleteを使います。resetはフォームの入力を初期値に戻します。",
    "inertia": true,
    "accepted": [
      "reset"
    ]
  },
  {
    "id": "fill-inertia-intermediate-1",
    "difficulty": "intermediate",
    "topic": "connection",
    "kind": "fill-choice",
    "prompt": "既存投稿のタイトルを部分更新し、成功した場合だけ入力を戻すために①を埋めてください。",
    "code": "// Vue版InertiaのuseFormを使用\nimport { useForm } from '@inertiajs/vue3';\nconst form = useForm({ title: '' });\n\nfunction submit() {\n  form.【①】(\"/posts/7\", {\n    onSuccess: () => form.reset(),\n  });\n}\n\n// テンプレートの送信イベントからsubmitを呼ぶ\n// form.processingで送信中を表示する",
    "filename": "postForm.ts",
    "reveal": "patch",
    "explanation": "作成はpost、部分更新はpatch、削除はdeleteを使います。resetはフォームの入力を初期値に戻します。",
    "inertia": true,
    "options": [
      "post",
      "get",
      "patch",
      "delete"
    ],
    "answer": 2
  },
  {
    "id": "fill-inertia-intermediate-2",
    "difficulty": "intermediate",
    "topic": "connection",
    "kind": "fill-input",
    "prompt": "既存投稿のタイトルを部分更新し、成功した場合だけ入力を戻すために①を埋めてください。",
    "code": "// Vue版InertiaのuseFormを使用\nimport { useForm } from '@inertiajs/vue3';\nconst form = useForm({ title: '' });\n\nfunction submit() {\n  form.patch(\"/posts/7\", {\n    onSuccess: () => form.【①】(),\n  });\n}\n\n// テンプレートの送信イベントからsubmitを呼ぶ\n// form.processingで送信中を表示する",
    "filename": "postForm.ts",
    "reveal": "reset",
    "explanation": "作成はpost、部分更新はpatch、削除はdeleteを使います。resetはフォームの入力を初期値に戻します。",
    "inertia": true,
    "accepted": [
      "reset"
    ]
  },
  {
    "id": "fill-inertia-advanced-1",
    "difficulty": "advanced",
    "topic": "connection",
    "kind": "fill-choice",
    "prompt": "既存投稿を削除し、成功した場合だけ入力を戻すために①を埋めてください。",
    "code": "// Vue版InertiaのuseFormを使用\nimport { useForm } from '@inertiajs/vue3';\nconst form = useForm({ title: '' });\n\nfunction submit() {\n  form.【①】(\"/posts/7\", {\n    onSuccess: () => form.reset(),\n  });\n}\n\n// テンプレートの送信イベントからsubmitを呼ぶ\n// form.processingで送信中を表示する",
    "filename": "postForm.ts",
    "reveal": "delete",
    "explanation": "作成はpost、部分更新はpatch、削除はdeleteを使います。resetはフォームの入力を初期値に戻します。",
    "inertia": true,
    "options": [
      "patch",
      "get",
      "post",
      "delete"
    ],
    "answer": 3
  },
  {
    "id": "fill-inertia-advanced-2",
    "difficulty": "advanced",
    "topic": "connection",
    "kind": "fill-input",
    "prompt": "既存投稿を削除し、成功した場合だけ入力を戻すために①を埋めてください。",
    "code": "// Vue版InertiaのuseFormを使用\nimport { useForm } from '@inertiajs/vue3';\nconst form = useForm({ title: '' });\n\nfunction submit() {\n  form.delete(\"/posts/7\", {\n    onSuccess: () => form.【①】(),\n  });\n}\n\n// テンプレートの送信イベントからsubmitを呼ぶ\n// form.processingで送信中を表示する",
    "filename": "postForm.ts",
    "reveal": "reset",
    "explanation": "作成はpost、部分更新はpatch、削除はdeleteを使います。resetはフォームの入力を初期値に戻します。",
    "inertia": true,
    "accepted": [
      "reset"
    ]
  },
];
