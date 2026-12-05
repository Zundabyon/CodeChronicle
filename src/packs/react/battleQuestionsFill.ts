import type { Question } from '../../content';
export const battleQuestionsFill: Question[] = [
  {
    "id": "bf2-react-beginner-1",
    "difficulty": "beginner",
    "topic": "frontend",
    "kind": "fill-choice",
    "prompt": "投稿が0件のときだけ案内文を表示するために、①を埋めてください。",
    "code": "type Post = { id: number; title: string };\n\nexport function PostList({ posts }: { posts: Post[] }) {\n  return (\n    <section>\n      <h2>投稿一覧</h2>\n      {posts.length === 0 【①】 <p>投稿はまだありません</p>}\n      <ul>\n        {posts.map(post => <li key={post.id}>{post.title}</li>)}\n      </ul>\n    </section>\n  );\n}",
    "filename": "PostList.tsx",
    "reveal": "&&",
    "explanation": "&&は左側が真のときだけ右側の要素を返すので、0件のときだけ案内が出ます。||は左側が偽（1件以上ある）ときに案内を出してしまい、??は左側がnullかundefinedのときだけ右側を使うため真偽値では案内が出ません。===は比較を続けるだけで表示の条件になりません。",
    "track": "react",
    "options": [
      "||",
      "&&",
      "??",
      "==="
    ],
    "answer": 1
  },
  {
    "id": "bf2-react-beginner-2",
    "difficulty": "beginner",
    "topic": "frontend",
    "kind": "fill-input",
    "prompt": "ボタンを押すたびに表示のいいね数が1増えるように、0から始まる状態を作る関数名で①を埋めてください。",
    "code": "import { useState } from 'react';\n\nexport function LikeButton() {\n  const [likes, setLikes] = 【①】(0);\n  return (\n    <button onClick={() => setLikes(likes + 1)}>\n      いいね：{likes}\n    </button>\n  );\n}",
    "filename": "LikeButton.tsx",
    "reveal": "useState",
    "explanation": "useStateは現在の値と更新関数の組を返します。setLikesで値を変えるとReactが再描画し、新しいいいね数が表示されます。普通の変数では再描画が起きません。",
    "track": "react",
    "accepted": [
      "useState"
    ]
  },
  {
    "id": "bf2-react-intermediate-1",
    "difficulty": "intermediate",
    "topic": "frontend",
    "kind": "fill-choice",
    "prompt": "クリックしたTodoだけdoneを反転し、ほかのTodoはそのまま残した新しい配列を作るために、①を埋めてください。",
    "code": "import { useState } from 'react';\ntype Todo = { id: number; title: string; done: boolean };\n\nexport function TodoList() {\n  const [todos, setTodos] = useState<Todo[]>([]);\n  function toggle(id: number) {\n    setTodos(prev => prev.【①】(todo =>\n      todo.id === id ? { ...todo, done: !todo.done } : todo\n    ));\n  }\n  return <ul>{todos.map(todo => (\n    <li key={todo.id} onClick={() => toggle(todo.id)}>\n      {todo.done ? '✓ ' : ''}{todo.title}\n    </li>\n  ))}</ul>;\n}",
    "filename": "TodoList.tsx",
    "reveal": "map",
    "explanation": "mapは全要素を同じ件数のまま変換した新しい配列を返します。対象のTodoだけスプレッド構文で複製してdoneを反転し、それ以外は元の要素を返します。filterは要素を残すか捨てるかを決めるだけで中身を変えず、findは最初の1件、forEachはundefinedを返すため配列になりません。",
    "track": "react",
    "options": [
      "filter",
      "forEach",
      "find",
      "map"
    ],
    "answer": 3
  },
  {
    "id": "bf2-react-intermediate-2",
    "difficulty": "intermediate",
    "topic": "frontend",
    "kind": "fill-input",
    "prompt": "親から渡されるuserIdが変わったときに投稿を取り直すため、依存配列の①を埋めてください。",
    "code": "import { useEffect, useState } from 'react';\ntype Post = { id: number; title: string };\n\nexport function UserPosts({ userId }: { userId: number }) {\n  const [posts, setPosts] = useState<Post[]>([]);\n  useEffect(() => {\n    fetch(`/api/users/${userId}/posts`)\n      .then(res => res.json())\n      .then(setPosts);\n  }, [【①】]);\n  return <ul>{posts.map(post => (\n    <li key={post.id}>{post.title}</li>\n  ))}</ul>;\n}",
    "filename": "UserPosts.tsx",
    "reveal": "userId",
    "explanation": "依存配列に入れた値が前回の描画から変わると、Reactはエフェクトを再実行します。エフェクト内で使っているuserIdを入れると、別のユーザーに切り替えたときに取り直します。空配列だと初回だけ、依存配列を省略すると毎回の描画後に実行されます。",
    "track": "react",
    "accepted": [
      "userId"
    ]
  },
  {
    "id": "bf2-react-advanced-1",
    "difficulty": "advanced",
    "topic": "frontend",
    "kind": "fill-choice",
    "prompt": "コンポーネントが画面から外れたときにタイマーを止め、時計の更新が重複しないようにするために、①を埋めてください。",
    "code": "import { useEffect, useState } from 'react';\n\nexport function Clock() {\n  const [now, setNow] = useState(() => new Date());\n  useEffect(() => {\n    const id = setInterval(() => setNow(new Date()), 1000);\n    // 外れたとき（開発時のStrict Modeによる再実行前も）に呼ばれる後始末\n    return () => 【①】(id);\n  }, []);\n  return <p>現在時刻：{now.toLocaleTimeString()}</p>;\n}",
    "filename": "Clock.tsx",
    "reveal": "clearInterval",
    "explanation": "エフェクトが返す関数は、コンポーネントが外れるときや再実行の前に呼ばれます。setIntervalで登録したタイマーはclearIntervalで止めます。後始末でsetIntervalを呼ぶとタイマーが増え、removeEventListenerはイベント登録の解除、cancelAnimationFrameはrequestAnimationFrameの取り消しに使うもので、このタイマーは止まりません。",
    "track": "react",
    "options": [
      "clearInterval",
      "setInterval",
      "removeEventListener",
      "cancelAnimationFrame"
    ],
    "answer": 0
  },
  {
    "id": "bf2-react-advanced-2",
    "difficulty": "advanced",
    "topic": "frontend",
    "kind": "fill-input",
    "prompt": "入力が300ミリ秒止まってから検索します。再描画をまたいでタイマーIDを保持し、書き換えても再描画を起こさない入れ物を作るように、①を埋めてください。",
    "code": "import { useRef, useState } from 'react';\n\nexport function SearchBox({ onSearch }: { onSearch: (q: string) => void }) {\n  const [query, setQuery] = useState('');\n  const timerRef = 【①】<number | undefined>(undefined);\n  function handleChange(value: string) {\n    setQuery(value);\n    window.clearTimeout(timerRef.current);\n    timerRef.current = window.setTimeout(() => onSearch(value), 300);\n  }\n  return <input value={query} onChange={e => handleChange(e.target.value)} />;\n}",
    "filename": "SearchBox.tsx",
    "reveal": "useRef",
    "explanation": "useRefが返すオブジェクトは再描画しても同じものが使われ、currentを書き換えても再描画は起きません。表示に使わないタイマーIDの保持に向きます。useStateでは更新のたびに再描画され、currentプロパティもありません。関数内の普通の変数は再描画のたびに作り直され、前のタイマーを取り消せません。",
    "track": "react",
    "accepted": [
      "useRef"
    ]
  },
];

