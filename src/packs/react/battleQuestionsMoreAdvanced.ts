import type { Difficulty, Question } from '../../content';

// 正解をoptions[0]に書き、slotで表示位置を指定する（バッチ内で正解位置を分散させるため）。
const choice = (
  id: string, difficulty: Difficulty, topic: Question['topic'], prompt: string,
  options: [string, string, string, string], slot: number, explanation: string,
  extra: Partial<Question> = {},
): Question => {
  const shuffled: [string, string, string, string] = [...options];
  [shuffled[0], shuffled[slot]] = [shuffled[slot], shuffled[0]];
  return { id, difficulty, topic, kind: 'choice', prompt, options: shuffled, answer: slot, reveal: shuffled[slot], explanation, ...extra };
};
export const battleQuestionsMoreAdvanced: Question[] = [
  // React（r-a-4〜r-a-8に対応）
  choice('bma2-r-1', 'advanced', 'frontend', '削除ボタンを押した直後に投稿を一覧から消し、API通信が失敗したら元に戻したい。適切な流れは？', [
    '削除前の配列を控えてから除外し、失敗時に控えをsetPostsで戻す',
    '先に除外し、通信が失敗しても画面はそのままにする',
    '通信が成功するまで一覧を変えず、成功後に除外する',
    '失敗したら消した投稿をposts.pushで末尾に足し直す',
  ], 1, '押した直後に消す楽観的更新では、失敗時に戻すため削除前の状態を控えます。失敗を放置するとサーバと画面が食い違います。成功を待つ方法は安全ですが「直後に消す」条件に合いません。pushはstateを直接変更し、元の順序も崩れます。', { track: 'react' }),
  choice('bma2-r-2', 'advanced', 'frontend', '数千件の投稿を並べ替えて表示する。入力欄の1文字ごとの再描画で並べ替えが毎回走って重い。postsとsortKeyが変わったときだけ計算するには？', [
    'useMemo(() => sortPosts(posts, sortKey), [posts, sortKey])',
    'useMemo(() => sortPosts(posts, sortKey), [])',
    'useEffectで並べ替え、結果を別のstateへsetする',
    '初回の並べ替え結果をuseRefに入れて使い続ける',
  ], 2, 'useMemoは依存配列の値が変わらない限り前回の結果を再利用します。依存配列が空だと投稿や並び順が変わっても古い結果のままです。useEffectとstateでは描画が1回余分に増え、同じ情報を二重に持ちます。useRefは値の変化で再計算も再描画もしません。', { track: 'react' }),
  choice('bma2-r-3', 'advanced', 'frontend', 'post.author.nameだけを変更した新しいpostを作りたい。元のpostとauthorを変更しない式は？', [
    '{ ...post, author: { ...post.author, name } }',
    '{ ...post, name }',
    '{ ...post }を作り、そのauthor.nameへ代入する',
    'post.author.name = nameとしてからsetPost(post)',
  ], 3, 'スプレッドは浅いコピーなので、変更する階層ごとに新しいオブジェクトを作ります。{ ...post, name }ではauthorではなくpost直下にnameが増えます。浅いコピーのauthorへ代入すると、元のpostと共有しているauthorまで変わります。同じ参照をsetしても変化を検出できない場合があります。', { track: 'react' }),
  choice('bma2-r-4', 'advanced', 'frontend', '一覧で選んだ投稿を<EditForm post={post} />で編集する。別の投稿を選んでも、前の投稿で入力途中のstateが残る。フォームの状態を投稿ごとに作り直すには？', [
    '<EditForm key={post.id} post={post} />とする',
    'useState(post.title)の初期値に任せる',
    '<EditForm key={Math.random()} post={post} />とする',
    'EditForm内でprops.post.titleへ入力値を代入する',
  ], 0, 'keyが変わるとReactは別のコンポーネントとして扱い、内部のstateを初期化します。useStateの初期値は最初の描画でだけ使われ、propsが変わっても再設定されません。乱数のkeyは描画のたびに作り直すため、入力中の文字も消えます。propsは読み取り専用です。', { track: 'react' }),
  choice('bma2-r-5', 'advanced', 'frontend', '描画ごとにconst filters = { tag }を作ってuseEffectの依存配列に入れたら、毎回再取得された。tagが変わったときだけ取得するには？', [
    '依存配列にはtagを入れ、filtersはeffectの中で作る',
    '依存配列を省略する',
    '依存配列を[]にする',
    'filtersをuseState({ tag })の初期値にして使う',
  ], 1, '依存配列は前回の値とObject.isで比べます。描画ごとに作るオブジェクトは毎回別物なので、値が同じでも変化とみなされます。依存配列を省略すると毎描画で実行し、[]ではtagが変わっても再取得しません。useStateの初期値は最初だけ使うため、後からtagが変わってもfiltersは古いままです。', { track: 'react' }),
];

export const battleQuestionsMoreAdvancedReasons: Record<string, Record<string, string>> = {
  'bma2-r-1': {
    '先に除外し、通信が失敗しても画面はそのままにする': '失敗を無視すると、サーバには残っている投稿が画面から消えたままになります。戻すための控えが必要です。',
    '通信が成功するまで一覧を変えず、成功後に除外する': '安全ですが、押した直後に消すという条件を満たしません。直後に消すなら、失敗時に戻す準備が要ります。',
    '失敗したら消した投稿をposts.pushで末尾に足し直す': 'pushはstateの配列を直接変更します。末尾に足すので元の順序も崩れます。',
  },
  'bma2-r-2': {
    'useMemo(() => sortPosts(posts, sortKey), [])': '依存配列が空なので、最初の結果を使い続けます。postsやsortKeyが変わっても並べ替え直されません。',
    'useEffectで並べ替え、結果を別のstateへsetする': '描画の後にsetするので、描画が1回余分に増えます。導ける値を別のstateに複製することにもなります。',
    '初回の並べ替え結果をuseRefに入れて使い続ける': 'useRefの値は変わっても再描画されず、自動で再計算もされません。データが変わると古い順序が残ります。',
  },
  'bma2-r-3': {
    '{ ...post, name }': 'nameがauthorの中ではなくpost直下に増えます。変えたい階層と違います。',
    '{ ...post }を作り、そのauthor.nameへ代入する': 'スプレッドは浅いコピーなので、authorは元のpostと共有したままです。代入すると元のauthorまで変わります。',
    'post.author.name = nameとしてからsetPost(post)': '元のオブジェクトを直接変更しています。同じ参照をsetすると、Reactが変化を検出できない場合があります。',
  },
  'bma2-r-4': {
    'useState(post.title)の初期値に任せる': 'useStateの初期値は最初の描画でだけ使われます。postが変わっても入力中のstateは作り直されません。',
    '<EditForm key={Math.random()} post={post} />とする': '描画のたびにkeyが変わり、1文字入力するごとにフォームが作り直されます。入力中の文字も消えます。',
    'EditForm内でprops.post.titleへ入力値を代入する': 'propsは読み取り専用の入力です。書き換えても、フォームのstateを初期化することにはなりません。',
  },
  'bma2-r-5': {
    '依存配列を省略する': '依存配列がないと、描画のたびにeffectが実行されます。毎回の再取得は止まりません。',
    '依存配列を[]にする': 'effectは最初の描画後に1回だけ実行されます。tagが変わっても再取得されません。',
    'filtersをuseState({ tag })の初期値にして使う': 'useStateの初期値は最初の描画でだけ使われます。後からtagが変わってもfiltersは古いままです。',
  },
};
