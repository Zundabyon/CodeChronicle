import type { Question } from '../../content';
export const fillQuestions: Question[] = [
  {
    "id": "fill-react-beginner-1",
    "difficulty": "beginner",
    "topic": "frontend",
    "kind": "fill-choice",
    "prompt": "入力欄をtitleのstateと常に同期する制御された入力にするために、①を埋めてください。",
    "code": "import { useState } from 'react';\n\nexport function PostForm() {\n  const [title, setTitle] = useState('');\n  return (\n    <section>\n      <input 【①】={title}\n        onChange={e => setTitle(e.target.value)} />\n      <p>{title}</p>\n    </section>\n  );\n}",
    "filename": "PostForm.tsx",
    "reveal": "value",
    "explanation": "valueで入力欄をstateと同期し、setTitleで変更を保存します。",
    "track": "react",
    "options": [
      "value",
      "key",
      "name",
      "defaultValue"
    ],
    "answer": 0
  },
  {
    "id": "fill-react-beginner-2",
    "difficulty": "beginner",
    "topic": "frontend",
    "kind": "fill-input",
    "prompt": "入力欄をtitleのstateと常に同期する制御された入力にするために、①を埋めてください。",
    "code": "import { useState } from 'react';\n\nexport function PostForm() {\n  const [title, setTitle] = useState('');\n  return (\n    <section>\n      <input value={title}\n        onChange={e => 【①】(e.target.value)} />\n      <p>{title}</p>\n    </section>\n  );\n}",
    "filename": "PostForm.tsx",
    "reveal": "setTitle",
    "explanation": "valueで入力欄をstateと同期し、setTitleで変更を保存します。",
    "track": "react",
    "accepted": [
      "setTitle"
    ]
  },
  {
    "id": "fill-react-intermediate-1",
    "difficulty": "intermediate",
    "topic": "frontend",
    "kind": "fill-choice",
    "prompt": "削除対象以外の投稿を残す新しい配列を作るために、①を埋めてください。",
    "code": "import { useState } from 'react';\ntype Post = { id: number; title: string };\n\nexport function PostList() {\n  const [posts, setPosts] = useState<Post[]>([]);\n  function remove(id: number) {\n    setPosts(prev => prev.【①】(post => post.id !== id));\n  }\n  return <ul>{posts.map(post => (\n    <li key={post.id}>\n      {post.title}\n      <button onClick={() => remove(post.id)}>削除</button>\n    </li>\n  ))}</ul>;\n}",
    "filename": "PostList.tsx",
    "reveal": "filter",
    "explanation": "filterは条件を満たす要素だけを新しい配列に残します。削除するIDと異なる投稿を残します。",
    "track": "react",
    "options": [
      "map",
      "filter",
      "find",
      "some"
    ],
    "answer": 1
  },
  {
    "id": "fill-react-intermediate-2",
    "difficulty": "intermediate",
    "topic": "frontend",
    "kind": "fill-input",
    "prompt": "削除対象以外の投稿を残す新しい配列を作るために、①を埋めてください。",
    "code": "import { useState } from 'react';\ntype Post = { id: number; title: string };\n\nexport function PostList() {\n  const [posts, setPosts] = useState<Post[]>([]);\n  function remove(id: number) {\n    setPosts(prev => prev.filter(post => 【①】));\n  }\n  return <ul>{posts.map(post => (\n    <li key={post.id}>\n      {post.title}\n      <button onClick={() => remove(post.id)}>削除</button>\n    </li>\n  ))}</ul>;\n}",
    "filename": "PostList.tsx",
    "reveal": "post.id !== id",
    "explanation": "filterは条件を満たす要素だけを新しい配列に残します。削除するIDと異なる投稿を残します。",
    "track": "react",
    "accepted": [
      "post.id !== id",
      "post.id!==id",
      "id !== post.id",
      "id!==post.id"
    ]
  },
  {
    "id": "fill-react-advanced-1",
    "difficulty": "advanced",
    "topic": "frontend",
    "kind": "fill-choice",
    "prompt": "同じクリックでカウントを2増やすために、①を埋めてください。",
    "code": "import { useState } from 'react';\n\nexport function Counter() {\n  const [count, setCount] = useState(0);\n  function incrementTwice() {\n    【①】(prev => prev + 1);\n    setCount(prev => prev + 1);\n  }\n  return (\n    <button onClick={incrementTwice}>\n      カウント：{count}\n    </button>\n  );\n}",
    "filename": "Counter.tsx",
    "reveal": "setCount",
    "explanation": "関数型更新は更新キューの直前の値を受け取ります。prev + 1を2回適用すると2増えます。",
    "track": "react",
    "options": [
      "count",
      "useState",
      "setCount",
      "incrementTwice"
    ],
    "answer": 2
  },
  {
    "id": "fill-react-advanced-2",
    "difficulty": "advanced",
    "topic": "frontend",
    "kind": "fill-input",
    "prompt": "同じクリックでカウントを2増やすために、①を埋めてください。",
    "code": "import { useState } from 'react';\n\nexport function Counter() {\n  const [count, setCount] = useState(0);\n  function incrementTwice() {\n    setCount(prev => prev + 1);\n    setCount(prev => 【①】);\n  }\n  return (\n    <button onClick={incrementTwice}>\n      カウント：{count}\n    </button>\n  );\n}",
    "filename": "Counter.tsx",
    "reveal": "prev + 1",
    "explanation": "関数型更新は更新キューの直前の値を受け取ります。prev + 1を2回適用すると2増えます。",
    "track": "react",
    "accepted": [
      "prev + 1",
      "prev+1",
      "1 + prev",
      "1+prev"
    ]
  },
];
