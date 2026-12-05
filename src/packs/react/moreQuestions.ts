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
  // React: 表示 → 入力 → 更新
  choice('r-b-5', 'beginner', 'frontend', '投稿の配列から投稿カードを並べるときに使う配列メソッドは？', ['map', 'find', 'includes', 'join'], 0, 'mapで各投稿をReact要素へ変換できます。', { track: 'react' }),
  choice('r-b-6', 'beginner', 'frontend', '投稿タイトルを入力する欄をstateと同期する組み合わせは？', ['valueとonChange', 'keyとclassName', 'refとRoute', 'srcとalt'], 0, 'valueにstateを渡し、onChangeでsetterを呼ぶ制御された入力にします。', { track: 'react' }),
  choice('r-b-7', 'beginner', 'frontend', '投稿が0件のときだけ「まだ投稿がありません」を表示したい。適切な条件は？', ['posts.length === 0', 'posts.length > 0', 'posts === nullだけ', 'title.length > 0'], 0, '配列の長さが0なら、空の一覧用の案内を表示できます。', { track: 'react' }),

  choice('r-i-4', 'intermediate', 'frontend', '投稿フォームを画面内で処理し、ブラウザの通常送信を止めるには？', ['イベントのpreventDefault()を呼ぶ', '配列を直接変更する', 'keyを消す', 'propsを再代入する'], 0, 'submitイベントのpreventDefault()で通常のページ遷移を抑えられます。', { track: 'react', code: 'function handleSubmit(event: React.FormEvent<HTMLFormElement>) { /* ? */ }' }),
  choice('r-i-5', 'intermediate', 'frontend', '投稿一覧のkeyとして適切な値は？', ['post.id', '配列のindexを常に使う', 'Math.random()の結果', '全行で同じ文字列'], 0, '投稿が並び替わっても変わらないIDをkeyにします。', { track: 'react', code: 'posts.map(post => <PostCard key={/* ? */} post={post} />)' }),
  choice('r-i-6', 'intermediate', 'frontend', '子の投稿カードから親の削除処理を呼びたい。親から渡すものは？', ['削除用の関数をpropsで渡す', '子から親のstateへ直接代入する', 'DOMを直接消す', 'keyを削除する'], 0, '親が削除関数を渡せば、子はクリック時に投稿IDを伝えられます。', { track: 'react' }),

  choice('r-a-4', 'advanced', 'frontend', '削除後に投稿ID 7 だけを除いた新しいstateを作る式は？', ['setPosts(prev => prev.filter(post => post.id !== 7))', 'posts.splice(7, 1)', 'posts[7] = undefined', 'props.posts.pop()'], 0, 'filterで新しい配列を作り、IDが7以外の投稿だけを残します。', { track: 'react' }),
  choice('r-a-5', 'advanced', 'frontend', '検索語から絞り込み一覧を作る設計として適切なのは？', ['postsとqueryから表示一覧を計算する', '同じ投稿を別のstateにも常に複製する', '検索ごとにDOMを直接消す', 'queryをpropsへ代入する'], 0, '元の投稿と検索語から導ける一覧は、描画時に計算できます。', { track: 'react' }),
  choice('r-a-6', 'advanced', 'frontend', '編集中の投稿だけtitleを更新した新しい配列を作る式は？', ['posts.map(p => p.id === id ? { ...p, title } : p)', 'posts.find(p => p.id === id).title = title', 'posts.push({ id, title })', 'posts.forEach(p => p.title = title)'], 0, 'mapとオブジェクトの展開で対象だけ新しい値にし、他の投稿を残します。', { track: 'react' }),

  // 投稿の操作を一歩ずつ組み立てる追加問題
  choice('r-b-8', 'beginner', 'frontend', '「投稿する」ボタンを押したときにsaveを呼ぶReactの指定は？', ['onClick={save}', 'onClick="save"', 'onSubmit={save}をボタンに指定', 'click={save}'], 0, 'Reactではイベント名をonClickとし、関数を波括弧で渡します。', { track: 'react' }),
  choice('r-b-9', 'beginner', 'frontend', '投稿タイトルを画面に文字として表示するTSXは？', ['<h2>{post.title}</h2>', '<h2>post.title</h2>', '<h2>${post.title}</h2>', '<h2 v-model="post.title" />'], 0, 'JSXでは波括弧の中にJavaScriptの式を書いて値を表示します。', { track: 'react' }),
  choice('r-i-7', 'intermediate', 'frontend', '空白だけの投稿タイトルを送らないため、送信前に使う文字列メソッドは？', ['title.trim()', 'title.map()', 'title.push()', 'title.filter()'], 0, 'trim()で前後の空白を除き、残りが空文字なら送信を止められます。', { track: 'react' }),
  choice('r-i-8', 'intermediate', 'frontend', '投稿の保存中に送信ボタンの連打を防ぐReactの指定は？', ['disabled={saving}', 'disabled="saving"', 'onClick={saving}', 'key={saving}'], 0, '保存中を表す真偽値をdisabledに渡すと、送信ボタンを無効にできます。', { track: 'react' }),
  choice('r-a-7', 'advanced', 'frontend', '投稿を新しい順に並べたい。stateの配列を直接変更しない式は？', ['[...posts].sort(comparePosts)', 'posts.sort(comparePosts)', 'posts.reverse()', 'posts.splice(0, 1)'], 0, 'sortは元の配列を変更するため、コピーしてから並べ替えます。', { track: 'react' }, 2),
  choice('r-a-8', 'advanced', 'frontend', '投稿一覧の取得中に検索条件が変わった。古い結果を反映しない対策は？', ['古いリクエストを中止するか結果を無視する', '古い結果を必ず先にstateへ入れる', 'propsを書き換える', 'keyを毎回乱数にする'], 0, '通信の後始末を行い、現在の条件に合わない結果で画面を上書きしないようにします。', { track: 'react' }),
];