export const battleQuestionsFillReasons: Record<string, Record<string, string>> = {
  'bf2-react-beginner-1':{'||':'||は左が偽のときに右を返します。0件のときは左がtrueなので案内が出ず、1件以上のときに出てしまいます。','??':'??は左がnullかundefinedのときだけ右を使います。左は真偽値なので、案内は一度も表示されません。','===':'===は値の比較で、表示するかどうかの条件にはなりません。左がtrueのときだけ右を返す&&を使います。'},
  'bf2-react-intermediate-1':{'filter':'filterは要素を残すか捨てるかを決めるだけで、中身を変えません。コールバックが常にオブジェクトを返すため、全件がそのまま残ります。','forEach':'forEachは各要素に処理をするだけでundefinedを返します。setTodosへ新しい配列を渡せません。','find':'findは条件に合う最初の1件だけを返します。配列全体を変換した新しい配列にはなりません。'},
  'bf2-react-advanced-1':{'setInterval':'setIntervalはタイマーを新しく登録する関数です。後始末で呼ぶとタイマーが止まらず、さらに増えます。','removeEventListener':'removeEventListenerはaddEventListenerで登録したイベントの解除に使います。setIntervalのタイマーは止まりません。','cancelAnimationFrame':'cancelAnimationFrameはrequestAnimationFrameの予約を取り消す関数です。setIntervalのIDを渡しても時計の更新は止まりません。'},
};
