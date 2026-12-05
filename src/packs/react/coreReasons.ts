// Wrong-choice reasons for the core questions, matched by exact option text.
export const coreReasons: Record<string, Record<string, string>> = {

  'r-b-1':{'マイグレーション':'マイグレーションはデータベースの構造を管理するものです。Reactの画面の部品はコンポーネントです。','ルート':'ルートはURLと処理の行き先を結びつけます。画面を再利用する部品の名前とは役割が違います。','ミドルウェア':'ミドルウェアはリクエストの前後に共通処理を挟む仕組みです。Reactの画面の部品はコンポーネントです。'},
  'r-b-2':{'state':'stateはコンポーネントが保持する状態です。親から子への入力はpropsと呼びます。','route':'routeはURLの行き先を表します。子コンポーネントへの入力はpropsです。','migration':'migrationはデータベースの構造変更を管理します。コンポーネントへ値を渡す仕組みではありません。'},
  'r-b-3':{'props':'propsは親から受け取る入力です。部品自身が更新して覚える値はstateです。','controller':'controllerはサーバー側のリクエスト処理などを整理します。Reactで変化する値を保持するのはstateです。','schema':'schemaはデータの構造を表します。Reactの再描画に使う状態の名前はstateです。'},
};
