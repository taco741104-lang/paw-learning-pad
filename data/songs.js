/* ==========================================================================
   兒童歡唱兒歌清單 (所有 YouTube ID 皆經 oEmbed 與 Embed 可嵌入驗證)
   另內建小星星與生日快樂歌的離線鋼琴伴奏音符，沒網路也能歡唱！
   ========================================================================== */

(function (global) {
  const SONGS = [
    {
      id: "twinkle",
      titleZh: "一閃一閃小星星",
      titleEn: "Twinkle Twinkle Little Star",
      emoji: "🌟",
      btnClass: "btn-yellow",
      videoId: "yCjJyiqpAuU",
      channel: "Super Simple Songs",
      actionTip: "🙌 手手舉高張開再握拳，跟狗狗一起一閃一閃亮晶晶！",
      lyrics: [
        "Twinkle, twinkle, little star, How I wonder what you are!",
        "一閃一閃亮晶晶，滿天都是小星星！"
      ],
      // Web Audio 離線鋼琴旋律 [頻率Hz, 拍長秒]
      melody: [
        [261.63, 0.38], [261.63, 0.38], [392.0, 0.38], [392.0, 0.38],
        [440.0, 0.38], [440.0, 0.38], [392.0, 0.72],
        [349.23, 0.38], [349.23, 0.38], [329.63, 0.38], [329.63, 0.38],
        [293.66, 0.38], [293.66, 0.38], [261.63, 0.75]
      ]
    },
    {
      id: "birthday",
      titleZh: "生日快樂歌",
      titleEn: "Happy Birthday To You",
      emoji: "🎂",
      btnClass: "btn-pink",
      videoId: "avAR7wcnhyg",
      channel: "Noodle & Pals",
      actionTip: "👏 一起拍拍手祝 {name} 和好朋友天天開心，最後假裝吹蠟燭呼——！",
      lyrics: [
        "Happy Birthday to you! Happy Birthday to {name}!",
        "祝你生日快樂，祝 {name} 天天快樂！"
      ],
      melody: [
        [261.63, 0.28], [261.63, 0.18], [293.66, 0.45], [261.63, 0.45], [349.23, 0.45], [329.63, 0.85],
        [261.63, 0.28], [261.63, 0.18], [293.66, 0.45], [261.63, 0.45], [392.0, 0.45], [349.23, 0.85]
      ]
    },
    {
      id: "two_tigers",
      titleZh: "兩隻老虎 (中文兒歌串燒)",
      titleEn: "Two Tigers & Kids Classics",
      emoji: "🐯",
      btnClass: "btn-orange",
      videoId: "zPF7SYdca_w",
      channel: "貝樂虎 BarryTiger",
      actionTip: "🐯 比出小老虎爪子，唱「真奇怪！真奇怪！」的時候搖搖頭！",
      lyrics: [
        "兩隻老虎，兩隻老虎，跑得快，跑得快！",
        "一隻沒有耳朵，一隻沒有尾巴，真奇怪，真奇怪！"
      ],
      melody: [
        [261.63, 0.34], [293.66, 0.34], [329.63, 0.34], [261.63, 0.34],
        [261.63, 0.34], [293.66, 0.34], [329.63, 0.34], [261.63, 0.34],
        [329.63, 0.34], [349.23, 0.34], [392.0, 0.68],
        [329.63, 0.34], [349.23, 0.34], [392.0, 0.68]
      ]
    },
    {
      id: "abc",
      titleZh: "ABC 字母歌",
      titleEn: "The Alphabet Song",
      emoji: "🔤",
      btnClass: "btn-blue",
      videoId: "MgmIHtp-ZQM",
      channel: "Super Simple ABCs",
      actionTip: "👆 跟著節奏點點看，唱到最後一起大喊「Now I know my ABCs!」",
      lyrics: [
        "A B C D E F G, H I J K L M N O P...",
        "Q R S, T U V, W X Y and Z!"
      ]
    },
    {
      id: "bus",
      titleZh: "公車輪子轉呀轉",
      titleEn: "The Wheels On The Bus",
      emoji: "🚌",
      btnClass: "btn-green",
      videoId: "9UasekNr8KI",
      channel: "Super Simple Songs",
      actionTip: "🔄 雙手畫大圓圈「Round and round!」，按喇叭時大喊「Beep beep beep!」",
      lyrics: [
        "The wheels on the bus go round and round, round and round!",
        "The horn on the bus goes beep, beep, beep!"
      ]
    },
    {
      id: "baby_shark",
      titleZh: "鯊魚寶寶 (Baby Shark)",
      titleEn: "Baby Shark Dance",
      emoji: "🦈",
      btnClass: "btn-purple",
      videoId: "XqZsoesa55w",
      channel: "Pinkfong",
      actionTip: "🦈 小鯊魚用兩根手指合起來，大鯊魚用雙手張大嘴巴「Doo doo doo!」",
      lyrics: [
        "Baby shark, doo doo doo doo doo doo!",
        "Mommy shark, Daddy shark, doo doo doo doo doo doo!"
      ]
    },
    {
      id: "brush_song",
      titleZh: "快樂刷牙歌",
      titleEn: "Brush Your Teeth",
      emoji: "🪥",
      btnClass: "btn-blue",
      videoId: "wooYZCJI7WI",
      channel: "Pinkfong",
      actionTip: "🪥 伸出食指假裝小牙刷，跟著音樂上刷刷、下刷刷！",
      lyrics: [
        "Brush, brush, brush your teeth, brush them every day!",
        "上排刷刷、下排刷刷，蛀牙怪獸通通跑光光！"
      ]
    }
  ];

  global.PupPad = global.PupPad || {};
  global.PupPad.Songs = { SONGS };
})(window);
