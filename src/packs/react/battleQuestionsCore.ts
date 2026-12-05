import type { Difficulty, Question } from '../../content';

const choice = (id: string, difficulty: Difficulty, topic: Question['topic'], prompt: string, options: [string, string, string, string], answer: number, explanation: string, extra: Partial<Question> = {}): Question => ({ id, difficulty, topic, kind: 'choice', prompt, options, answer, reveal: options[answer], explanation, ...extra });
export const battleQuestionsCore: Question[] = [
  // React 初級（r-b-1〜4に対応）
  choice('bc2-r-b-1', 'beginner', 'frontend', 'TSXで自作のコンポーネントを <PostCard /> のように使いたい。関数名の書き方は？', ['大文字で始める（PostCard）', '小文字で始める（postCard）', '先頭に$を付ける（$PostCard）', '先頭に数字を付ける（1PostCard）'], 0, 'Reactは小文字で始まるタグをHTML要素として扱うため、自作コンポーネント名は大文字で始めます。$や数字始まりは名前の規則ではありません。', { track: 'react' }),
  choice('bc2-r-b-2', 'beginner', 'frontend', '親が <Greeting name="ソラ" /> と書いた。子でnameを受け取る書き方は？', ['function Greeting(name)', 'function Greeting({ name })', 'function Greeting([name])', 'function Greeting(...name)'], 1, 'propsは1つのオブジェクトとして渡るので、{ name } と分割代入して取り出します。(name) と書くとprops全体のオブジェクトが入り、[name] は配列として扱うため値を取り出せません。', { track: 'react' }),
  choice('bc2-r-b-3', 'beginner', 'frontend', 'const [count, setCount] = useState(0) の setCount は何？', ['現在の値', '初期値の0', 'countを更新する関数', '1つ前の値'], 2, 'useStateは「現在の値」と「更新する関数」の組を返します。setCountを呼ぶと値が変わり、画面が描き直されます。初期値は引数の0で、前の値を保持する専用の要素はありません。', { track: 'react' }),
  choice('bc2-r-b-4', 'beginner', 'frontend', 'TSXで要素にCSSのクラス名を付ける属性は？', ['class', 'styleClass', 'cssClass', 'className'], 3, 'JSXではclassがJavaScriptの予約語と重なるため、DOMのプロパティ名に合わせてclassNameと書きます。styleClassやcssClassという属性はありません。', { track: 'react' }),

  // React 中級（r-i-1〜3に対応）
  choice('bc2-r-i-1', 'intermediate', 'frontend', 'ボタンを押してhandleを実行した。console.logに出る値は？（countは0から始まる）', ['0', '5', 'undefined', 'エラーになる'], 0, 'stateはその描画時点の値として固定されます。setCount(5)は次の描画を予約するだけなので、同じ関数内のcountは0のままです。5になるのは次の描画からです。', { track: 'react', code: 'const [count, setCount] = useState(0);\nfunction handle() {\n  setCount(5);\n  console.log(count);\n}' }),
  choice('bc2-r-i-2', 'intermediate', 'frontend', '<PostCard key={post.id} post={post} /> と渡した。PostCardの中で props.key を読むと？', ['post.idの値', 'undefined（keyはpropsとして渡らない）', '配列のindex', '描画が止まるエラー'], 1, 'keyはReactが一覧の項目を見分けるための特別な指定で、子のpropsには含まれません。子でIDが必要なら、別の名前（例: id={post.id}）でも渡します。', { track: 'react' }),
  choice('bc2-r-i-3', 'intermediate', 'frontend', 'この型のstatusに渡せる値は？', ['任意の文字列', "'draft' と 'published' を同時に", "'draft' か 'published' のどちらか", 'trueかfalse'], 2, '| はユニオン型で「どれか1つ」を表します。文字列リテラル型なので、それ以外の文字列は型エラーになります。', { track: 'react', code: "type Props = { status: 'draft' | 'published' };" }),

  // React 上級（r-a-1〜3に対応）
  choice('bc2-r-a-1', 'advanced', 'frontend', 'stateのformは { title, body } を持つ。bodyを残してtitleだけ変える更新は？', ['setForm({ title })', 'form.title = title; setForm(form)', 'setForm(prev => { prev.title = title; return prev; })', 'setForm(prev => ({ ...prev, title }))'], 3, '展開した新しいオブジェクトでtitleだけ上書きすると、bodyを保ったまま更新できます。setForm({ title })はbodyが消え、元のオブジェクトを書き換えて同じ参照を渡すと、Reactは変化なしと判断して再描画しないことがあります。', { track: 'react' }),
  choice('bc2-r-a-2', 'advanced', 'frontend', 'ログイン中のユーザーを、深い階層の多くの部品が使う。propsの受け渡しが何段も続くとき検討するものは？', ['Context（createContextとuseContext）', '各部品で同じuseStateを複製する', 'windowのグローバル変数に入れる', 'useRefで各部品に保持する'], 0, 'Contextを使うと、途中の部品を経由せずに離れた子へ値を届けられます。useStateの複製は値がずれ、グローバル変数やuseRefは変更しても再描画されません。', { track: 'react' }),
  choice('bc2-r-a-3', 'advanced', 'frontend', 'useEffect内でsetIntervalを開始した。部品が画面から消えたときにタイマーを止めるには？', ['依存配列を空の[]にするだけ', 'effectから () => clearInterval(id) を返す', 'useStateの初期値でclearIntervalを呼ぶ', 'onClickでclearIntervalを呼ぶ'], 1, 'effectが返した関数はクリーンアップとして、部品が消えるときや次の実行前に呼ばれます。空の依存配列は開始の回数を制限するだけで、停止はしません。', { track: 'react' }),
];

