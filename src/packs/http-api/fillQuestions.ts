import type { Question } from '../../content';
export const fillQuestions: Question[] = [
  {
    "id": "fill-api-beginner-1",
    "difficulty": "beginner",
    "topic": "connection",
    "kind": "fill-choice",
    "prompt": "一覧を取得してJSON本文を読み取るために、①を埋めてください。",
    "code": "type Post = { id: number; title: string };\n\nasync function loadPosts(): Promise<Post[]> {\n  const response = await fetch('/api/posts', {\n    method: '【①】',\n  });\n  if (!response.ok) {\n    throw new Error('取得に失敗しました');\n  }\n  const posts: Post[] = await response.json();\n  return posts;\n}",
    "filename": "postsApi.ts",
    "reveal": "GET",
    "explanation": "取得はGETを使います。json()で応答本文をJSONとして解析します。",
    "inertia": false,
    "options": [
      "GET",
      "POST",
      "DELETE",
      "PATCH"
    ],
    "answer": 0
  },
  {
    "id": "fill-api-beginner-2",
    "difficulty": "beginner",
    "topic": "connection",
    "kind": "fill-input",
    "prompt": "一覧を取得してJSON本文を読み取るために、①を埋めてください。",
    "code": "type Post = { id: number; title: string };\n\nasync function loadPosts(): Promise<Post[]> {\n  const response = await fetch('/api/posts', {\n    method: 'GET',\n  });\n  if (!response.ok) {\n    throw new Error('取得に失敗しました');\n  }\n  const posts: Post[] = await response.【①】();\n  return posts;\n}",
    "filename": "postsApi.ts",
    "reveal": "json",
    "explanation": "取得はGETを使います。json()で応答本文をJSONとして解析します。",
    "inertia": false,
    "accepted": [
      "json"
    ]
  },
  {
    "id": "fill-api-intermediate-1",
    "difficulty": "intermediate",
    "topic": "connection",
    "kind": "fill-choice",
    "prompt": "JSONで投稿を送信するために、①を埋めてください。",
    "code": "async function createPost(title: string) {\n  const response = await fetch('/api/posts', {\n    method: 'POST',\n    headers: {\n      'Content-Type': '【①】',\n    },\n    body: JSON.stringify({ title }),\n  });\n  if (!response.ok) throw new Error('保存失敗');\n  return response.json();\n}",
    "filename": "postsApi.ts",
    "reveal": "application/json",
    "explanation": "Content-TypeでJSON本文を伝え、JSON.stringifyでオブジェクトをJSON文字列へ変換します。",
    "inertia": false,
    "options": [
      "text/plain",
      "application/json",
      "text/html",
      "multipart/form-data"
    ],
    "answer": 1
  },
  {
    "id": "fill-api-intermediate-2",
    "difficulty": "intermediate",
    "topic": "connection",
    "kind": "fill-input",
    "prompt": "JSONで投稿を送信するために、①を埋めてください。",
    "code": "async function createPost(title: string) {\n  const response = await fetch('/api/posts', {\n    method: 'POST',\n    headers: {\n      'Content-Type': 'application/json',\n    },\n    body: JSON.【①】({ title }),\n  });\n  if (!response.ok) throw new Error('保存失敗');\n  return response.json();\n}",
    "filename": "postsApi.ts",
    "reveal": "stringify",
    "explanation": "Content-TypeでJSON本文を伝え、JSON.stringifyでオブジェクトをJSON文字列へ変換します。",
    "inertia": false,
    "accepted": [
      "stringify"
    ]
  },
  {
    "id": "fill-api-advanced-1",
    "difficulty": "advanced",
    "topic": "connection",
    "kind": "fill-choice",
    "prompt": "204の削除成功で空の本文を解析しないように、①を埋めてください。",
    "code": "async function deletePost(id: number) {\n  const response = await fetch(`/api/posts/${id}`, {\n    method: 'DELETE',\n  });\n  if (!response.【①】) throw new Error('削除失敗');\n  if (response.status === 204) {\n    return;\n  }\n  const result = await response.json();\n  return result;\n}",
    "filename": "postsApi.ts",
    "reveal": "ok",
    "explanation": "okでHTTPの成功範囲を確認します。204 No Contentには本文がないのでJSON解析の前にreturnします。",
    "inertia": false,
    "options": [
      "bodyUsed",
      "redirected",
      "ok",
      "url"
    ],
    "answer": 2
  },
  {
    "id": "fill-api-advanced-2",
    "difficulty": "advanced",
    "topic": "connection",
    "kind": "fill-input",
    "prompt": "204の削除成功で空の本文を解析しないように、①を埋めてください。",
    "code": "async function deletePost(id: number) {\n  const response = await fetch(`/api/posts/${id}`, {\n    method: 'DELETE',\n  });\n  if (!response.ok) throw new Error('削除失敗');\n  if (response.status === 【①】) {\n    return;\n  }\n  const result = await response.json();\n  return result;\n}",
    "filename": "postsApi.ts",
    "reveal": "204",
    "explanation": "okでHTTPの成功範囲を確認します。204 No Contentには本文がないのでJSON解析の前にreturnします。",
    "inertia": false,
    "accepted": [
      "204"
    ]
  },
];
