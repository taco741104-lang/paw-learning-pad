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
      soundCue: "🙅‍♀️ 搖頭說不要！",
      actionHint: "🙌 雙手交叉比個大叉叉：我不拿！",
      chant: "不認識的人給東西，搖搖頭說不可以！馬上跑回爸媽旁，保護自己最聰明！"
    },
    adventure: {
      id: "adventure",
      title: "森林聲音大冒險",
      icon: "🐻",
      badgeName: "大耳朵探險家",
      colorClass: "btn-green",
      soundCue: "👂 沙沙沙… 咚咚咚！",
      actionHint: "🐾 學小動物一起叫一聲、跳一跳！",
      chant: "豎起耳朵聽一聽，沙沙咚咚真有趣！大膽觀察動動腦，天天快樂去探險！"
    },
    manners: {
      id: "manners",
      title: "禮貌魔法樹",
      icon: "🤝",
      badgeName: "暖心禮貌小精靈",
      colorClass: "btn-purple",
      soundCue: "✨ 叮咚！魔法亮晶晶！",
      actionHint: "💖 點點頭說聲「請」和「謝謝」！",
      chant: "想玩玩具先說請，收到幫忙說謝謝！不小心撞到說對不起，大家都是好朋友！"
    },
    washing: {
      id: "washing",
      title: "洗手趕走小病菌",
      icon: "🧼",
      badgeName: "泡泡潔手小超人",
      colorClass: "btn-blue",
      soundCue: "🫧 搓搓搓！泡泡變大了！",
      actionHint: "🙌 手心手背一起搓出香香泡泡（Wash hands!）",
      chant: "回家飯前先洗手，肥皂泡泡搓一搓！Wash hands 洗乾淨，小病菌全部跑光光！"
    },
    veggies: {
      id: "veggies",
      title: "蔬菜超人力量大",
      icon: "🥦",
      badgeName: "活力蔬菜小超人",
      colorClass: "btn-green",
      soundCue: "💪 咔滋咔滋！能量滿滿！",
      actionHint: "🥦 假裝咬一口蔬菜，秀出超人小肌肉！",
      chant: "紅蘿蔔、花椰菜，咔滋咔滋真厲害！營養超人來幫忙，跑得又快又強壯！"
    },
    cleanup: {
      id: "cleanup",
      title: "玩具回家睡覺囉",
      icon: "🧸",
      badgeName: "整齊收納小隊長",
      colorClass: "btn-yellow",
      soundCue: "📦 咻咻咻！玩具回家囉！",
      actionHint: "🧸 一起唱 Clean up，幫玩具找回自己的家！",
      chant: "玩具玩完要回家，Clean up 一起收好它！地板乾淨不絆倒，明天繼續快樂玩！"
    },
    calm: {
      id: "calm",
      title: "氣噗噗深呼吸",
      icon: "🌬️",
      badgeName: "冷靜魔法小天使",
      colorClass: "btn-pink",
      soundCue: "🌬️ 吸一口氣… 呼——吹泡泡！",
      actionHint: "🫧 聞香香花朵吸氣，再慢慢呼氣吹大泡泡！",
      chant: "生氣難過沒關係，鼻子吸氣聞花香！嘴巴呼氣吹泡泡，心裡平靜真舒服！"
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
    },

    // ================= 5. 生動互動探險：森林聲音大冒險 (3 變體) =================
    {
      themeId: "adventure",
      id: "adv_bear_hat",
      soundCue: "🐻 咚！咚！咚！",
      actionHint: "🎩 摸摸頭頂，學大熊用力踏步！",
      scene1Emoji: "🐻🎩🌳",
      scene1: "{setting}，{name}和{pup}走進大森林！突然聽見「咚、咚、咚！」的大腳步聲！原來是大棕熊在找他不見的紅帽子！這時草叢裡傳來「沙沙沙… 啾啾啾！」的聲音！",
      question: "草叢裡是誰在講話呢？牠指著高高的樹梢告訴{name}紅帽子在哪裡喔！",
      safeChoice: { emoji: "🦊🌳", label: "尖耳朵小狐狸指著大樹上", reply: "哇！答對了！{name}猜中了，是橘色小狐狸「呀呀呀！」叫著幫忙，大熊在樹枝上找到紅帽子囉！" },
      unsafeChoice: { emoji: "🪨😴", label: "是一塊正在睡覺的大石頭", reply: "哈哈！大石頭不會「沙沙沙」跟「啾啾」叫喔！{pup}悄悄提醒{name}：再看一次有尖耳朵的小動物！" },
      scene3Emoji: "🎉🐻🧢",
      scene3: "大棕熊戴回紅帽子，開心地轉圈圈，還請{name}和{pup}吃甜滋滋的蜂蜜鬆餅呢！"
    },
    {
      themeId: "adventure",
      id: "adv_rain_puddle",
      soundCue: "🌧️ 滴答滴答… 撲通！",
      actionHint: "🐸 學小青蛙「呱呱！」跳起來！",
      scene1Emoji: "🌧️🐸💦",
      scene1: "{setting}，天空下起「滴答滴答」的小雨！{name}穿上亮晶晶的雨鞋，跟{pup}一起在草地上散步！突然「撲通！」一聲，水窪裡跳出一個綠綠的小東西！",
      question: "在雨天水窪裡「呱呱！撲通！」跳高高的是誰呀，{name}？",
      safeChoice: { emoji: "🐸💧", label: "愛玩水的小青蛙呱呱", reply: "叮咚！{name}好厲害！小青蛙「呱呱呱！」跟{name}打招呼，還比賽誰跳得高呢！" },
      unsafeChoice: { emoji: "🦁🔥", label: "會噴火的獅子王", reply: "哎呀！獅子不喜歡在雨水窪裡「呱呱」叫喔！{pup}幫{name}提示：綠綠的、會跳跳的小動物！" },
      scene3Emoji: "🌈👢✨",
      scene3: "雨停了，天上出現大彩虹！{name}踩著小水花跟{pup}一起唱歌跳舞，真是超級神奇的一天！"
    },
    {
      themeId: "adventure",
      id: "adv_picnic_sniffer",
      soundCue: "🧺 呼呼… 嘶溜！",
      actionHint: "👃 用力吸一口氣，聞聞看有多香！",
      scene1Emoji: "🧺🐘🍌",
      scene1: "{setting}，{name}和{pup}鋪好野餐墊，正準備吃香蕉跟蘋果！突然「轟隆、轟隆」地板微微搖晃，一個長長的鼻子從樹後面伸出來，「叭嗚——！」吹了一陣大風！",
      question: "哇！有長長鼻子會「叭嗚！」叫的大動物是誰呀，{name}？",
      safeChoice: { emoji: "🐘🍌", label: "溫柔的大象先生", reply: "答對了！就是長鼻子大象！大象用鼻子「呼——」變出彩色泡泡送給{name}玩！" },
      unsafeChoice: { emoji: "🐟🌊", label: "在水裡游的小金魚", reply: "噗哈哈！小金魚沒有長長的鼻子也不會在草地上「轟隆隆」走路啦！{name}再猜猜看！" },
      scene3Emoji: "🫧🐘🥳",
      scene3: "{name}分了一根甜香蕉給大象，大象開心地噴出滿天七彩泡泡，大家笑得好大聲！"
    },

    // ================= 6. 暖心習慣繪本：禮貌魔法樹 (2 變體) =================
    {
      themeId: "manners",
      id: "manners_swing",
      soundCue: "✨ 叮鈴鈴！魔法發光！",
      actionHint: "🙏 雙手合起來說「請借我玩，謝謝！」",
      scene1Emoji: "🎠🧸✨",
      scene1: "{setting}，{name}和{pup}來到魔法公園，看到一隻小兔子正在玩超好玩的彩色積木車！{name}好想好想也推推看喔！",
      question: "想玩小兔子的積木車時，{name}怎麼說魔法樹才會開出金花呢？",
      safeChoice: { emoji: "🗣️💖", label: "笑咪咪說「請問可以借我玩嗎？」", reply: "哇塞！魔法樹「叮鈴鈴」開出金色花朵！小兔子開心地說：「當然可以，謝謝{name}這麼有禮貌！」" },
      unsafeChoice: { emoji: "😤✋", label: "不說話直接用力搶過來", reply: "哎呀！直接搶走的話小兔子會嚇一跳哭哭喔！{pup}牽著{name}的小手，我們用溫柔的魔法詞彙試試看！" },
      scene3Emoji: "🌸🐰🤝",
      scene3: "{name}跟小兔子輪流推積木車，玩完還一起說「謝謝你！」兩個人變成最要好的朋友囉！"
    },
    {
      themeId: "manners",
      id: "manners_bump",
      soundCue: "💥 哎唷！輕輕撞到！",
      actionHint: "🫂 輕輕拍拍對方說「對不起，你還好嗎？」",
      scene1Emoji: "🎈🐶💥",
      scene1: "{setting}，{name}抱著氣球跑呀跑，一不小心「咚！」輕輕撞到旁邊正在畫畫的小貓咪，小貓咪的蠟筆滾到地上了！",
      question: "不小心撞到好朋友時，{name}該怎麼做最棒呢？",
      safeChoice: { emoji: "🫂🖍️", label: "趕快說對不起並幫忙撿蠟筆", reply: "太溫暖了，{name}！小貓咪「喵嗚」笑著說沒關係，魔法樹也閃閃發光稱讚{name}最貼心！" },
      unsafeChoice: { emoji: "🙈💨", label: "裝作沒看到趕快跑走", reply: "小貓咪會以為{name}沒有關心他而難過喔！{pup}陪著{name}勇敢過去說對不起、幫忙撿起來！" },
      scene3Emoji: "🐱🎨🌟",
      scene3: "小貓咪把最漂亮的彩虹畫送給{name}！{name}今天又收穫了一個閃亮亮的暖心徽章！"
    },

    // ================= 7. 洗手趕走小病菌 (2 變體，融入 Wash hands / Apple) =================
    {
      themeId: "washing",
      id: "wash_playground",
      soundCue: "🫧 沙沙搓泡泡！Wash hands!",
      actionHint: "🙌 手心搓搓、手背搓搓，把病菌沖走！",
      scene1Emoji: "🛝👐🦠",
      scene1: "{setting}，{name}和{pup}在溜滑梯玩完回到家，桌上放著香噴噴的紅蘋果 Apple！可是用放大鏡一看，小手上藏著好多看不見的「小病菌」！",
      question: "吃蘋果 Apple 之前，{name}要先做什麼才不會肚子痛痛？",
      safeChoice: { emoji: "🧼🫧", label: "用肥皂搓泡泡洗手 Wash hands!", reply: "哇！香香的泡泡把小病菌全部沖進水管啦！{pup}稱讚：{name}的小手好乾淨！" },
      unsafeChoice: { emoji: "🍎👐", label: "不洗手直接抓蘋果吃", reply: "哎呀！小病菌會跟著蘋果跑進{name}的肚子裡搗蛋喔！我們先去洗手再吃好嗎？" },
      scene3Emoji: "✨🍎😋",
      scene3: "{name}洗完香香手手，大口咬下脆脆的紅蘋果 Apple，又甜又健康！"
    },
    {
      themeId: "washing",
      id: "wash_soap_bubbles",
      soundCue: "💧 嘩啦嘩啦！水花飛起來！",
      actionHint: "🫧 舉起雙手假裝吹出大肥皂泡泡！",
      scene1Emoji: "🐾🧼💧",
      scene1: "{setting}，{name}跟{pup}剛摸完可愛的小狗 Dog 和小貓 Cat，準備要吃點心餅乾囉！",
      question: "洗手的時候，只用水沖一秒鐘夠嗎？{name}要怎麼洗才乾淨？",
      safeChoice: { emoji: "🫧🙌", label: "抹肥皂搓手心手背再沖乾淨", reply: "太棒了，{name}！手心搓搓、手背搓搓，Wash hands 洗得亮晶晶！" },
      unsafeChoice: { emoji: "💨💧", label: "隨便沾一下水就跑走", reply: "小病菌最喜歡偷躲在指縫裡喔！{pup}陪{name}一起用肥皂把牠們趕跑！" },
      scene3Emoji: "🍪🌟🐶",
      scene3: "{name}的小手香噴噴，跟{pup}一起開心地分享點心餅乾！"
    },

    // ================= 8. 蔬菜超人力量大 (2 變體，融入 Carrot / Green) =================
    {
      themeId: "veggies",
      id: "veggie_power",
      soundCue: "🥦 咔滋咔滋！超人變身！",
      actionHint: "💪 假裝吃一口花椰菜，舉起手臂秀力量！",
      scene1Emoji: "🍽️🥦🥕",
      scene1: "{setting}，晚餐時間到了！{name}的碗裡有綠色 Green 的花椰菜小樹，還有橘色 Orange 的紅蘿蔔！{pup}說吃下牠們會得到超能力喔！",
      question: "想要長高高、跑得跟{pup}一樣快，{name}要怎麼吃晚餐？",
      safeChoice: { emoji: "🥦😋", label: "勇敢咬一口綠色花椰菜", reply: "咔滋咔滋！綠色蔬菜超人送給{name}滿滿能量！{pup}歡呼：{name}變得好有力氣！" },
      unsafeChoice: { emoji: "🙅🍽️", label: "把蔬菜全部推到旁邊不吃", reply: "蔬菜超人沒辦法幫{name}充電，會變得沒力氣跑跑喔！我們先試著咬一小口看看！" },
      scene3Emoji: "🦸‍♂️🌈✨",
      scene3: "{name}把蔬菜吃光光，變成活力滿滿的超級小隊長，連爸爸媽媽都拍拍手！"
    },
    {
      themeId: "veggies",
      id: "veggie_rainbow_plate",
      soundCue: "🌈 紅橙黃綠！彩虹餐盤！",
      actionHint: "😋 摸摸肚子說「Yummy! 真好吃！」",
      scene1Emoji: "🍅🌽🥦",
      scene1: "{setting}，{name}和{pup}在餐廳點了一份「彩虹餐盤」：有紅紅番茄 Red、黃黃玉米 Yellow、還有綠綠青菜 Green！",
      question: "每一種顏色的食物都有不同魔法，{name}要怎麼吃最健康？",
      safeChoice: { emoji: "🌈🥄", label: "紅黃綠每一種都吃一點點", reply: "好厲害，{name}！彩虹超人合體成功！眼睛亮晶晶、身體健康又強壯！" },
      unsafeChoice: { emoji: "🍟🙅", label: "只吃薯條都不吃青菜", reply: "只吃炸物沒有蔬菜魔法幫忙，肚子會不舒服喔！{pup}陪{name}一起挑戰一口彩虹蔬菜！" },
      scene3Emoji: "🏆🥗💖",
      scene3: "{name}完成了彩虹餐盤大挑戰，獲得「活力蔬菜小超人」閃亮徽章！"
    },

    // ================= 9. 玩具回家睡覺囉 (2 變體，融入 Clean up / Ball / Car) =================
    {
      themeId: "cleanup",
      id: "cleanup_cars",
      soundCue: "🚗 嘟嘟！玩具車進車庫！",
      actionHint: "📦 假裝把玩具車放進箱子裡說 Clean up!",
      scene1Emoji: "🚗⚽🧸",
      scene1: "{setting}，{name}和{pup}在客廳玩了好多小汽車 Car 和球球 Ball，地上到處都是玩具！現在天黑了，玩具們也想回家睡覺囉。",
      question: "玩完玩具準備吃飯或睡覺時，{name}要先做什麼才安全？",
      safeChoice: { emoji: "📦✨", label: "一起唱 Clean up 把玩具收進箱子", reply: "咻咻咻！小汽車 Car 開進箱子車庫囉！{pup}稱讚{name}是最棒的收納小隊長！" },
      unsafeChoice: { emoji: "🦶💥", label: "全部丟在地上不管它", reply: "哎唷！如果玩具留在地上，晚上走路沒看到會踩到滑倒痛痛喔！我們幫{name}的玩具找回家！" },
      scene3Emoji: "🏠🌟😴",
      scene3: "玩具們整整齊齊躺在箱子裡說晚安，客廳變得好寬敞，{name}好有成就感！"
    },
    {
      themeId: "cleanup",
      id: "cleanup_books",
      soundCue: "📖 排排站！故事書回家！",
      actionHint: "📚 雙手假裝把書本疊整齊！",
      scene1Emoji: "📖🧩🐻",
      scene1: "{setting}，{name}看完最喜歡的故事書 Book，還拼了動物拼圖。這時媽媽喊準備出門去公園囉！",
      question: "出門前，故事書 Book 和拼圖散在地上，{name}怎麼做最好？",
      safeChoice: { emoji: "📚🤝", label: "把故事書排回書架再出發", reply: "太棒了，{name}！書本排排站好整齊，下次想看馬上就找得到！" },
      unsafeChoice: { emoji: "🏃💨", label: "直接跑出門不管書本", reply: "故事書的書頁被踩到會破掉哭哭喔！{pup}幫{name}數一二三，一起把書收好！" },
      scene3Emoji: "🌳🎈😊",
      scene3: "一分鐘就收得乾乾淨淨！{name}開開心心跟{pup}出發去公園玩溜滑梯囉！"
    },

    // ================= 10. 氣噗噗深呼吸 (2 變體，情緒繪本) =================
    {
      themeId: "calm",
      id: "calm_blocks",
      soundCue: "🌬️ 吸氣聞花香… 呼——吹泡泡！",
      actionHint: "🫧 鼻子深深吸氣，嘴巴慢慢吹出大泡泡！",
      scene1Emoji: "🧱💥😤",
      scene1: "{setting}，{name}很認真蓋了一座好高好高的積木城堡，結果不小心「嘩啦！」全部倒下來了！{name}覺得心裡熱熱的、好生氣好想哭！",
      question: "心裡氣噗噗的時候，{name}可以用什麼魔法讓自己變舒服？",
      safeChoice: { emoji: "🌸🌬️", label: "鼻子吸氣聞花香、嘴巴慢慢呼氣", reply: "呼——！生氣小火球被{name}吹走了！{pup}抱抱{name}說：慢慢來，我們再一起蓋一座更棒的！" },
      unsafeChoice: { emoji: "💢🧱", label: "生氣亂丟積木大喊大叫", reply: "亂丟積木可能會砸到自己或{pup}痛痛喔！生氣沒關係，{pup}陪{name}一起深呼吸三次！" },
      scene3Emoji: "🏰💖🌈",
      scene3: "冷靜下來的{name}跟{pup}合作蓋出了超級大城堡，比剛剛還要穩固漂亮呢！"
    },
    {
      themeId: "calm",
      id: "calm_wait_turn",
      soundCue: "🎵 1、2、3… 慢慢等！",
      actionHint: "🤗 抱抱自己拍拍胸口說「我可以慢慢等！」",
      scene1Emoji: "🛝⏳🐶",
      scene1: "{setting}，{name}和{pup}來到公園玩溜滑梯，前面有兩位小朋友正在排隊，{name}好想馬上溜下來喔！",
      question: "要輪流排隊等待的時候，{name}怎麼做最帥氣？",
      safeChoice: { emoji: "🌬️😊", label: "深呼吸跟狗狗數 1、2、3 排隊等", reply: "太讚了，{name}！One, Two, Three！一下就輪到{name}了，排隊的小朋友最受歡迎！" },
      unsafeChoice: { emoji: "😠👋", label: "用力推前面的小朋友插隊", reply: "推人會讓小朋友跌倒受傷哭哭喔！{pup}牽著{name}一起唱首歌排隊，時間過得超快！" },
      scene3Emoji: "🎢🌟👏",
      scene3: "「咻——！」輪到{name}溜下來了，大家一起開心地排隊輪流玩，笑聲傳遍整個公園！"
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

    const extraCue = {
      seatbelt: { soundCue: "🚗 噗噗！喀嚓扣好！", actionHint: "🙌 雙手比出扣安全帶「喀嚓」的動作！" },
      brushing: { soundCue: "🪥 刷刷刷！泡泡來了！", actionHint: "😁 張大嘴巴「啊——」一起假裝刷刷牙！" },
      road: { soundCue: "🚦 紅燈停、綠燈行！", actionHint: "✋ 伸出小手牽緊旁邊的大人！" }
    };
    const themeMeta = THEMES[targetTheme];
    const fallbackMeta = extraCue[targetTheme] || {};

    return {
      scenarioId: scenario.id,
      theme: themeMeta,
      pup,
      childName: safeName,
      soundCue: scenario.soundCue || themeMeta.soundCue || fallbackMeta.soundCue || "✨ 叮咚！",
      actionHint: scenario.actionHint || themeMeta.actionHint || fallbackMeta.actionHint || "👏 跟狗狗一起拍拍手！",
      scene1Emoji: scenario.scene1Emoji,
      scene1Text: fill(scenario.scene1),
      questionText: fill(scenario.question),
      choices,
      scene3Emoji: scenario.scene3Emoji,
      scene3Text: fill(scenario.scene3),
      chant: themeMeta.chant
    };
  }

  global.PupPad = global.PupPad || {};
  global.PupPad.Stories = {
    THEMES,
    SCENARIOS,
    generateStory
  };
})(window);
