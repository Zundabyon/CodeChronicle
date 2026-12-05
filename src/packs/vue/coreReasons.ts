// Wrong-choice reasons for the core questions, matched by exact option text.
export const coreReasons: Record<string, Record<string, string>> = {
  'v-b-3':{'${value}':'${value}はJavaScriptのテンプレートリテラル内で使う書き方です。Vueのtemplateのテキスト補間は{{ value }}です。','<% value %>':'この構文はVueのテキスト補間ではありません。Vueでは二重波括弧を使います。','#value':'#valueではVueの値をテキストとして展開できません。{{ value }}と書きます。'},
  'v-b-4':{'@route':'@はイベント処理の省略記法ですが、クリックのイベント名はclickです。@clickを使います。','#click':'#clickはVueのクリックイベントを受け取る記法ではありません。@clickを使います。','v-props':'v-propsというクリック用の指示はありません。イベントにはv-on:clickまたは@clickを使います。'},
};
