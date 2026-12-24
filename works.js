// ===== 作品はここだけ編集すればOK（追加・削除・並べ替え） =====
// layout: "lead"=最初の大きな1本 / "wide"=横型 / "tall"=縦型
// date: 開催日・撮影日・公開日 / stat: 再生数 / tiktok: TikTokのURL
// loop: 先頭で自動再生する軽い版（音なし）
// notice / noticeText: 「非公式」などの断り書き
// tool: 使った編集ソフト（担当の後ろにカッコで表示） / made: 目立たせたい作り方の説明
// silent: true … 音声を外して載せている作品（insta があれば「音ありで見る」を表示）
const WORKS = [
  { layout: "lead", id: "curry", loop: "media/curry-loop.mp4", name: "おひさまかれぃ シネマCM", role: "編集", tool: "Premiere Pro", len: "15秒", date: "神戸市東灘区住吉宮町3丁目15-19 1階",
    head: "3つの映画館で上映。",
    desc: "JR住吉駅から徒歩3分のカレー店「おひさまかれぃ」のCMです。",
    note: ["ミント神戸・神戸ハーバーランド　2026.12.25 – 2027.1.7", "西宮ガーデンズ　2027.1.1 – 1.14"],
    insta: "https://www.instagram.com/raymay.film/reel/DgowiOeJovF/" },
  { layout: "wide", id: "inbound", name: "インバウンドPREMIUM交流会", role: "撮影・編集", tool: "Premiere Pro", len: "1分39秒", date: "2026.12.18 開催",
    desc: "ホテルモントレ グラスミア大阪で開かれた交流会の記録映像。会場の熱気を、横型の本編と縦型の30秒版に。",
    insta: "https://www.instagram.com/raymay.film/reel/DhHLNwsSXhT/" },
  { layout: "wide", id: "live", name: "ワヤフェスDX HAN-KUN ほか", role: "即日編集", tool: "Premiere Pro", len: "1分37秒", date: "2026.9.20 開催", silent: true,
    desc: "大阪北港マリーナの野外フェス。ライブ当日のうちに、出演者ごとの縦型動画に仕上げました。" },
  { layout: "wide", id: "surf", name: "SBS GAMES ROUND 2 琵琶湖大会", role: "撮影・編集", tool: "Premiere Pro", len: "30秒", silent: true, date: "2026.10.25 開催",
    desc: "ボートサーフィン大会の記録。岸と船の上の両方から撮影しました。",
    insta: "https://www.instagram.com/raymay.film/reel/De9NEuFPdVb/" },
  { layout: "tall", id: "maedori", name: "前撮りの裏側", role: "撮影・編集", tool: "Premiere Pro", len: "1分19秒", date: "2026.9.7 撮影", silent: true,
    desc: "遊園地と草原での前撮りに密着。ふたりの笑顔と、撮影する人たちの動きも一緒に残しました。",
    insta: "https://www.instagram.com/raymay.film/reel/DgKfU9Tvulh/" },
  { layout: "tall", id: "vlog", name: "撮影1日密着 in 琵琶湖", role: "撮影・編集", tool: "Premiere Pro", len: "1分8秒", date: "2026.10.25 撮影", silent: true,
    desc: "朝5時の準備から表彰式まで。時刻のテロップで、撮影の1日を追いかけます。",
    insta: "https://www.instagram.com/raymay.film/reel/De9giftPnt1/" },
  { layout: "tall", id: "pan", name: "Pang Pang Pang", role: "自主制作", tool: "Premiere Pro", len: "14秒", date: "2026.11.26 公開", silent: true,
    desc: "フランスパン1本を、魔法の杖のように、バットのように。勢いのあるカットでつなぎました。",
    insta: "https://www.instagram.com/raymay.film/reel/DgNPa5HvCZm/" },
  { layout: "tall", id: "gym", name: "パーソナルジム MOLEVO", role: "編集", tool: "Premiere Pro", len: "30秒", silent: true, date: "2026.10.19 公開", stat: "9万回以上再生",
    desc: "ジムの「あるある」を短いコメディに。冒頭のテロップで状況を伝え、会話のテンポで見せます。",
    insta: "https://www.instagram.com/reel/Deq5PvXSfZZ/" },
  { layout: "tall", id: "sanga", notice: "非公式", noticeText: "クラブやリーグとは関係のない、個人の自主制作です。", name: "京都サンガF.C. プレミアリーグ風​ゴール演出", role: "自主制作", made: "After Effectsで制作したモーショングラフィックス", len: "6秒", silent: true, date: "2026.5.2 公開", stat: "約3万回再生",
    desc: "スコア表示から「GOAL」の演出、得点後の表示まで。中継画面の動きをつくりました。",
    tiktok: "https://www.tiktok.com/@06rem90/video/7634968763871448340" },
  { layout: "tall", id: "stand", name: "ずまのおすすめ パソコンスタンド", role: "台本作成・撮影・編集", tool: "Premiere Pro", len: "33秒", silent: true, date: "2026.11.29 公開", stat: "3万回以上再生",
    desc: "「会議続きで首バキバキの人」と、冒頭で悩みに呼びかける構成。良さを5つに分けて伝えます。",
    tiktok: "https://www.tiktok.com/@zumaica/video/7713326705624026376" },
];

// 今年つくったもの。合計は自動計算
const MADE = [
  { name: "縦型ショート・リール", n: 68, desc: "人物トーク、店の紹介、1日密着、ライブの即日編集。テロップとテンポで見せる動画。" },
  { name: "商品紹介", n: 31, desc: "TikTok Shop向け。同じ商品で切り口を変えた複数パターンも作ります。" },
  { name: "企業・店舗・イベント", n: 19, desc: "CM、店舗PR、学校紹介、企業の新卒研修、講演や大会の記録。" },
  { name: "ウェディング", n: 10, desc: "エンドロール、オープニング、前撮りの裏側。" },
  { name: "YouTube", n: 7, desc: "お店めぐりや企画ものの長尺編集。" },
];
// ===== ここまで =====
