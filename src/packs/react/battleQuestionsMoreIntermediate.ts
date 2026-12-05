import type { Difficulty, Question } from '../../content';

// 正解位置を0→1→2→3の順に回し、バッチ内で偏らないようにする。
let ordinal = 0;
const choice = (
  id: string, difficulty: Difficulty, topic: Question['topic'], prompt: string,
  options: [string, string, string, string], answer: number, explanation: string,
  extra: Partial<Question> = {},
): Question => {
  const slot = ordinal++ % 4;
  const shuffled: [string, string, string, string] = [...options];
  [shuffled[answer], shuffled[slot]] = [shuffled[slot], shuffled[answer]];
  return { id, difficulty, topic, kind: 'choice', prompt, options: shuffled, answer: slot, reveal: shuffled[slot], explanation, ...extra };
};
export const battleQuestionsMoreIntermediate: Question[] = [
  // React
  choice('bmi2-r-i-1', 'intermediate', 'frontend', 'カード全体のクリックで詳細を開く。中の削除ボタンを押したとき、カードのonClickまで動かないようにするには？', ['ボタンのハンドラでevent.stopPropagation()を呼ぶ', 'ボタンのハンドラでevent.preventDefault()を呼ぶ', 'ボタンのハンドラでfalseを返す', 'カードのkeyを削除する'], 0, 'stopPropagation()はクリックが親要素へ伝わるのを止めます。preventDefault()はフォーム送信などブラウザ既定の動作を止めるもので、親への伝播は止めません。Reactではfalseを返しても伝播は止まりません。', { track: 'react', code: '<div onClick={openDetail}>\n  <button onClick={(event) => { /* ? */ onDelete(post.id); }}>削除</button>\n</div>' }),
  choice('bmi2-r-i-2', 'intermediate', 'frontend', 'pageが変わるたびに投稿を取得し直したい。useEffectの依存配列に入れるものは？', ['[page]', '[]', '[posts]', '依存配列を省略する'], 0, '依存配列に入れた値が変わったときだけ処理が再実行されます。[]は最初の表示時だけ、省略は毎回の描画後に実行します。[posts]は取得結果のsetPostsで新しい配列になるたびに再取得が起きます。', { track: 'react', code: 'useEffect(() => {\n  fetchPosts(page).then(setPosts);\n}, /* ? */);' }),
  choice('bmi2-r-i-3', 'intermediate', 'frontend', '削除ボタンを押したときだけonDelete(post.id)を呼びたい。正しい指定は？', ['onClick={() => onDelete(post.id)}', 'onClick={onDelete(post.id)}', 'onClick="onDelete(post.id)"', 'onClick={onDelete}(post.id)'], 0, 'アロー関数で包むと、クリック時に引数付きで呼べます。onClick={onDelete(post.id)}は描画の時点で関数を実行し、その戻り値を渡してしまいます。文字列ではハンドラになりません。', { track: 'react' }),
  choice('bmi2-r-i-4', 'intermediate', 'frontend', 'postsが空配列のとき、このTSXは画面に何を表示する？', ['0という文字', '何も表示しない', 'PostListが空のまま表示される', 'falseという文字'], 0, '&&は左側が偽の値ならその値をそのまま返します。posts.lengthが0なら0が返り、Reactは数値の0を文字として描画します。posts.length > 0のように真偽値にすると何も表示しません。', { track: 'react', code: '{posts.length && <PostList posts={posts} />}' }),
  choice('bmi2-r-i-5', 'intermediate', 'frontend', 'titleが"旧題"のとき、このハンドラを実行した。console.logに出る値は？', ['"旧題"', '"新題"', 'undefined', 'エラーになる'], 0, 'setterは次の描画のstateを予約するだけで、実行中のハンドラ内のtitleは変わりません。新しい値は次の描画で読めます。直後に使いたいなら変数に入れた値を使います。', { track: 'react', code: 'function rename() {\n  setTitle("新題");\n  console.log(title);\n}' }),
];

export const battleQuestionsMoreIntermediateReasons: Record<string, Record<string, string>> = {
  'bmi2-r-i-1': {
    'ボタンのハンドラでevent.preventDefault()を呼ぶ': 'preventDefault()はフォーム送信など既定の動作を止めるだけです。クリックは親へ伝わるので、カードのonClickも動きます。',
    'ボタンのハンドラでfalseを返す': '昔のHTMLのonclick属性の書き方との混同です。Reactのハンドラでfalseを返しても、伝播も既定動作も止まりません。',
    'カードのkeyを削除する': 'keyは一覧の項目を見分けるための値で、イベントの伝わり方には関係しません。',
  },
  'bmi2-r-i-2': {
    '[]': '空の依存配列では最初の表示時に1回だけ実行されます。pageが変わっても再取得しません。',
    '[posts]': 'setPostsで新しい配列が入るたびにpostsが変わるため、取得が繰り返し起きます。再取得のきっかけにしたいのはpageです。',
    '依存配列を省略する': '省略すると描画のたびに実行されます。取得のたびに再描画が起き、通信が止まらなくなります。',
  },
  'bmi2-r-i-3': {
    'onClick={onDelete(post.id)}': 'これは描画の時点でonDeleteを実行し、その戻り値を渡してしまいます。押したときに呼ぶには関数で包みます。',
    'onClick="onDelete(post.id)"': 'HTMLの属性の書き方との混同です。Reactでは文字列ではなく、関数を波括弧で渡します。',
    'onClick={onDelete}(post.id)': 'JSXとして正しい書き方ではありません。引数を付けたいならアロー関数の中で呼びます。',
  },
  'bmi2-r-i-4': {
    '何も表示しない': 'falseやnullなら何も表示されません。しかし&&は左側の0をそのまま返し、Reactは数値の0を描画します。',
    'PostListが空のまま表示される': '左側の0は偽の値なので、&&の右側にあるPostListは評価されません。',
    'falseという文字': '&&はfalseに変換せず、左側の値（0）を返します。それにReactはfalseを文字として描画しません。',
  },
  'bmi2-r-i-5': {
    '"新題"': 'setterはすぐにはtitleを書き換えません。新しい値は次の描画で読めます。',
    'undefined': 'titleは消えておらず、この描画の時点の値である"旧題"のままです。',
    'エラーになる': 'setterの直後にstateを読んでもエラーにはならず、古い値が読めるだけです。',
  },
};
