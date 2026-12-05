import type { Question } from '../../content';
export const battleQuestionsFill: Question[] = [
  {
    "id": "bf2-laravel-beginner-1",
    "difficulty": "beginner",
    "topic": "laravel",
    "kind": "fill-choice",
    "prompt": "Post::createでtitleとbodyを一括代入して保存できるようにするために、①を埋めてください。",
    "code": "<?php\n\nnamespace App\\Models;\n\nuse Illuminate\\Database\\Eloquent\\Model;\n\nclass Post extends Model\n{\n    // Post::create($request->validated()) で\n    // titleとbodyだけを一括代入で保存できるようにする\n    protected $【①】 = ['title', 'body'];\n}",
    "filename": "app/Models/Post.php",
    "reveal": "fillable",
    "explanation": "$fillableには一括代入を許可する列を並べます。$guardedは逆に一括代入を禁止する列なので、ここに書くとtitleとbodyが保存されません。$hiddenはJSONに出さない列、$castsは型変換の指定です。",
    "options": [
      "fillable",
      "guarded",
      "hidden",
      "casts"
    ],
    "answer": 0
  },
  {
    "id": "bf2-laravel-beginner-2",
    "difficulty": "beginner",
    "topic": "laravel",
    "kind": "fill-input",
    "prompt": "投稿テーブルにcreated_atとupdated_atの2列をまとめて追加するために、①を埋めてください。",
    "code": "<?php\n\nuse Illuminate\\Database\\Migrations\\Migration;\nuse Illuminate\\Database\\Schema\\Blueprint;\nuse Illuminate\\Support\\Facades\\Schema;\n\nreturn new class extends Migration\n{\n    public function up(): void\n    {\n        Schema::create('posts', function (Blueprint $table) {\n            $table->id();\n            $table->string('title');\n            // created_atとupdated_atの2列をまとめて追加する\n            $table->【①】();\n        });\n    }\n};",
    "filename": "database/migrations/2024_01_01_000000_create_posts_table.php",
    "reveal": "timestamps",
    "explanation": "timestamps()はcreated_atとupdated_atをまとめて追加し、Eloquentは保存時にこの2列を自動で記録します。timestampsTz()もタイムゾーン付きで同じ2列を追加するので正解として扱います。softDeletes()はdeleted_atを追加するもので別の列です。",
    "accepted": [
      "timestamps",
      "timestampsTz"
    ]
  },
  {
    "id": "bf2-laravel-intermediate-1",
    "difficulty": "intermediate",
    "topic": "laravel",
    "kind": "fill-choice",
    "prompt": "公開済みの投稿を作成日時が新しい順に並べて返すために、①を埋めてください。",
    "code": "<?php\nnamespace App\\Http\\Controllers;\nuse App\\Models\\Post;\n\nclass PostController extends Controller\n{\n    public function index()\n    {\n        // 公開済みの投稿を、作成日時が新しい順に並べて返す\n        $posts = Post::where('published', true)\n            ->【①】()\n            ->get();\n        return response()->json(['posts' => $posts]);\n    }\n}",
    "filename": "PostController.php",
    "reveal": "latest",
    "explanation": "latest()は引数を省略するとcreated_atの降順（新しい順）に並べます。oldest()は昇順なので古い順になります。orderByは並べる列を引数で必ず指定する必要があり、groupByは並び替えではなく集約のための指定です。",
    "options": [
      "oldest",
      "groupBy",
      "latest",
      "orderBy"
    ],
    "answer": 2
  },
  {
    "id": "bf2-laravel-intermediate-2",
    "difficulty": "intermediate",
    "topic": "laravel",
    "kind": "fill-input",
    "prompt": "ログイン中のユーザーの投稿として新しい投稿を保存し、user_idを手で指定しないで済むように、①を埋めてください。",
    "code": "<?php\nnamespace App\\Http\\Controllers;\nuse Illuminate\\Http\\Request;\n\nclass PostController extends Controller\n{\n    public function store(Request $request)\n    {\n        $data = $request->validate(['title' => ['required', 'string']]);\n        // ログイン中ユーザーのposts関係から作るので、user_idは自動で入る\n        $post = $request->user()->posts()->【①】($data);\n        return response()->json(['post' => $post], 201);\n    }\n}",
    "filename": "PostController.php",
    "reveal": "create",
    "explanation": "hasMany関係のcreateは、渡した配列で新しいモデルを保存し、親のuser_idを自動で設定します。saveは配列ではなくモデルのインスタンスを受け取り、makeは保存せずにモデルを作るだけです。",
    "accepted": [
      "create"
    ]
  },
  {
    "id": "bf2-laravel-advanced-1",
    "difficulty": "advanced",
    "topic": "laravel",
    "kind": "fill-choice",
    "prompt": "ポリシーで更新が許可されない場合は403で処理を止めるために、①を埋めてください。",
    "code": "<?php\nnamespace App\\Http\\Controllers;\nuse App\\Models\\Post;\nuse Illuminate\\Http\\Request;\nuse Illuminate\\Support\\Facades\\Gate;\n\nclass PostController extends Controller\n{\n    public function update(Request $request, Post $post)\n    {\n        // PostPolicyのupdateで許可されなければ、ここで処理を止める\n        Gate::【①】('update', $post);\n        $post->update($request->validate(['title' => ['required', 'string']]));\n        return response()->json(['post' => $post]);\n    }\n}",
    "filename": "PostController.php",
    "reveal": "authorize",
    "explanation": "Gate::authorizeは許可されないときに例外を投げ、Laravelが403の応答に変換します。allows・denies・checkは真偽値を返すだけなので、ifで結果を使わないこのコードでは、許可されなくても次の行の更新が実行されてしまいます。",
    "options": [
      "allows",
      "authorize",
      "denies",
      "check"
    ],
    "answer": 1
  },
  {
    "id": "bf2-laravel-advanced-2",
    "difficulty": "advanced",
    "topic": "laravel",
    "kind": "fill-input",
    "prompt": "slugは他の投稿と重複させませんが、更新中の投稿自身が持つ現在のslugは重複扱いにしないために、①を埋めてください。",
    "code": "<?php\nnamespace App\\Http\\Controllers;\nuse App\\Models\\Post;\nuse Illuminate\\Http\\Request;\nuse Illuminate\\Validation\\Rule;\n\nclass PostController extends Controller\n{\n    public function update(Request $request, Post $post)\n    {\n        // slugは他の投稿と重複禁止。ただし更新中の投稿自身の値は重複扱いにしない\n        $data = $request->validate([\n            'slug' => ['required', Rule::unique('posts')->【①】($post->id)],\n        ]);\n        $post->update($data);\n        return response()->json(['post' => $post]);\n    }\n}",
    "filename": "PostController.php",
    "reveal": "ignore",
    "explanation": "Rule::unique('posts')だけでは、slugを変えずに保存すると自分自身の行と重複したと判定されます。ignoreに投稿のIDを渡すと、その行を重複の確認から除外します。IDはリクエストの入力ではなく、ルートモデル結合で得た$postから取ります。",
    "accepted": [
      "ignore"
    ]
  },
];

export const battleQuestionsFillReasons: Record<string, Record<string, string>> = {
  'bf2-laravel-beginner-1':{'guarded':'$guardedは一括代入を禁止する列の指定です。titleとbodyを書くと、その2列が保存されなくなります。','hidden':'$hiddenはJSONや配列に変換するときに隠す列の指定です。一括代入の許可とは関係ありません。','casts':'$castsは列の値を日付や真偽値などへ変換する指定です。一括代入を許可する列は$fillableに書きます。'},
  'bf2-laravel-intermediate-1':{'oldest':'oldest()はcreated_atの昇順で並べるため、古い順になります。新しい順はlatest()です。','groupBy':'groupByは同じ値の行をまとめる集約の指定で、並び替えではありません。','orderBy':'orderByは並べる列を引数で必ず指定します。引数なしでは使えず、指定しても既定は昇順です。'},
  'bf2-laravel-advanced-1':{'allows':'allowsは許可されたかを真偽値で返すだけです。結果をifで使っていないので、許可されなくても更新が実行されます。','denies':'deniesは拒否されたかを真偽値で返すだけです。このコードでは処理が止まらず、403になりません。','check':'checkは真偽値で判定結果を返すだけです。例外を投げて403にするのはauthorizeです。'},
};
