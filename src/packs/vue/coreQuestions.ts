import type { Difficulty, Question } from '../../content';

const choice = (id: string, difficulty: Difficulty, topic: Question['topic'], prompt: string, options: [string,string,string,string], answer: number, explanation: string, extra: Partial<Question> = {}): Question => ({ id, difficulty, topic, kind: 'choice', prompt, options, answer, reveal: options[answer], explanation, ...extra });
export const coreQuestions: Question[] = [

  choice('v-b-1','beginner','frontend','Vueで画面の一部分を再利用する単位は？',['コンポーネント','マイグレーション','ルート','ミドルウェア'],0,'Vueの画面もコンポーネントを組み合わせて作ります。',{track:'vue'}),
  choice('v-b-2','beginner','frontend','親コンポーネントから子へ値を渡す仕組みは？',['props','emit','migration','route'],0,'propsは親から子へ渡す入力です。',{track:'vue'}),
  choice('v-b-3','beginner','frontend','Vueのテンプレートで値を表示する基本の構文は？',['{{ value }}','${value}','<% value %>','#value'],0,'二重波括弧の補間で値をテキストとして表示します。',{track:'vue'}),
  choice('v-b-4','beginner','frontend','Vueでボタンのクリックを受け取る記法は？',['@click','@route','#click','v-props'],0,'@clickはv-on:clickの省略形です。',{track:'vue'}),
  choice('v-i-1','intermediate','frontend','このコードでcountを1増やす式は？',['count++','count.value++','setCount(count + 1)','props.count++'],1,'script内でrefの値へアクセスするときは.valueを使います。',{track:'vue',code:'const count = ref<number>(0);'}),
  choice('v-i-2','intermediate','frontend','子コンポーネントから親へ出来事を通知する基本の仕組みは？',['emit','propsを書き換える','migration','computed'],0,'子から親への通知にはイベントのemitを使います。',{track:'vue'}),
  choice('v-i-3','intermediate','frontend','一覧表示で各要素を識別するために付けるものは？',[':key','@click','v-model','ref'],0,'v-forの要素には安定した:keyを指定します。',{track:'vue'}),
  choice('v-a-1','advanced','frontend','元の値から導ける表示用の値に適したものは？',['computed','同じ値を二重にrefへ保存','直接DOM操作','migration'],0,'computedは依存するリアクティブな値から導出値を計算します。',{track:'vue'}),
  choice('v-a-2','advanced','frontend','propsを子で直接変更したい。基本的にどうする？',['直接代入する','親へイベントを通知する','DOMを書き換える','型をanyにする'],1,'propsは親からの入力として扱い、変更は親へイベントで通知します。',{track:'vue'}),
  choice('v-a-3','advanced','frontend','非同期通信の結果に応じて表示を変えるには？',['結果をリアクティブな状態に入れる','HTML文字列を常に直接書き換える','propsを変異させる','CSSだけで判断する'],0,'結果と読み込み状態をリアクティブに管理してテンプレートへ反映します。',{track:'vue'}),
];
