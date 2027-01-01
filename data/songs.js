/* ==========================================================================
   兒童歡唱兒歌清單 (14 首經 oEmbed 與 Embed 驗證可嵌入播放 + 4 大分類 + 離線鋼琴旋律)
   ========================================================================== */

(function (global) {
  const CATEGORIES = [
    { id: "all",     label: "🎶 全部 (14)" },
    { id: "classic", label: "🎂 經典童謠" },
    { id: "dance",   label: "💃 律動唱跳" },
    { id: "habit",   label: "🧼 生活好習慣" },
    { id: "english", label: "🔤 英文啟蒙" }
  ];

  const SONGS = [
    {
      id: "twinkle",
      category: "classic",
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
      melody: [
        [261.63, 0.38], [261.63, 0.38], [392.0, 0.38], [392.0, 0.38],
        [440.0, 0.38], [440.0, 0.38], [392.0, 0.72],
        [349.23, 0.38], [349.23, 0.38], [329.63, 0.38], [329.63, 0.38],
        [293.66, 0.38], [293.66, 0.38], [261.63, 0.75]
      ]
    },
    {
      id: "birthday",
      category: "classic",
      titleZh: "生日快樂歌",
      titleEn: "Happy Birthday To You",
      emoji: "🎂",
      btnClass: "btn-pink",
      videoId: "avAR7wcnhyg",
      channel: "Noodle & Pals",
      actionTip: "👏 一起拍拍手祝 {name} 天天開心，最後假裝吹蠟燭呼——！",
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
      category: "classic",
      titleZh: "兩隻老虎＋中文兒歌",
      titleEn: "Two Tigers & Kids Classics",
      emoji: "🐯",
      btnClass: "btn-orange",
      videoId: "zPF7SYdca_w",
      channel: "貝樂虎 BarryTiger",
      actionTip: "🐯 比出小老虎爪子，唱「真奇怪！」的時候搖搖頭！",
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
      id: "old_macdonald",
      category: "classic",
      titleZh: "王老先生有塊地",
      titleEn: "Old MacDonald Had A Farm",
      emoji: "🐄",
      btnClass: "btn-green",
      videoId: "5oYKonYBujg",
      channel: "Super Simple Songs",
      actionTip: "🐮 跟著農場小動物一起大聲學叫聲：Moo! Oink! Quack!",
      lyrics: [
        "Old MacDonald had a farm, E-I-E-I-O!",
        "王老先生有塊地，伊呀伊呀唷！"
      ]
    },
    {
      id: "baby_shark",
      category: "dance",
      titleZh: "鯊魚寶寶 (Baby Shark)",
      titleEn: "Baby Shark Dance",
      emoji: "🦈",
      btnClass: "btn-purple",
      videoId: "XqZsoesa55w",
      channel: "Pinkfong",
      actionTip: "🦈 小鯊魚用兩根手指合起來，大鯊魚雙手張開「Doo doo doo!」",
      lyrics: [
        "Baby shark, doo doo doo doo doo doo!",
        "Mommy shark, Daddy shark, doo doo doo doo doo doo!"
      ]
    },
    {
      id: "bus",
      category: "dance",
      titleZh: "公車輪子轉呀轉",
      titleEn: "The Wheels On The Bus",
      emoji: "🚌",
      btnClass: "btn-yellow",
      videoId: "9UasekNr8KI",
      channel: "Super Simple Songs",
      actionTip: "🔄 雙手畫大圓圈「Round and round!」，按喇叭大喊「Beep beep beep!」",
      lyrics: [
        "The wheels on the bus go round and round, round and round!",
        "The horn on the bus goes beep, beep, beep!"
      ]
    },
    {
      id: "if_happy",
      category: "dance",
      titleZh: "如果感到幸福你就拍拍手",
      titleEn: "If You're Happy",
      emoji: "😊",
      btnClass: "btn-pink",
      videoId: "wqvQAcloTRQ",
      channel: "Noodle & Pals",
      actionTip: "👏 開心時拍拍手、生氣時跺跺腳，跟歌曲一起練習表情！",
      lyrics: [
        "If you're happy, happy, happy, clap your hands!",
        "如果感到幸福你就拍拍手，啪啪！"
      ]
    },
    {
      id: "five_monkeys",
      category: "dance",
      titleZh: "五隻小猴子",
      titleEn: "Five Little Monkeys",
      emoji: "🐒",
      btnClass: "btn-orange",
      videoId: "ZhODBFQ2-bQ",
      channel: "Super Simple Songs",
      actionTip: "🖐️ 伸出五根手指頭一起倒數 5、4、3、2、1，搖搖頭說 No more monkeys!",
      lyrics: [
        "Five little monkeys jumping on the bed!",
        "Mama called the doctor and the doctor said: No more monkeys jumping on the bed!"
      ]
    },
    {
      id: "brush_song",
      category: "habit",
      titleZh: "快樂刷牙歌",
      titleEn: "Brush Your Teeth",
      emoji: "🪥",
      btnClass: "btn-blue",
      videoId: "wooYZCJI7WI",
      channel: "Pinkfong",
      actionTip: "🪥 伸出食指當小牙刷，跟著音樂上刷刷、下刷刷！",
      lyrics: [
        "Brush, brush, brush your teeth, brush them every day!",
        "上排刷刷、下排刷刷，蛀牙怪獸通通跑光光！"
      ]
    },
    {
      id: "wash_hands",
      category: "habit",
      titleZh: "泡泡洗手歌",
      titleEn: "The Hand Washing Song",
      emoji: "🧼",
      btnClass: "btn-green",
      videoId: "n6c0LRZcxSg",
      channel: "Noodle & Pals",
      actionTip: "🫧 手心手背搓搓泡泡，把小病菌通通沖掉！",
      lyrics: [
        "Wash, wash, wash your hands, wash them nice and clean!",
        "濕搓沖捧擦，小手洗香香最健康！"
      ]
    },
    {
      id: "clean_up",
      category: "habit",
      titleZh: "收玩具魔法歌",
      titleEn: "Clean Up Song",
      emoji: "🧸",
      btnClass: "btn-purple",
      videoId: "SFE0mMWbA-Y",
      channel: "Super Simple Songs",
      actionTip: "📦 玩完玩具播放這首歌，跟 {name} 比賽誰收得最快！",
      lyrics: [
        "Clean up, clean up, everybody, everywhere!",
        "收玩具囉！幫小玩具找到回家的路！"
      ]
    },
    {
      id: "abc",
      category: "english",
      titleZh: "ABC 字母歌",
      titleEn: "The Alphabet Song",
      emoji: "🔤",
      btnClass: "btn-blue",
      videoId: "MgmIHtp-ZQM",
      channel: "Super Simple ABCs",
      actionTip: "👆 跟著節奏唱字母，最後一起大喊「Now I know my ABCs!」",
      lyrics: [
        "A B C D E F G, H I J K L M N O P...",
        "Q R S, T U V, W X Y and Z!"
      ]
    },
    {
      id: "count_move",
      category: "english",
      titleZh: "數字律動操 (1–20)",
      titleEn: "Count And Move",
      emoji: "🔢",
      btnClass: "btn-yellow",
      videoId: "Aq4UAss33qA",
      channel: "Super Simple Songs",
      actionTip: "🦵 跟著音樂邊踏步邊大聲數 One, Two, Three...!",
      lyrics: [
        "1, 2, 3, 4, 5, 6, 7, 8, 9, 10!",
        "邊動動身體邊學英文數字最容易記起來！"
      ]
    },
    {
      id: "rainbow_colors",
      category: "english",
      titleZh: "彩虹顏色歌",
      titleEn: "The Rainbow Song",
      emoji: "🌈",
      btnClass: "btn-pink",
      videoId: "wceMsYSyNUQ",
      channel: "Super Simple Songs",
      actionTip: "🎨 唱到哪個顏色，就跟 {name} 找找看房間裡有沒有那個顏色！",
      lyrics: [
        "Red, orange, yellow, green, blue, purple, pink!",
        "紅、橘、黃、綠、藍、紫、粉，彩虹顏色真漂亮！"
      ]
    }
  ];

  global.PupPad = global.PupPad || {};
  global.PupPad.Songs = { CATEGORIES, SONGS };
})(window);
