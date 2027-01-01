/* ==========================================================================
   安全意識動態故事引擎 (方案 B：AI 預建高變化互動繪本庫 + 角色/場景隨機組合)
   涵蓋：1. 坐車安全意識  2. 刷牙的重要  3. 馬路不亂跑  4. 陌生人的東西不能拿
   ========================================================================== */

(function (global) {
  const THEMES = {
    seatbelt: {
      id: "seatbelt",
      title: "坐車安全扣扣好",
      icon: "🚗",
      badgeName: "安全乘車小隊長",
      colorClass: "btn-blue",
      chant: "上車坐好安全椅，安全帶要扣喀嚓！手手頭頭不伸窗，平平安安去玩耍！"
    },
    brushing: {
      id: "brushing",
      title: "打敗蛀牙小怪獸",
      icon: "🪥",
      badgeName: "亮晶晶潔牙英雄",
      colorClass: "btn-pink",
      chant: "左刷刷、右刷刷，上面下面都刷刷！蛀牙怪獸跑光光，牙齒亮晶晶真棒！"
    },
    road: {
      id: "road",
      title: "馬路牽手停看聽",
      icon: "🚦",
      badgeName: "馬路安全小尖兵",
      colorClass: "btn-green",
      chant: "紅燈停、綠燈行，過馬路要牽緊緊！不跑不跳停看聽，安全回家最開心！"
    },
    stranger: {
      id: "stranger",
      title: "陌生人糖果說不要",
      icon: "🛡️",
      badgeName: "機警保護小勇者",
      colorClass: "btn-orange",
      chant: "不認識的人給東西，搖搖頭說不可以！馬上跑回爸媽旁，保護自己最聰明！"
    }
  };

  const SETTINGS = [
    "陽光燦爛的星期六早上",
    "微風吹吹的下午茶時間",
    "剛下過小雨、出現彩虹的傍晚",
    "開心的假日郊遊日",
    "準備出門去玩的好天氣"
  ];

  /**
   * 每個主題各準備 3 套截然不同的故事情節，搭配隨機狗狗夥伴、隨機天氣時間、{name} 代入，
   * 可組合出 4 × 3 × 6 × 5 = 360 種變化，每次打開都不一樣！
   */
  const SCENARIOS = [
    // ================= 1. 坐車安全意識 (3 變體) =================
    {
      themeId: "seatbelt",
      id: "seatbelt_park",
      scene1Emoji: "🚗🌳",
      scene1: "{setting}，{name}和{pup}搭著爸爸的車，準備去大草原玩球！車子發動時發出「噗噗——」的聲音，好興奮喔！",
      question: "上車坐進車廂後，{name}要先做什麼才安全呢？",
      safeChoice: { emoji: "💺🔒", label: "坐安全座椅扣好安全帶", reply: "「喀嚓！」{name}自己坐進安全座椅，扣好安全帶！{pup}拍拍手說：{name}最遵守交通規則了！" },
      unsafeChoice: { emoji: "🤸‍♂️🚗", label: "在車上站起來跳跳", reply: "哎呀！車子突然煞車會跌倒撞到頭喔！{pup}提醒{name}：我們要坐好安全座椅再出發。" },
      scene3Emoji: "🏞️🎉",
      scene3: "一路上車子轉彎又爬坡，因為{name}都有扣好安全帶，坐得穩穩又舒服！很快就平安抵達草原跟{pup}一起玩球囉！"
    },
    {
      themeId: "seatbelt",
      id: "seatbelt_window",
      scene1Emoji: "🚙💨",
      scene1: "{setting}，{name}和{pup}坐車要去買最喜歡的點心。車窗外有小鳥在飛，風吹進來好涼爽啊！",
      question: "車子開在路上的時候，{name}的手手和頭頭可以伸出窗外嗎？",
      safeChoice: { emoji: "🙌🚗", label: "把手手收在車子裡面", reply: "答對了！{name}乖乖把手手收在車內，安全又聰明！{pup}給你一個超級讚！" },
      unsafeChoice: { emoji: "👋🪟", label: "把手伸出窗外吹風", reply: "好危險喔！旁邊有樹枝和經過的車子可能會弄傷{name}的小手！{pup}溫柔說：手手要收進來喔！" },
      scene3Emoji: "🥐🧁",
      scene3: "{name}一路乖乖坐好，手手腳腳都在車車裡，連司機爸爸都誇獎{name}是乘車小模範呢！"
    },
    {
      themeId: "seatbelt",
      id: "seatbelt_unlock",
      scene1Emoji: "🚐🛑",
      scene1: "{setting}，{name}和{pup}準備去動物園看長頸鹿！開到半路遇到紅燈停下來了，{name}好想趕快看到動物。",
      question: "車子還沒停進停車格前，{name}可以自己把安全帶卡榫按開嗎？",
      safeChoice: { emoji: "🔒🛑", label: "等車停好大人幫我開", reply: "太棒了，{name}！車子隨時會往前開，一定要等停妥了再請大人解開安全帶！" },
      unsafeChoice: { emoji: "🔓💨", label: "現在就偷按開安全帶", reply: "差一點點，{name}！綠燈一亮車子馬上就會動起來，沒有安全帶保護很危險喔！我們再選一次吧！" },
      scene3Emoji: "🦒🐘",
      scene3: "到了停車場停好車，安全帶「喀嚓」打開！{name}跟{pup}開開心心牽手進動物園看長頸鹿囉！"
    },

    // ================= 2. 刷牙的重要 (3 變體) =================
    {
      themeId: "brushing",
      id: "brushing_sweet",
      scene1Emoji: "🍰🦷",
      scene1: "{setting}，{name}和{pup}剛吃了一塊香噴噴的草莓蛋糕！這時，三隻調皮的「小蛀牙怪獸」偷偷溜到牙齒上想蓋房子！",
      question: "為了把小蛀牙怪獸趕走，{name}現在需要什麼法寶？",
      safeChoice: { emoji: "🪥🫧", label: "拿牙刷刷出泡泡趕走牠", reply: "刷刷刷！香香的牙膏泡泡一出來，蛀牙怪獸嚇得逃跑了！{pup}歡呼：{name}的牙齒好白好亮！" },
      unsafeChoice: { emoji: "🛌💤", label: "不刷牙直接躺下來睡覺", reply: "糟糕！不刷牙的話，小怪獸晚上會在牙齒上咬出洞洞，牙齒會痛痛喔！快幫{name}換成牙刷吧！" },
      scene3Emoji: "✨😁",
      scene3: "{name}張開嘴巴「啊——」讓每顆牙齒都洗完泡泡澡，閃閃發亮！{pup}頒發潔牙小英雄徽章給{name}！"
    },
    {
      themeId: "brushing",
      id: "brushing_bedtime",
      scene1Emoji: "🌙🛏️",
      scene1: "{setting}，月亮公公出來了，{name}和{pup}都換好舒服的睡衣準備睡覺。可是小牙齒上還黏著晚飯的小碎屑。",
      question: "睡覺前，{name}跟{pup}一起做什麼事，小牙齒才會健康長大？",
      safeChoice: { emoji: "🫧🦷", label: "上排下排都仔細刷乾淨", reply: "{name}真棒！上排刷刷、下排刷刷，裡裡外外都乾淨溜溜，連牙醫叔叔都要稱讚{name}！" },
      unsafeChoice: { emoji: "🍭😴", label: "再吃一顆糖果直接睡覺", reply: "喔喔！睡前吃糖又沒刷牙，細菌會開派對讓{name}的牙齒痛痛喔！{pup}說我們先刷牙好嗎？" },
      scene3Emoji: "🌟💤",
      scene3: "刷完牙的{name}嘴巴香噴噴，抱著軟綿綿的被子，跟{pup}一起進入甜甜的夢鄉囉！"
    },
    {
      themeId: "brushing",
      id: "brushing_backteeth",
      scene1Emoji: "🦷🔍",
      scene1: "{setting}，{name}正在練習自己刷牙，前面門牙刷得好亮！不過{pup}拿著放大鏡一看，發現最後面的大臼齒還藏著一隻小細菌！",
      question: "{name}刷牙的時候，後面咬東西的大牙齒也要刷嗎？",
      safeChoice: { emoji: "😁🪥", label: "張大嘴巴「啊—」刷後面", reply: "耶！{name}張開大嘴巴像小獅子一樣，把後面的大牙齒也刷得亮晶晶！" },
      unsafeChoice: { emoji: "🙈🦷", label: "只刷前面兩顆門牙就好", reply: "後面大牙齒每天幫{name}咬食物很辛苦，如果沒刷到牠會哭哭喔！我們幫後面牙齒也洗洗澡吧！" },
      scene3Emoji: "🦁🏆",
      scene3: "門牙跟大臼齒全都亮晶晶！{name}露出最燦爛的微笑，{pup}高興地轉圈圈！"
    },

    // ================= 3. 馬路不亂跑 (3 變體) =================
    {
      themeId: "road",
      id: "road_crosswalk",
      scene1Emoji: "🚦🚶",
      scene1: "{setting}，{name}和媽媽還有{pup}一起走路去買水果。來到大馬路的斑馬線前，馬路上有好多汽車「咻咻咻」開過去。",
      question: "現在紅綠燈亮著「紅燈 🔴」，{name}要怎麼做？",
      safeChoice: { emoji: "🛑👫", label: "牽緊大人手手停下來等", reply: "答對了！紅燈停、牽緊大人手手！{pup}敬禮說：{name}是超級守規矩的小隊員！" },
      unsafeChoice: { emoji: "🏃💨", label: "甩開手手自己跑過去", reply: "好危險呀！紅燈時車子還在開，司機叔叔看不到小小朋友喔！{pup}趕快拉住{name}的手，等綠燈再走！" },
      scene3Emoji: "🟢🐾",
      scene3: "「叮咚！」變成綠燈小人了！{name}先左看看、右看看，牽著手平安走過斑馬線，買到甜滋滋的水果！"
    },
    {
      themeId: "road",
      id: "road_ball",
      scene1Emoji: "⚽🛣️",
      scene1: "{setting}，{name}和{pup}在公園邊玩皮球，一不小心皮球彈太高，「咚咚咚」滾到馬路旁邊了！",
      question: "皮球滾向馬路時，{name}可以自己衝出去追球嗎？",
      safeChoice: { emoji: "🙋🤝", label: "停在安全的地方叫大人幫忙", reply: "太聰明了，{name}！馬路如虎口，球掉了沒關係，絕對不能自己追到馬路上，請大人幫忙最安全！" },
      unsafeChoice: { emoji: "⚽🏃", label: "馬上追出去把球撿回來", reply: "停下來！馬路上有車車開過來很危險！{pup}提醒{name}：身體安全比玩具重要一百倍喔！" },
      scene3Emoji: "🤝🎈",
      scene3: "媽媽幫{name}安全地把球撿回來了！{pup}豎起大拇指稱讚{name}冷靜又安全！"
    },
    {
      themeId: "road",
      id: "road_parking",
      scene1Emoji: "🅿️🚗",
      scene1: "{setting}，{name}跟著家人走進熱鬧的停車場，這裡有很多大車車正在倒車準備開出去。",
      question: "在停車場或騎樓走路時，{name}要怎麼走才安全？",
      safeChoice: { emoji: "👫🅿️", label: "緊緊牽著大人的手走", reply: "好棒喔，{name}！車子高高的小朋友矮矮的，牽緊大人的手就不會被車子沒看到囉！" },
      unsafeChoice: { emoji: "🦋🏃", label: "到處亂跑玩捉迷藏", reply: "危險！倒車的叔叔在車裡看不到蹲著或亂跑的小朋友喔！{pup}牽著{name}，我們要牽緊手手走在一起！" },
      scene3Emoji: "🏅💛",
      scene3: "{name}全程乖乖牽緊牽牢，像小企鵝排隊一樣整齊又安全，{pup}送給{name}一枚安全勳章！"
    },

    // ================= 4. 陌生人的東西不能拿 (3 變體) =================
    {
      themeId: "stranger",
      id: "stranger_candy",
      scene1Emoji: "🍭🕵️",
      scene1: "{setting}，{name}和{pup}在公園玩溜滑梯，媽媽就在旁邊長椅看著。這時走來一個不認識的陌生叔叔，手裡拿著大棒棒糖。",
      question: "不認識的叔叔說「送給{name}吃」，該怎麼辦？",
      safeChoice: { emoji: "🙅‍♀️👩‍👧", label: "搖頭說不要，快退回媽媽身邊", reply: "太厲害了，{name}！陌生人給的食物再漂亮也不能拿！{pup}大大讚美{name}好警覺！" },
      unsafeChoice: { emoji: "🍭😋", label: "開心地接過來吃掉", reply: "等等喔！不認識的人給的糖果可能不安全，而且不能跟陌生人靠太近！{pup}提醒{name}要搖頭拒絕！" },
      scene3Emoji: "👩‍👧💖",
      scene3: "{name}大聲說「我不要！」然後跑回媽媽懷裡！媽媽抱抱{name}說：要吃點心，媽媽買最安全！"
    },
    {
      themeId: "stranger",
      id: "stranger_puppy",
      scene1Emoji: "🧸❓",
      scene1: "{setting}，{name}和{pup}在社區中庭散步，有個不認識的阿姨拿著閃亮亮的玩具小熊說：「跟我去車上看更多玩具喔！」",
      question: "不認識的人想帶{name}走，還給玩具，可以去嗎？",
      safeChoice: { emoji: "📢👩‍👧", label: "大聲說不可以！馬上找爸媽", reply: "超級勇者{name}！絕對不能跟陌生人走！馬上跑回爸媽或警衛叔叔身邊是最棒的保護！" },
      unsafeChoice: { emoji: "🧸🚶", label: "好奇跟著去看一下玩具", reply: "千萬不行喔！沒有爸爸媽媽同意，不能跟任何人走！{pup}拉住{name}：快一起拒絕她！" },
      scene3Emoji: "🛡️⭐",
      scene3: "{name}勇敢說出「不可以！」，阿姨只好離開了。{pup}拍拍胸脯說：{name}真的是安全小隊長！"
    },
    {
      themeId: "stranger",
      id: "stranger_name",
      scene1Emoji: "🥤🚫",
      scene1: "{setting}，{name}在遊樂場玩累了，旁邊一個陌生人突然遞來一瓶打開的果汁說：「我是爸爸的朋友，這給你喝！」",
      question: "雖然他說認識爸爸，可是{name}沒看過他，能喝嗎？",
      safeChoice: { emoji: "🚫👨‍👩‍👧", label: "先問過爸爸媽媽，自己不收", reply: "好聰明，{name}！就算對方說認識爸媽，只要自己不認識、爸媽沒點頭，東西都不能拿！" },
      unsafeChoice: { emoji: "🥤😋", label: "口好渴拿起來喝一口", reply: "不行喔，{name}！已經打開的飲料或不認識的人給的東西不能喝！我們要馬上問爸爸媽媽！" },
      scene3Emoji: "💪🌈",
      scene3: "{name}堅持等爸爸確認，爸爸稱讚{name}有超強安全雷達，還給了{name}一個大大的擊掌！"
    }
  ];

  function pickRandom(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  /**
   * 產生一篇專屬且每次細節隨機變化的互動安全故事
   * @param {string} [themeId] 若不指定則隨機挑選四大主題之一
   * @param {string} childName 小朋友姓名
   * @param {string[]} [excludeIds] 盡量避開剛聽過的故事變體
   */
  function generateStory(themeId, childName, excludeIds = []) {
    const PUPS = global.PupPad.Badges ? global.PupPad.Badges.PUPS : {};
    const pupList = Object.values(PUPS);
    const pup = pupList.length ? pickRandom(pupList) : { id: "chase", nameZh: "阿奇" };

    const targetTheme = themeId && THEMES[themeId] ? themeId : pickRandom(Object.keys(THEMES));
    const candidates = SCENARIOS.filter((s) => s.themeId === targetTheme);
    const fresh = candidates.filter((s) => !excludeIds.includes(s.id));
    const scenario = pickRandom(fresh.length ? fresh : candidates);
    const setting = pickRandom(SETTINGS);
    const safeName = (childName || "").trim() || "寶貝";

    const fill = (txt) =>
      txt
        .replaceAll("{name}", safeName)
        .replaceAll("{pup}", pup.nameZh)
        .replaceAll("{setting}", setting);

    // 隨機排列安全與不安全選項順序，避免小朋友只記「永遠點左邊」
    const choices = [
      { ...scenario.safeChoice, isSafe: true, reply: fill(scenario.safeChoice.reply) },
      { ...scenario.unsafeChoice, isSafe: false, reply: fill(scenario.unsafeChoice.reply) }
    ];
    if (Math.random() > 0.5) choices.reverse();

    return {
      scenarioId: scenario.id,
      theme: THEMES[targetTheme],
      pup,
      childName: safeName,
      scene1Emoji: scenario.scene1Emoji,
      scene1Text: fill(scenario.scene1),
      questionText: fill(scenario.question),
      choices,
      scene3Emoji: scenario.scene3Emoji,
      scene3Text: fill(scenario.scene3),
      chant: THEMES[targetTheme].chant
    };
  }

  global.PupPad = global.PupPad || {};
  global.PupPad.Stories = {
    THEMES,
    SCENARIOS,
    generateStory
  };
})(window);
