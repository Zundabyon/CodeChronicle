import type { Question } from '../../content';
export const battleQuestionsFill: Question[] = [
  {
    "id": "bf2-api-beginner-1",
    "difficulty": "beginner",
    "topic": "connection",
    "kind": "fill-choice",
    "prompt": "JSONの読み取りが終わるのを待ってから投稿のタイトルを使うために、①を埋めてください。",
    "code": "type Post = { id: number; title: string };\n\nasync function loadPost(id: number): Promise<Post> {\n  const response = await fetch(`/api/posts/${id}`);\n  if (!response.ok) {\n    throw new Error('取得に失敗しました');\n  }\n  // JSONの読み取りが終わるのを待ってから値を使う\n  const post: Post = 【①】 response.json();\n  console.log(post.title);\n  return post;\n}",
    "filename": "postsApi.ts",
    "reveal": "await",
    "explanation": "response.json()はすぐに値ではなくPromiseを返します。awaitで解析の完了を待つと、postに投稿のデータが入ります。asyncは関数の宣言に付けるもので式の前には書けず、returnやnewもこの位置では代入の式になりません。",
    "inertia": false,
    "options": [
      "return",
      "await",
      "async",
      "new"
    ],
    "answer": 1
  },
  {
    "id": "bf2-api-beginner-2",
    "difficulty": "beginner",
    "topic": "connection",
    "kind": "fill-input",
    "prompt": "ログイン時に受け取ったトークンをBearer方式で送るため、ヘッダー名で①を埋めてください。",
    "code": "type Post = { id: number; title: string };\n\nasync function loadMyPosts(token: string): Promise<Post[]> {\n  const response = await fetch('/api/me/posts', {\n    headers: {\n      // ログイン時に受け取ったトークンをBearer方式で送る\n      '【①】': `Bearer ${token}`,\n    },\n  });\n  if (!response.ok) throw new Error('取得に失敗しました');\n  return response.json();\n}",
    "filename": "postsApi.ts",
    "reveal": "Authorization",
    "explanation": "認証情報はAuthorizationヘッダーに「Bearer トークン」の形で送ります。HTTPのヘッダー名は大文字小文字を区別しないため、authorizationも正解です。Content-Typeは送る本文の形式、Acceptは受け取りたい形式を伝えるヘッダーです。",
    "inertia": false,
    "accepted": [
      "Authorization",
      "authorization"
    ]
  },
  {
    "id": "bf2-api-intermediate-1",
    "difficulty": "intermediate",
    "topic": "connection",
    "kind": "fill-choice",
    "prompt": "認証切れなどのエラーでも、リダイレクトではなくJSONのエラー応答を返してほしいとLaravelへ伝えるために、①を埋めてください。",
    "code": "async function loadPost(id: number) {\n  const response = await fetch(`/api/posts/${id}`, {\n    headers: {\n      // エラー時もログイン画面へのリダイレクトではなく、\n      // JSONのエラー応答を返してほしいとLaravelへ伝える\n      '【①】': 'application/json',\n    },\n  });\n  if (!response.ok) {\n    const error = await response.json();\n    throw new Error(error.message);\n  }\n  return response.json();\n}",
    "filename": "postsApi.ts",
    "reveal": "Accept",
    "explanation": "Acceptは受け取りたい応答の形式を伝えます。LaravelはAcceptがJSONの要求を、エラー時もJSONを期待しているものとして扱います。Content-Typeは送信する本文の形式で、本文のないGETでは意味がありません。Authorizationは認証情報、Cache-Controlはキャッシュの指定です。",
    "inertia": false,
    "options": [
      "Content-Type",
      "Authorization",
      "Cache-Control",
      "Accept"
    ],
    "answer": 3
  },
  {
    "id": "bf2-api-intermediate-2",
    "difficulty": "intermediate",
    "topic": "connection",
    "kind": "fill-input",
    "prompt": "投稿のタイトルだけを部分更新するため、HTTPメソッド名を大文字で①に入力してください。",
    "code": "type Post = { id: number; title: string };\n\n// routes/api.php に Route::patch('/posts/{post}', ...) を定義済み\nasync function renamePost(id: number, title: string): Promise<Post> {\n  const response = await fetch(`/api/posts/${id}`, {\n    method: '【①】',\n    headers: { 'Content-Type': 'application/json' },\n    body: JSON.stringify({ title }),\n  });\n  if (!response.ok) throw new Error('更新失敗');\n  return response.json();\n}",
    "filename": "postsApi.ts",
    "reveal": "PATCH",
    "explanation": "一部の項目だけを更新する要求にはPATCHを使い、サーバー側のRoute::patchと一致させます。PUTは資源全体の置き換え、POSTは作成に使います。fetchはgetやpostなどの小文字を大文字へ直しますが、patchは直さずそのまま送るため、大文字で書くのが安全です。",
    "inertia": false,
    "accepted": [
      "PATCH"
    ]
  },
  {
    "id": "bf2-api-advanced-1",
    "difficulty": "advanced",
    "topic": "connection",
    "kind": "fill-choice",
    "prompt": "新しい検索を始めるときに前の検索要求を中止できるように、fetchへ中止の合図を渡すために、①を埋めてください。",
    "code": "let controller: AbortController | null = null;\n\nasync function searchPosts(query: string) {\n  // 新しい検索を始める前に、前の検索要求を中止する\n  controller?.abort();\n  controller = new AbortController();\n  const response = await fetch(`/api/posts?q=${encodeURIComponent(query)}`, {\n    【①】: controller.signal,\n  });\n  if (!response.ok) throw new Error('検索失敗');\n  return response.json();\n}",
    "filename": "postsApi.ts",
    "reveal": "signal",
    "explanation": "fetchのsignalオプションにAbortControllerのsignalを渡すと、abort()を呼んだときにその要求を中止できます。keepaliveはページを閉じた後も送信を続ける指定、cacheはHTTPキャッシュの使い方、modeはCORSの扱いの指定で、中止とは関係ありません。",
    "inertia": false,
    "options": [
      "signal",
      "keepalive",
      "cache",
      "mode"
    ],
    "answer": 0
  },
  {
    "id": "bf2-api-advanced-2",
    "difficulty": "advanced",
    "topic": "connection",
    "kind": "fill-input",
    "prompt": "自分で中止した古い検索要求は、失敗として扱わず静かに終えるために、エラー名で①を埋めてください。",
    "code": "let controller: AbortController | null = null;\n\nasync function searchPosts(query: string, show: (posts: unknown[]) => void) {\n  controller?.abort();\n  controller = new AbortController();\n  try {\n    const url = `/api/posts?q=${encodeURIComponent(query)}`;\n    const response = await fetch(url, { signal: controller.signal });\n    if (!response.ok) throw new Error('検索失敗');\n    show(await response.json());\n  } catch (error) {\n    // 自分で中止した古い検索は失敗として表示しない\n    if (error instanceof DOMException && error.name === '【①】') return;\n    throw error;\n  }\n}",
    "filename": "postsApi.ts",
    "reveal": "AbortError",
    "explanation": "理由を渡さずにabort()すると、fetchや本文の読み取りはnameがAbortErrorのDOMExceptionで失敗します。これだけを無視すれば、通信障害やHTTPエラーは呼び出し元へ伝えたまま、中止した古い検索の結果を表示しません。TimeoutErrorはAbortSignal.timeoutによる時間切れで、今回の中止とは別です。",
    "inertia": false,
    "accepted": [
      "AbortError"
    ]
  },
];

export const battleQuestionsFillReasons: Record<string, Record<string, string>> = {
  'bf2-api-beginner-1':{'return':'returnはこの位置では代入の式になりません。値を使う前に解析の完了を待つにはawaitを使います。','async':'asyncは関数の宣言に付けるもので、式の前には書けません。Promiseの完了を待つのはawaitです。','new':'newはクラスからオブジェクトを作る演算子です。response.json()のPromiseの完了は待てません。'},
  'bf2-api-intermediate-1':{'Content-Type':'Content-Typeは送る本文の形式を伝えるヘッダーです。本文のないGETでは、受け取りたい形式は伝わりません。','Authorization':'Authorizationは認証情報を送るヘッダーです。応答の形式をJSONにしてほしいという指定にはなりません。','Cache-Control':'Cache-Controlはキャッシュの扱いを指定するヘッダーです。エラー応答の形式は変わりません。'},
  'bf2-api-advanced-1':{'keepalive':'keepaliveはページを閉じた後も送信を続けるための指定です。要求を中止する合図にはなりません。','cache':'cacheはHTTPキャッシュの使い方の指定です。AbortControllerによる中止とは関係ありません。','mode':'modeはCORSの扱いを決める指定です。中止の合図はsignalで渡します。'},
};
