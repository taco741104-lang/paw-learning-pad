/* ==========================================================================
   漸進式學習字庫與課程資料 (Stage 1 -> Stage 2 -> Stage 3)
   ========================================================================== */

(function (global) {
  const COLORS = [
    { id: "blue",   en: "Blue",   zh: "藍色",   hex: "#2563eb", soft: "#dbeafe", pupId: "chase" },
    { id: "red",    en: "Red",    zh: "紅色",   hex: "#ef4444", soft: "#fee2e2", pupId: "marshall" },
    { id: "pink",   en: "Pink",   zh: "粉紅色", hex: "#ec4899", soft: "#fce7f3", pupId: "skye" },
    { id: "yellow", en: "Yellow", zh: "黃色",   hex: "#eab308", soft: "#fef9c3", pupId: "rubble" },
    { id: "green",  en: "Green",  zh: "綠色",   hex: "#22c55e", soft: "#dcfce7", pupId: "rocky" },
    { id: "orange", en: "Orange", zh: "橘色",   hex: "#f97316", soft: "#ffedd5", pupId: "zuma" }
  ];

  const NUMBERS = [
    { value: 1,  en: "One",   zh: "一", emoji: "🦴", stage: 1 },
    { value: 2,  en: "Two",   zh: "二", emoji: "🦴", stage: 1 },
    { value: 3,  en: "Three", zh: "三", emoji: "🦴", stage: 1 },
    { value: 4,  en: "Four",  zh: "四", emoji: "🦴", stage: 1 },
    { value: 5,  en: "Five",  zh: "五", emoji: "🦴", stage: 1 },
    { value: 6,  en: "Six",   zh: "六", emoji: "⭐", stage: 2 },
    { value: 7,  en: "Seven", zh: "七", emoji: "⭐", stage: 2 },
    { value: 8,  en: "Eight", zh: "八", emoji: "⭐", stage: 2 },
    { value: 9,  en: "Nine",  zh: "九", emoji: "⭐", stage: 2 },
    { value: 10, en: "Ten",   zh: "十", emoji: "⭐", stage: 2 }
  ];

  const LETTER_GROUPS = [
    {
      id: "AE",
      label: "A – E",
      items: [
        { letter: "A", anchorEn: "Apple",    anchorZh: "蘋果", emoji: "🍎", color: "#ef4444" },
        { letter: "B", anchorEn: "Banana",   anchorZh: "香蕉", emoji: "🍌", color: "#eab308" },
        { letter: "C", anchorEn: "Cat",      anchorZh: "貓咪", emoji: "🐱", color: "#f97316" },
        { letter: "D", anchorEn: "Dog",      anchorZh: "狗狗", emoji: "🐶", color: "#2563eb" },
        { letter: "E", anchorEn: "Elephant", anchorZh: "大象", emoji: "🐘", color: "#64748b" }
      ]
    },
    {
      id: "FJ",
      label: "F – J",
      items: [
        { letter: "F", anchorEn: "Fish",   anchorZh: "小魚", emoji: "🐟", color: "#0ea5e9" },
        { letter: "G", anchorEn: "Grape",  anchorZh: "葡萄", emoji: "🍇", color: "#8b5cf6" },
        { letter: "H", anchorEn: "Hat",    anchorZh: "帽子", emoji: "👒", color: "#ec4899" },
        { letter: "I", anchorEn: "Ice Cream", anchorZh: "冰淇淋", emoji: "🍦", color: "#f43f5e" },
        { letter: "J", anchorEn: "Juice",  anchorZh: "果汁", emoji: "🧃", color: "#f97316" }
      ]
    },
    {
      id: "KO",
      label: "K – O",
      items: [
        { letter: "K", anchorEn: "Kite",   anchorZh: "風箏", emoji: "🪁", color: "#06b6d4" },
        { letter: "L", anchorEn: "Lion",   anchorZh: "獅子", emoji: "🦁", color: "#eab308" },
        { letter: "M", anchorEn: "Monkey", anchorZh: "猴子", emoji: "🐵", color: "#b45309" },
        { letter: "N", anchorEn: "Nose",   anchorZh: "鼻子", emoji: "👃", color: "#fb7185" },
        { letter: "O", anchorEn: "Orange", anchorZh: "橘子", emoji: "🍊", color: "#f97316" }
      ]
    },
    {
      id: "PT",
      label: "P – T",
      items: [
        { letter: "P", anchorEn: "Pig",        anchorZh: "小豬", emoji: "🐷", color: "#ec4899" },
        { letter: "Q", anchorEn: "Queen",      anchorZh: "皇后", emoji: "👑", color: "#a855f7" },
        { letter: "R", anchorEn: "Rabbit",     anchorZh: "兔子", emoji: "🐰", color: "#64748b" },
        { letter: "S", anchorEn: "Strawberry", anchorZh: "草莓", emoji: "🍓", color: "#ef4444" },
        { letter: "T", anchorEn: "Tiger",      anchorZh: "老虎", emoji: "🐯", color: "#f97316" }
      ]
    },
    {
      id: "UZ",
      label: "U – Z",
      items: [
        { letter: "U", anchorEn: "Umbrella",   anchorZh: "雨傘", emoji: "☂️", color: "#6366f1" },
        { letter: "V", anchorEn: "Violin",     anchorZh: "小提琴", emoji: "🎻", color: "#b45309" },
        { letter: "W", anchorEn: "Watermelon", anchorZh: "西瓜", emoji: "🍉", color: "#22c55e" },
        { letter: "X", anchorEn: "Xylophone",  anchorZh: "木琴", emoji: "🎶", color: "#ec4899" },
        { letter: "Y", anchorEn: "Yo-yo",      anchorZh: "溜溜球", emoji: "🪀", color: "#ef4444" },
        { letter: "Z", anchorEn: "Zebra",      anchorZh: "斑馬", emoji: "🦓", color: "#334155" }
      ]
    }
  ];

  const WORDS = {
    fruits: {
      id: "fruits",
      titleZh: "🍓 香甜水果 (Stage 1)",
      btnClass: "btn-pink",
      items: [
        { id: "apple",      en: "Apple",      zh: "蘋果",   emoji: "🍎", soundEn: "Crunch!" },
        { id: "banana",     en: "Banana",     zh: "香蕉",   emoji: "🍌", soundEn: "Yum!" },
        { id: "strawberry", en: "Strawberry", zh: "草莓",   emoji: "🍓", soundEn: "Sweet!" },
        { id: "watermelon", en: "Watermelon", zh: "西瓜",   emoji: "🍉", soundEn: "Juicy!" },
        { id: "grape",      en: "Grape",      zh: "葡萄",   emoji: "🍇", soundEn: "Pop!" },
        { id: "orange",     en: "Orange",     zh: "橘子",   emoji: "🍊", soundEn: "Fresh!" }
      ]
    },
    animals: {
      id: "animals",
      titleZh: "🦁 可愛動物 (Stage 2)",
      btnClass: "btn-green",
      items: [
        { id: "dog",      en: "Dog",      zh: "狗狗", emoji: "🐶", soundEn: "Woof woof!", soundZh: "汪汪！" },
        { id: "cat",      en: "Cat",      zh: "貓咪", emoji: "🐱", soundEn: "Meow!",      soundZh: "喵！" },
        { id: "lion",     en: "Lion",     zh: "獅子", emoji: "🦁", soundEn: "Roar!",      soundZh: "吼！" },
        { id: "duck",     en: "Duck",     zh: "小鴨", emoji: "🦆", soundEn: "Quack quack!", soundZh: "呱呱！" },
        { id: "pig",      en: "Pig",      zh: "小豬", emoji: "🐷", soundEn: "Oink oink!", soundZh: "呼嚕呼嚕！" },
        { id: "frog",     en: "Frog",     zh: "青蛙", emoji: "🐸", soundEn: "Ribbit!",    soundZh: "呱呱！" },
        { id: "elephant", en: "Elephant", zh: "大象", emoji: "🐘", soundEn: "Pawoo!",     soundZh: "叭嗚！" },
        { id: "rabbit",   en: "Rabbit",   zh: "兔子", emoji: "🐰", soundEn: "Hop hop!",   soundZh: "跳跳！" }
      ]
    },
    items: {
      id: "items",
      titleZh: "🚗 生活物品 (Stage 3)",
      btnClass: "btn-orange",
      items: [
        { id: "car",           en: "Car",           zh: "汽車",   emoji: "🚗", soundEn: "Beep beep!" },
        { id: "bus",           en: "Bus",           zh: "公車",   emoji: "🚌", soundEn: "Honk honk!" },
        { id: "toothbrush",    en: "Toothbrush",    zh: "牙刷",   emoji: "🪥", soundEn: "Brush brush!" },
        { id: "traffic_light", en: "Traffic Light", zh: "紅綠燈", emoji: "🚦", soundEn: "Red stop, green go!" },
        { id: "shoes",         en: "Shoes",         zh: "鞋子",   emoji: "👟", soundEn: "Tap tap!" },
        { id: "book",          en: "Book",          zh: "故事書", emoji: "📖", soundEn: "Story time!" },
        { id: "cup",           en: "Cup",           zh: "水杯",   emoji: "🥤", soundEn: "Sip sip!" },
        { id: "ball",          en: "Ball",          zh: "球球",   emoji: "⚽", soundEn: "Bounce!" }
      ]
    }
  };

  global.PupPad = global.PupPad || {};
  global.PupPad.Curriculum = {
    COLORS,
    NUMBERS,
    LETTER_GROUPS,
    WORDS
  };
})(window);
