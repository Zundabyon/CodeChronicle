// Dungeon explanations placed along the route. Bodies are authored with /question-author;
// placements come from the dungeon layouts (docs/production/chapter-two-act1-dungeon-request.md).
export type DungeonLesson={title:string;lines:string[]};
import { tablets } from '../packs/laravel/tablets';
const L=(title:string,...lines:string[]):DungeonLesson=>({title,lines});
// Signboards belong to the world; tablets come from the backend pack (docs/architecture/language-packs.md).
// shortcut: the only backend pack is laravel; take its tablets from the learning settings when a second one arrives.
const tabletPack='laravel';
export const dungeonLessons:Record<string,DungeonLesson>={
  ...tablets,
  // 調べられる立て看板（タイトルが会話の話者になる）
  'sign-shore':L('立て看板',
    '潮風にかすれた文字で、こう書いてある。',
    '「東　商業王国 王都 ── 関所まで、街道を半日」',
    '「北　職人の町 ── 崖崩れのため、当分のあいだ通行止め」',
    '板の隅に、新しい張り紙が一枚。「知識を持つ者は、関所にて申し出ること。 ── 王命」'),
  'sign-royal-wanted':L('張り紙の掲示板',
    '色あせた手配書が、何枚も重ねて貼られている。',
    '「手配：字の読める者、計算のできる者、古い書物を持つ者。見つけしだい関所へ差し出すこと。かくまった者も同罪とする。 ── 王命」',
    'いちばん下の古い張り紙には、別の文字がかすかに残っている。「凱旋祝い　英雄王、魔物の群れより国を救う」'),
  'sign-royal-castle':L('立て看板',
    '「王城 ── 許可なき者、これより先に立ち入るべからず」',
    '城門の向こうは、まだ固く閉ざされている。（王城から先は制作中です）'),
};

// Read state lives in save.readBooks under a prefix, so no new save field is needed.
export const lessonReadId=(id:string)=>'lesson:'+id;
export const isLessonRead=(readBooks:string[],id:string)=>readBooks.includes(lessonReadId(id));
export const lessonReadIds=()=>Object.keys(dungeonLessons).map(lessonReadId);
// Every tablet comes with a diagram (public/lessons/<pack>/<id>-960x600.png) and can be reread in the gallery.
export const lessonImage=(id:string)=>/^([rcud]-|undersea-review-)/.test(id)&&dungeonLessons[id]?`lessons/${tabletPack}/${id}-960x600.png`:undefined;
export const galleryGroups:[string,string[]][]=[['読解の書庫','r-'],['創生の工房','c-'],['改変の回廊','u-'],['忘却の墓所','d-'],['海底の古道','undersea-review-']]
  .map(([name,prefix])=>[name,Object.keys(dungeonLessons).filter(id=>id.startsWith(prefix))]);
export const galleryLessons=galleryGroups.flatMap(([,ids])=>ids);
