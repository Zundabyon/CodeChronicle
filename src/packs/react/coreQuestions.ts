import type { Difficulty, Question } from '../../content';

const choice = (id: string, difficulty: Difficulty, topic: Question['topic'], prompt: string, options: [string,string,string,string], answer: number, explanation: string, extra: Partial<Question> = {}): Question => ({ id, difficulty, topic, kind: 'choice', prompt, options, answer, reveal: options[answer], explanation, ...extra });
export const coreQuestions: Question[] = [
  choice('r-b-1','beginner','frontend','Reactで画面の一部分を再利用する単位は？',['コンポーネント','マイグレーション','ルート','ミドルウェア'],0,'ReactのUIはコンポーネントを組み合わせて作ります。',{track:'react'}),
  choice('r-b-2','beginner','frontend','親コンポーネントから子に渡す値は？',['state','props','route','migration'],1,'propsは親から子に渡す読み取り専用の入力です。',{track:'react'}),
  choice('r-b-3','beginner','frontend','画面内で変化し、再描画に使う値は？',['props','state','controller','schema'],1,'stateが変わると、Reactは必要な表示を更新します。',{track:'react'}),
  choice('r-b-4','beginner','frontend','TSXで複数の要素を返すとき、外側に使えるものは？',['Fragment','Route','Seeder','Request'],0,'Fragment（<>...</>）なら余分なDOM要素を増やさずに要素をまとめられます。',{track:'react'}),
  choice('r-i-1','intermediate','frontend','useStateの更新で正しい書き方は？',['count = count + 1','setCount(count + 1)','props.count++','return count++'],1,'stateはsetterを使って更新します。',{track:'react',code:'const [count, setCount] = useState(0);'}),
  choice('r-i-2','intermediate','frontend','配列から一覧を描画するとき、各要素に必要な識別子は？',['key','id属性のみ','ref','name'],0,'keyは兄弟要素の間で一意にし、Reactが項目を追跡できるようにします。',{track:'react'}),
  choice('r-i-3','intermediate','frontend','この型でtitleはどう扱われる？',['必須の文字列','省略可能な文字列','数値のみ','任意の関数'],1,'? はプロパティが省略可能であることを示します。',{track:'react',code:'type Props = { title?: string };'}),
  choice('r-a-1','advanced','frontend','前のstateを元に更新するとき、安全な書き方は？',['setCount(count + 1)を連続で2回','setCount(prev => prev + 1)','count++','props.count = 1'],1,'関数型更新は直前のstateを受け取るので、連続更新でも意図を表せます。',{track:'react'}),
  choice('r-a-2','advanced','frontend','子の複数箇所で同じ状態が必要。まず検討する設計は？',['各子が別々に保持','共通の親へ状態を持ち上げる','DOMを直接書き換える','すべてグローバル変数にする'],1,'共有状態は共通の親に持たせ、propsで必要な子へ渡すのが基本です。',{track:'react'}),
  choice('r-a-3','advanced','frontend','この関数で配列の要素を直接変更しない方法は？',['items.push(item)','items[0] = item','setItems(prev => [...prev, item])','props.items.push(item)'],2,'新しい配列を作ってstate setterへ渡すと、更新を追跡しやすくなります。',{track:'react'}),
];