export const battleQuestionsCoreReasons: Record<string, Record<string, string>> = {
  'bc2-r-b-1': { '小文字で始める（postCard）': '小文字で始まるタグは、ReactがdivなどのHTML要素として扱います。自作のコンポーネントとしては描画されません。', '先頭に$を付ける（$PostCard）': '$を付ける決まりはありません。Reactが部品と見分ける基準は、先頭が大文字かどうかです。', '先頭に数字を付ける（1PostCard）': 'JavaScriptの名前は数字で始められません。部品名は大文字で始めます。' },
  'bc2-r-b-2': { 'function Greeting(name)': 'この書き方ではnameにpropsオブジェクト全体が入ります。中のnameを取り出すには { name } と書きます。', 'function Greeting([name])': 'propsは配列ではなくオブジェクトなので、配列の分割代入では値を取り出せません。', 'function Greeting(...name)': '残余引数にすると、propsを配列にまとめるだけです。name属性の値そのものにはなりません。' },
  'bc2-r-b-3': { '現在の値': '現在の値は1番目のcountです。2番目のsetCountは、値を更新する関数です。', '初期値の0': '初期値はuseStateに渡した引数です。setCountは値ではなく、更新に使う関数です。', '1つ前の値': 'useStateは前の値を別に返しません。前の値が必要なら setCount(prev => …) の引数で受け取ります。' },
  'bc2-r-b-4': { 'class': 'HTMLではclassですが、JSXではJavaScriptの予約語と重なるため、classNameと書きます。', 'styleClass': 'styleClassという属性はありません。CSSのクラス名はclassNameで指定します。', 'cssClass': 'cssClassという属性はありません。ReactではclassNameを使います。' },
  'bc2-r-i-1': { '5': 'setCountは次の描画を予約するだけです。同じ関数内のcountは、この描画時点の0のままです。', 'undefined': 'countは初期値の0を持っています。setCountを呼んでも、その場でundefinedにはなりません。', 'エラーになる': 'setCountの直後にcountを読んでも、エラーにはなりません。古い値の0が読めるだけです。' },
  'bc2-r-i-2': { 'post.idの値': 'keyはReactが一覧の項目を見分けるための特別な指定で、子のpropsには渡りません。', '配列のindex': 'keyは配列のindexに置き換えられて渡るわけではありません。props.keyはundefinedです。', '描画が止まるエラー': 'props.keyを読んでも描画は止まりません。値がundefinedになるだけです。' },
  'bc2-r-i-3': { '任意の文字列': "'draft'と'published'は文字列リテラル型です。それ以外の文字列は型エラーになります。", "'draft' と 'published' を同時に": 'ユニオン型の | は「どれか1つ」を表します。二つの値を同時に持つ意味ではありません。', 'trueかfalse': '真偽値ではなく、二つの文字列のどちらかを受け取る型です。' },
  'bc2-r-a-1': { 'setForm({ title })': '新しいオブジェクトにtitleしかないため、bodyが消えます。...prevで残りの値を引き継ぎます。', 'form.title = title; setForm(form)': '元のオブジェクトを直接書き換えて同じ参照を渡すと、Reactが変化に気付かず、再描画されないことがあります。', 'setForm(prev => { prev.title = title; return prev; })': '関数型の更新でも、prevを書き換えて同じ参照を返すと、変化として扱われません。' },
  'bc2-r-a-2': { '各部品で同じuseStateを複製する': 'stateを複製すると、部品ごとに値が別々になってずれます。共有する値は1か所で持ちます。', 'windowのグローバル変数に入れる': 'グローバル変数を変えてもReactは再描画しないため、表示が更新されません。', 'useRefで各部品に保持する': 'useRefは値を変えても再描画されず、部品ごとに別の値になります。共有には向きません。' },
  'bc2-r-a-3': { '依存配列を空の[]にするだけ': '空の依存配列は、effectの実行回数を制限するだけです。開始したタイマーは止まりません。', 'useStateの初期値でclearIntervalを呼ぶ': '初期値は最初の描画で使われるだけなので、部品が消えるときには呼ばれません。', 'onClickでclearIntervalを呼ぶ': 'クリックされなければタイマーが残ります。部品が消えるときの後片付けはeffectが返す関数で行います。' },
};
