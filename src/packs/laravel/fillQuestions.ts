import type { Question } from '../../content';
export const fillQuestions: Question[] = [
  {
    "id": "fill-laravel-beginner-1",
    "difficulty": "beginner",
    "topic": "laravel",
    "kind": "fill-choice",
    "prompt": "投稿詳細のURLをコントローラへ結び付けるために、①を埋めてください。",
    "code": "<?php\n\nuse Illuminate\\Support\\Facades\\Route;\nuse App\\Http\\Controllers\\PostController;\n\n// 投稿詳細を取得するルート\nRoute::【①】('/posts/{post}', [PostController::class, 'show']);\n\n// 投稿を保存するルート\nRoute::post('/posts', [PostController::class, 'store']);\n// 削除は別のHTTPメソッドで受け付ける\nRoute::delete('/posts/{post}', [PostController::class, 'destroy']);",
    "filename": "routes/web.php",
    "reveal": "get",
    "explanation": "詳細の取得はGET、リソースコントローラの詳細表示はshowに対応します。",
    "options": [
      "delete",
      "post",
      "get",
      "patch"
    ],
    "answer": 2
  },
  {
    "id": "fill-laravel-beginner-2",
    "difficulty": "beginner",
    "topic": "laravel",
    "kind": "fill-input",
    "prompt": "投稿詳細のURLをコントローラへ結び付けるために、①を埋めてください。",
    "code": "<?php\n\nuse Illuminate\\Support\\Facades\\Route;\nuse App\\Http\\Controllers\\PostController;\n\n// 投稿詳細を取得するルート\nRoute::get('/posts/{post}', [PostController::class, '【①】']);\n\n// 投稿を保存するルート\nRoute::post('/posts', [PostController::class, 'store']);\n// 削除は別のHTTPメソッドで受け付ける\nRoute::delete('/posts/{post}', [PostController::class, 'destroy']);",
    "filename": "routes/web.php",
    "reveal": "show",
    "explanation": "詳細の取得はGET、リソースコントローラの詳細表示はshowに対応します。",
    "accepted": [
      "show"
    ]
  },
  {
    "id": "fill-laravel-intermediate-1",
    "difficulty": "intermediate",
    "topic": "laravel",
    "kind": "fill-choice",
    "prompt": "IDに対応する投稿がなければ404にし、あればJSONで返すために①を埋めてください。",
    "code": "<?php\nnamespace App\\Http\\Controllers;\nuse App\\Models\\Post;\n\nclass PostController extends Controller\n{\n    public function show(int $id)\n    {\n        $post = Post::【①】($id);\n        return response()->json(['post' => $post]);\n    }\n}",
    "filename": "PostController.php",
    "reveal": "findOrFail",
    "explanation": "findOrFailは対象がない場合に例外を投げ、通常のLaravel処理で404になります。jsonでJSON応答を返します。",
    "options": [
      "create",
      "all",
      "count",
      "findOrFail"
    ],
    "answer": 3
  },
  {
    "id": "fill-laravel-intermediate-2",
    "difficulty": "intermediate",
    "topic": "laravel",
    "kind": "fill-input",
    "prompt": "IDに対応する投稿がなければ404にし、あればJSONで返すために①を埋めてください。",
    "code": "<?php\nnamespace App\\Http\\Controllers;\nuse App\\Models\\Post;\n\nclass PostController extends Controller\n{\n    public function show(int $id)\n    {\n        $post = Post::findOrFail($id);\n        return response()->【①】(['post' => $post]);\n    }\n}",
    "filename": "PostController.php",
    "reveal": "json",
    "explanation": "findOrFailは対象がない場合に例外を投げ、通常のLaravel処理で404になります。jsonでJSON応答を返します。",
    "accepted": [
      "json"
    ]
  },
  {
    "id": "fill-laravel-advanced-1",
    "difficulty": "advanced",
    "topic": "laravel",
    "kind": "fill-choice",
    "prompt": "論理削除した投稿を、IDで取得して復元するために①を埋めてください。",
    "code": "<?php\nnamespace App\\Http\\Controllers;\nuse App\\Models\\Post;\n\n// PostにはSoftDeletesとdeleted_at列を設定済み\nclass PostController extends Controller\n{\n    public function restore(int $id)\n    {\n        $post = Post::【①】()->findOrFail($id);\n        $post->restore();\n        return redirect('/posts');\n    }\n}",
    "filename": "PostController.php",
    "reveal": "onlyTrashed",
    "explanation": "onlyTrashedで論理削除済みの投稿を取得し、restoreでdeleted_atを解除して復元します。",
    "options": [
      "onlyTrashed",
      "withoutTrashed",
      "latest",
      "oldest"
    ],
    "answer": 0
  },
  {
    "id": "fill-laravel-advanced-2",
    "difficulty": "advanced",
    "topic": "laravel",
    "kind": "fill-input",
    "prompt": "論理削除した投稿を、IDで取得して復元するために①を埋めてください。",
    "code": "<?php\nnamespace App\\Http\\Controllers;\nuse App\\Models\\Post;\n\n// PostにはSoftDeletesとdeleted_at列を設定済み\nclass PostController extends Controller\n{\n    public function restore(int $id)\n    {\n        $post = Post::onlyTrashed()->findOrFail($id);\n        $post->【①】();\n        return redirect('/posts');\n    }\n}",
    "filename": "PostController.php",
    "reveal": "restore",
    "explanation": "onlyTrashedで論理削除済みの投稿を取得し、restoreでdeleted_atを解除して復元します。",
    "accepted": [
      "restore"
    ]
  },
];
