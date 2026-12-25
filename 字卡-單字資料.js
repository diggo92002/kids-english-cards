// 單字資料。之後加字只改這個檔，不用改程式。
// 中括號裡是 JSON 格式；外面包一層變數，雙擊 index.html 才讀得到。

// 30 個類別，照這個順序解鎖
window.字卡類別 = [
  {"id": "animal", "name": "動物", "emoji": "🐶"},
  {"id": "vehicle", "name": "交通工具", "emoji": "🚗"},
  {"id": "food", "name": "食物", "emoji": "🍎"},
  {"id": "body", "name": "身體部位", "emoji": "✋"},
  {"id": "color", "name": "顏色與形狀", "emoji": "🌈"},
  {"id": "number", "name": "數字與時間", "emoji": "🔢"},
  {"id": "family", "name": "家人與人物", "emoji": "👪"},
  {"id": "school", "name": "學校", "emoji": "🏫"},
  {"id": "home", "name": "家裡", "emoji": "🏠"},
  {"id": "clothes", "name": "衣服", "emoji": "👕"},
  {"id": "nature", "name": "大自然", "emoji": "🌳"},
  {"id": "sport", "name": "運動與遊戲", "emoji": "⚽"},
  {"id": "job", "name": "職業", "emoji": "🧑‍🚒"},
  {"id": "city", "name": "城市與場所", "emoji": "🏙️"},
  {"id": "action", "name": "動作動詞", "emoji": "🏃"},
  {"id": "adjective", "name": "形容詞", "emoji": "😊"},
  {"id": "position", "name": "方向與位置", "emoji": "🧭"},
  {"id": "festival", "name": "節日與慶祝", "emoji": "🎉"},
  {"id": "music", "name": "音樂與樂器", "emoji": "🎹"},
  {"id": "toy", "name": "玩具", "emoji": "🧸"},
  {"id": "tableware", "name": "餐具與廚房用品", "emoji": "🍴"},
  {"id": "safety", "name": "交通標誌與安全", "emoji": "🚦"},
  {"id": "farm", "name": "農場與花園", "emoji": "🚜"},
  {"id": "space", "name": "太空", "emoji": "🚀"},
  {"id": "beach", "name": "海洋與海邊", "emoji": "🏖️"},
  {"id": "camping", "name": "森林與露營", "emoji": "🏕️"},
  {"id": "health", "name": "醫院與健康", "emoji": "🏥"},
  {"id": "shopping", "name": "購物與錢", "emoji": "🛒"},
  {"id": "greeting", "name": "問候與禮貌用語", "emoji": "👋"},
  {"id": "review", "name": "綜合複習", "emoji": "🏆"}
];

window.字卡頁面 = [
  {
    "category": "動物", "page": 1, "title": "寵物",
    "words": [
      {"en": "dog", "zh": "狗", "emoji": "🐶", "sentence": "I see a dog.", "phonics": "d-o-g"},
      {"en": "cat", "zh": "貓", "emoji": "🐱", "sentence": "I see a cat.", "phonics": "c-a-t"},
      {"en": "rabbit", "zh": "兔子", "emoji": "🐰", "sentence": "I see a rabbit.", "phonics": "r-a-bb-i-t"},
      {"en": "fish", "zh": "魚", "emoji": "🐟", "sentence": "I see a fish.", "phonics": "f-i-sh"},
      {"en": "bird", "zh": "鳥", "emoji": "🐦", "sentence": "I see a bird.", "phonics": "b-ir-d"}
    ]
  },
  {
    "category": "動物", "page": 2, "title": "農場動物",
    "words": [
      {"en": "cow", "zh": "牛", "emoji": "🐮", "sentence": "The cow is big.", "phonics": "c-ow"},
      {"en": "pig", "zh": "豬", "emoji": "🐷", "sentence": "The pig is pink.", "phonics": "p-i-g"},
      {"en": "horse", "zh": "馬", "emoji": "🐴", "sentence": "The horse can run.", "phonics": "h-or-se"},
      {"en": "sheep", "zh": "綿羊", "emoji": "🐑", "sentence": "The sheep is soft.", "phonics": "sh-ee-p"},
      {"en": "duck", "zh": "鴨子", "emoji": "🦆", "sentence": "The duck can swim.", "phonics": "d-u-ck"}
    ]
  },
  {
    "category": "動物", "page": 3, "title": "野生動物",
    "words": [
      {"en": "lion", "zh": "獅子", "emoji": "🦁", "sentence": "The lion can roar.", "phonics": "l-i-o-n"},
      {"en": "tiger", "zh": "老虎", "emoji": "🐯", "sentence": "The tiger is fast.", "phonics": "t-i-g-er"},
      {"en": "elephant", "zh": "大象", "emoji": "🐘", "sentence": "I see an elephant.", "phonics": "e-l-e-ph-a-n-t"},
      {"en": "monkey", "zh": "猴子", "emoji": "🐵", "sentence": "The monkey can climb.", "phonics": "m-o-n-k-ey"},
      {"en": "bear", "zh": "熊", "emoji": "🐻", "sentence": "I see a bear.", "phonics": "b-ear"}
    ]
  },
  {
    "category": "動物", "page": 4, "title": "海洋動物",
    "words": [
      {"en": "whale", "zh": "鯨魚", "emoji": "🐳", "sentence": "The whale is big.", "phonics": "wh-a-le"},
      {"en": "shark", "zh": "鯊魚", "emoji": "🦈", "sentence": "I see a shark.", "phonics": "sh-ar-k"},
      {"en": "dolphin", "zh": "海豚", "emoji": "🐬", "sentence": "The dolphin can jump.", "phonics": "d-o-l-ph-i-n"},
      {"en": "octopus", "zh": "章魚", "emoji": "🐙", "sentence": "I see an octopus.", "phonics": "o-c-t-o-p-u-s"},
      {"en": "crab", "zh": "螃蟹", "emoji": "🦀", "sentence": "The crab is red.", "phonics": "c-r-a-b"}
    ]
  },
  {
    "category": "動物", "page": 5, "title": "昆蟲與鳥類",
    "words": [
      {"en": "bee", "zh": "蜜蜂", "emoji": "🐝", "sentence": "The bee is busy.", "phonics": "b-ee"},
      {"en": "butterfly", "zh": "蝴蝶", "emoji": "🦋", "sentence": "The butterfly can fly.", "phonics": "b-u-tt-er-f-l-y"},
      {"en": "ant", "zh": "螞蟻", "emoji": "🐜", "sentence": "The ant is small.", "phonics": "a-n-t"},
      {"en": "owl", "zh": "貓頭鷹", "emoji": "🦉", "sentence": "I see an owl.", "phonics": "ow-l"},
      {"en": "penguin", "zh": "企鵝", "emoji": "🐧", "sentence": "The penguin can swim.", "phonics": "p-e-n-g-u-i-n"}
    ]
  },
  {
    "category": "交通工具", "page": 1, "title": "路上的車",
    "words": [
      {"en": "car", "zh": "汽車", "emoji": "🚗", "sentence": "I see a car.", "phonics": "c-ar"},
      {"en": "bus", "zh": "公車", "emoji": "🚌", "sentence": "The bus is big.", "phonics": "b-u-s"},
      {"en": "taxi", "zh": "計程車", "emoji": "🚕", "sentence": "The taxi is yellow.", "phonics": "t-a-x-i"},
      {"en": "truck", "zh": "卡車", "emoji": "🚚", "sentence": "The truck is heavy.", "phonics": "tr-u-ck"},
      {"en": "van", "zh": "廂型車", "emoji": "🚐", "sentence": "I see a van.", "phonics": "v-a-n"}
    ]
  },
  {
    "category": "交通工具", "page": 2, "title": "天上飛的",
    "words": [
      {"en": "airplane", "zh": "飛機", "emoji": "✈️", "sentence": "The airplane can fly.", "phonics": "air-p-l-a-ne"},
      {"en": "helicopter", "zh": "直升機", "emoji": "🚁", "sentence": "The helicopter is loud.", "phonics": "h-e-l-i-c-o-p-t-er"},
      {"en": "rocket", "zh": "火箭", "emoji": "🚀", "sentence": "The rocket goes up.", "phonics": "r-o-ck-e-t"},
      {"en": "balloon", "zh": "熱氣球", "emoji": "🎈", "sentence": "The balloon is red.", "phonics": "b-a-ll-oo-n"},
      {"en": "parachute", "zh": "降落傘", "emoji": "🪂", "sentence": "I see a parachute.", "phonics": "p-ar-a-ch-u-te"}
    ]
  },
  {
    "category": "交通工具", "page": 3, "title": "軌道上的",
    "words": [
      {"en": "train", "zh": "火車", "emoji": "🚆", "sentence": "The train is long.", "phonics": "tr-ai-n"},
      {"en": "subway", "zh": "地下鐵", "emoji": "🚇", "sentence": "We take the subway.", "phonics": "s-u-b-w-ay"},
      {"en": "tram", "zh": "路面電車", "emoji": "🚊", "sentence": "I see a tram.", "phonics": "tr-a-m"},
      {"en": "monorail", "zh": "單軌電車", "emoji": "🚝", "sentence": "The monorail is fast.", "phonics": "m-o-n-o-r-ai-l"},
      {"en": "station", "zh": "車站", "emoji": "🚉", "sentence": "This is the station.", "phonics": "s-t-a-tion"}
    ]
  },
  {
    "category": "交通工具", "page": 4, "title": "水上的",
    "words": [
      {"en": "ship", "zh": "大船", "emoji": "🚢", "sentence": "The ship is big.", "phonics": "sh-i-p"},
      {"en": "boat", "zh": "小船", "emoji": "🛶", "sentence": "The boat is small.", "phonics": "b-oa-t"},
      {"en": "sailboat", "zh": "帆船", "emoji": "⛵", "sentence": "I see a sailboat.", "phonics": "s-ai-l-b-oa-t"},
      {"en": "speedboat", "zh": "快艇", "emoji": "🚤", "sentence": "The speedboat is fast.", "phonics": "s-p-ee-d-b-oa-t"},
      {"en": "anchor", "zh": "船錨", "emoji": "⚓", "sentence": "The anchor is heavy.", "phonics": "a-n-ch-or"}
    ]
  },
  {
    "category": "交通工具", "page": 5, "title": "兩輪和特別的車",
    "words": [
      {"en": "bike", "zh": "腳踏車", "emoji": "🚲", "sentence": "I ride my bike.", "phonics": "b-i-ke"},
      {"en": "scooter", "zh": "滑板車", "emoji": "🛴", "sentence": "The scooter is new.", "phonics": "s-c-oo-t-er"},
      {"en": "motorcycle", "zh": "摩托車", "emoji": "🏍️", "sentence": "The motorcycle is loud.", "phonics": "m-o-t-or-c-y-c-le"},
      {"en": "tractor", "zh": "拖拉機", "emoji": "🚜", "sentence": "The tractor is on the farm.", "phonics": "tr-a-c-t-or"},
      {"en": "ambulance", "zh": "救護車", "emoji": "🚑", "sentence": "The ambulance is white.", "phonics": "a-m-b-u-l-a-n-ce"}
    ]
  },
  {
    "category": "食物", "page": 1, "title": "水果",
    "words": [
      {"en": "apple", "zh": "蘋果", "emoji": "🍎", "sentence": "I like apples.", "phonics": "a-pp-le"},
      {"en": "banana", "zh": "香蕉", "emoji": "🍌", "sentence": "The banana is yellow.", "phonics": "b-a-n-a-n-a"},
      {"en": "orange", "zh": "柳橙", "emoji": "🍊", "sentence": "I eat an orange.", "phonics": "or-a-n-ge"},
      {"en": "grapes", "zh": "葡萄", "emoji": "🍇", "sentence": "The grapes are sweet.", "phonics": "gr-a-p-e-s"},
      {"en": "strawberry", "zh": "草莓", "emoji": "🍓", "sentence": "I like strawberries.", "phonics": "s-tr-aw-b-e-rr-y"}
    ]
  },
  {
    "category": "食物", "page": 2, "title": "蔬菜",
    "words": [
      {"en": "carrot", "zh": "紅蘿蔔", "emoji": "🥕", "sentence": "I eat a carrot.", "phonics": "c-a-rr-o-t"},
      {"en": "tomato", "zh": "番茄", "emoji": "🍅", "sentence": "The tomato is red.", "phonics": "t-o-m-a-t-o"},
      {"en": "corn", "zh": "玉米", "emoji": "🌽", "sentence": "I like corn.", "phonics": "c-or-n"},
      {"en": "potato", "zh": "馬鈴薯", "emoji": "🥔", "sentence": "This is a potato.", "phonics": "p-o-t-a-t-o"},
      {"en": "broccoli", "zh": "花椰菜", "emoji": "🥦", "sentence": "Broccoli is green.", "phonics": "br-o-cc-o-l-i"}
    ]
  },
  {
    "category": "食物", "page": 3, "title": "主食",
    "words": [
      {"en": "rice", "zh": "米飯", "emoji": "🍚", "sentence": "I eat rice.", "phonics": "r-i-ce"},
      {"en": "bread", "zh": "麵包", "emoji": "🍞", "sentence": "I like bread.", "phonics": "br-ea-d"},
      {"en": "noodles", "zh": "麵條", "emoji": "🍜", "sentence": "The noodles are hot.", "phonics": "n-oo-d-le-s"},
      {"en": "egg", "zh": "蛋", "emoji": "🥚", "sentence": "I eat an egg.", "phonics": "e-gg"},
      {"en": "dumpling", "zh": "水餃", "emoji": "🥟", "sentence": "The dumpling is yummy.", "phonics": "d-u-m-p-l-i-ng"}
    ]
  },
  {
    "category": "食物", "page": 4, "title": "飲料",
    "words": [
      {"en": "water", "zh": "水", "emoji": "💧", "sentence": "I drink water.", "phonics": "w-a-t-er"},
      {"en": "milk", "zh": "牛奶", "emoji": "🥛", "sentence": "I drink milk.", "phonics": "m-i-l-k"},
      {"en": "juice", "zh": "果汁", "emoji": "🧃", "sentence": "The juice is sweet.", "phonics": "j-ui-ce"},
      {"en": "tea", "zh": "茶", "emoji": "🍵", "sentence": "The tea is hot.", "phonics": "t-ea"},
      {"en": "soda", "zh": "汽水", "emoji": "🥤", "sentence": "I like soda.", "phonics": "s-o-d-a"}
    ]
  },
  {
    "category": "食物", "page": 5, "title": "甜點",
    "words": [
      {"en": "cake", "zh": "蛋糕", "emoji": "🍰", "sentence": "I like cake.", "phonics": "c-a-ke"},
      {"en": "cookie", "zh": "餅乾", "emoji": "🍪", "sentence": "I eat a cookie.", "phonics": "c-oo-k-ie"},
      {"en": "candy", "zh": "糖果", "emoji": "🍬", "sentence": "The candy is sweet.", "phonics": "c-a-n-d-y"},
      {"en": "ice cream", "zh": "冰淇淋", "emoji": "🍨", "sentence": "I like ice cream.", "phonics": "i-ce cr-ea-m"},
      {"en": "donut", "zh": "甜甜圈", "emoji": "🍩", "sentence": "The donut is round.", "phonics": "d-o-n-u-t"}
    ]
  },
  {
    "category": "身體部位", "page": 1, "title": "臉",
    "words": [
      {"en": "eye", "zh": "眼睛", "emoji": "👁️", "sentence": "This is my eye.", "phonics": "eye"},
      {"en": "nose", "zh": "鼻子", "emoji": "👃", "sentence": "This is my nose.", "phonics": "n-o-se"},
      {"en": "mouth", "zh": "嘴巴", "emoji": "👄", "sentence": "Open your mouth.", "phonics": "m-ou-th"},
      {"en": "ear", "zh": "耳朵", "emoji": "👂", "sentence": "This is my ear.", "phonics": "ear"},
      {"en": "tooth", "zh": "牙齒", "emoji": "🦷", "sentence": "I brush every tooth.", "phonics": "t-oo-th"}
    ]
  },
  {
    "category": "身體部位", "page": 2, "title": "手和腳",
    "words": [
      {"en": "hand", "zh": "手", "emoji": "✋", "sentence": "Wash your hand.", "phonics": "h-a-n-d"},
      {"en": "foot", "zh": "腳", "emoji": "🦶", "sentence": "This is my foot.", "phonics": "f-oo-t"},
      {"en": "leg", "zh": "腿", "emoji": "🦵", "sentence": "My leg is long.", "phonics": "l-e-g"},
      {"en": "arm", "zh": "手臂", "emoji": "💪", "sentence": "My arm is strong.", "phonics": "ar-m"},
      {"en": "finger", "zh": "手指", "emoji": "☝️", "sentence": "This is my finger.", "phonics": "f-i-ng-er"}
    ]
  },
  {
    "category": "身體部位", "page": 3, "title": "身體裡面",
    "words": [
      {"en": "heart", "zh": "心臟", "emoji": "🫀", "sentence": "My heart can beat.", "phonics": "h-ear-t"},
      {"en": "brain", "zh": "大腦", "emoji": "🧠", "sentence": "I use my brain.", "phonics": "br-ai-n"},
      {"en": "bone", "zh": "骨頭", "emoji": "🦴", "sentence": "The bone is hard.", "phonics": "b-o-ne"},
      {"en": "lungs", "zh": "肺", "emoji": "🫁", "sentence": "My lungs help me breathe.", "phonics": "l-u-ng-s"},
      {"en": "tongue", "zh": "舌頭", "emoji": "👅", "sentence": "This is my tongue.", "phonics": "t-o-ng-ue"}
    ]
  },
  {
    "category": "身體部位", "page": 4, "title": "感覺",
    "words": [
      {"en": "see", "zh": "看", "emoji": "👀", "sentence": "I can see you.", "phonics": "s-ee"},
      {"en": "hear", "zh": "聽見", "emoji": "🎧", "sentence": "I can hear music.", "phonics": "h-ear"},
      {"en": "smell", "zh": "聞", "emoji": "🌷", "sentence": "I smell the flower.", "phonics": "s-m-e-ll"},
      {"en": "taste", "zh": "嚐", "emoji": "😋", "sentence": "I taste the soup.", "phonics": "t-a-s-te"},
      {"en": "touch", "zh": "摸", "emoji": "👉", "sentence": "Do not touch it.", "phonics": "t-ou-ch"}
    ]
  },
  {
    "category": "身體部位", "page": 5, "title": "身體動作",
    "words": [
      {"en": "clap", "zh": "拍手", "emoji": "👏", "sentence": "Clap your hands.", "phonics": "c-l-a-p"},
      {"en": "wave", "zh": "揮手", "emoji": "👋", "sentence": "Wave to me.", "phonics": "w-a-ve"},
      {"en": "nod", "zh": "點頭", "emoji": "🙂", "sentence": "I nod my head.", "phonics": "n-o-d"},
      {"en": "hug", "zh": "擁抱", "emoji": "🤗", "sentence": "Give me a hug.", "phonics": "h-u-g"},
      {"en": "point", "zh": "指", "emoji": "👇", "sentence": "Point to the door.", "phonics": "p-oi-n-t"}
    ]
  },
  {
    "category": "顏色與形狀", "page": 1, "title": "顏色一",
    "words": [
      {"en": "red", "zh": "紅色", "emoji": "🔴", "sentence": "It is red.", "phonics": "r-e-d"},
      {"en": "blue", "zh": "藍色", "emoji": "🔵", "sentence": "It is blue.", "phonics": "b-l-ue"},
      {"en": "yellow", "zh": "黃色", "emoji": "🟡", "sentence": "It is yellow.", "phonics": "y-e-ll-ow"},
      {"en": "green", "zh": "綠色", "emoji": "🟢", "sentence": "It is green.", "phonics": "gr-ee-n"},
      {"en": "orange color", "zh": "橘色", "emoji": "🟠", "sentence": "It is an orange color.", "phonics": "or-a-n-ge c-o-l-or"}
    ]
  },
  {
    "category": "顏色與形狀", "page": 2, "title": "顏色二",
    "words": [
      {"en": "purple", "zh": "紫色", "emoji": "🟣", "sentence": "It is purple.", "phonics": "p-ur-p-le"},
      {"en": "black", "zh": "黑色", "emoji": "⚫", "sentence": "It is black.", "phonics": "b-l-a-ck"},
      {"en": "white", "zh": "白色", "emoji": "⚪", "sentence": "It is white.", "phonics": "wh-i-te"},
      {"en": "brown", "zh": "棕色", "emoji": "🟤", "sentence": "It is brown.", "phonics": "br-ow-n"},
      {"en": "pink", "zh": "粉紅色", "emoji": "🌸", "sentence": "The flower is pink.", "phonics": "p-i-n-k"}
    ]
  },
  {
    "category": "顏色與形狀", "page": 3, "title": "基本形狀",
    "words": [
      {"en": "circle", "zh": "圓形", "emoji": "●", "sentence": "This is a circle.", "phonics": "c-ir-c-le"},
      {"en": "square", "zh": "正方形", "emoji": "■", "sentence": "This is a square.", "phonics": "s-qu-are"},
      {"en": "triangle", "zh": "三角形", "emoji": "▲", "sentence": "This is a triangle.", "phonics": "tr-i-a-n-g-le"},
      {"en": "rectangle", "zh": "長方形", "emoji": "▬", "sentence": "This is a rectangle.", "phonics": "r-e-c-t-a-n-g-le"},
      {"en": "oval", "zh": "橢圓形", "emoji": "⬮", "sentence": "This is an oval.", "phonics": "o-v-a-l"}
    ]
  },
  {
    "category": "顏色與形狀", "page": 4, "title": "更多形狀",
    "words": [
      {"en": "star", "zh": "星形", "emoji": "★", "sentence": "This is a star.", "phonics": "s-t-ar"},
      {"en": "diamond", "zh": "菱形", "emoji": "◆", "sentence": "This is a diamond.", "phonics": "d-i-a-m-o-n-d"},
      {"en": "heart shape", "zh": "愛心形", "emoji": "♥", "sentence": "This is a heart shape.", "phonics": "h-ear-t sh-a-pe"},
      {"en": "cross", "zh": "十字形", "emoji": "✚", "sentence": "This is a cross.", "phonics": "cr-o-ss"},
      {"en": "arrow", "zh": "箭頭", "emoji": "➜", "sentence": "This is an arrow.", "phonics": "a-rr-ow"}
    ]
  },
  {
    "category": "顏色與形狀", "page": 5, "title": "圖案和色彩",
    "words": [
      {"en": "rainbow", "zh": "彩虹", "emoji": "🌈", "sentence": "I see a rainbow.", "phonics": "r-ai-n-b-ow"},
      {"en": "color", "zh": "顏色", "emoji": "🎨", "sentence": "What color is it?", "phonics": "c-o-l-or"},
      {"en": "gold", "zh": "金色", "emoji": "🥇", "sentence": "The medal is gold.", "phonics": "g-o-l-d"},
      {"en": "silver", "zh": "銀色", "emoji": "🥈", "sentence": "The medal is silver.", "phonics": "s-i-l-v-er"},
      {"en": "dot", "zh": "點點", "emoji": "⠿", "sentence": "I draw a dot.", "phonics": "d-o-t"}
    ]
  },
  {
    "category": "數字與時間", "page": 1, "title": "數字 1-10",
    "words": [
      {"en": "one", "zh": "一", "emoji": "1", "sentence": "I have one book.", "phonics": "o-ne"},
      {"en": "two", "zh": "二", "emoji": "2", "sentence": "I have two hands.", "phonics": "tw-o"},
      {"en": "three", "zh": "三", "emoji": "3", "sentence": "I see three cats.", "phonics": "th-r-ee"},
      {"en": "five", "zh": "五", "emoji": "5", "sentence": "I have five fingers.", "phonics": "f-i-ve"},
      {"en": "ten", "zh": "十", "emoji": "10", "sentence": "I can count to ten.", "phonics": "t-e-n"}
    ]
  },
  {
    "category": "數字與時間", "page": 2, "title": "數字 11-20",
    "words": [
      {"en": "eleven", "zh": "十一", "emoji": "11", "sentence": "I am eleven.", "phonics": "e-l-e-v-e-n"},
      {"en": "twelve", "zh": "十二", "emoji": "12", "sentence": "There are twelve eggs.", "phonics": "tw-e-l-ve"},
      {"en": "thirteen", "zh": "十三", "emoji": "13", "sentence": "I see thirteen stars.", "phonics": "th-ir-t-ee-n"},
      {"en": "fifteen", "zh": "十五", "emoji": "15", "sentence": "I have fifteen cards.", "phonics": "f-i-f-t-ee-n"},
      {"en": "twenty", "zh": "二十", "emoji": "20", "sentence": "I can count to twenty.", "phonics": "tw-e-n-t-y"}
    ]
  },
  {
    "category": "數字與時間", "page": 3, "title": "星期",
    "words": [
      {"en": "Monday", "zh": "星期一", "emoji": "週一", "sentence": "Today is Monday.", "phonics": "M-o-n-d-ay"},
      {"en": "Tuesday", "zh": "星期二", "emoji": "週二", "sentence": "Today is Tuesday.", "phonics": "T-ue-s-d-ay"},
      {"en": "Wednesday", "zh": "星期三", "emoji": "週三", "sentence": "Today is Wednesday.", "phonics": "W-e-dne-s-d-ay"},
      {"en": "Friday", "zh": "星期五", "emoji": "週五", "sentence": "Today is Friday.", "phonics": "Fr-i-d-ay"},
      {"en": "Sunday", "zh": "星期日", "emoji": "週日", "sentence": "Today is Sunday.", "phonics": "S-u-n-d-ay"}
    ]
  },
  {
    "category": "數字與時間", "page": 4, "title": "月份和季節",
    "words": [
      {"en": "January", "zh": "一月", "emoji": "1月", "sentence": "January is the first month.", "phonics": "J-a-n-u-ar-y"},
      {"en": "December", "zh": "十二月", "emoji": "12月", "sentence": "December is cold.", "phonics": "D-e-c-e-m-b-er"},
      {"en": "spring", "zh": "春天", "emoji": "🌱", "sentence": "Spring is warm.", "phonics": "s-pr-i-ng"},
      {"en": "summer", "zh": "夏天", "emoji": "🌞", "sentence": "Summer is hot.", "phonics": "s-u-mm-er"},
      {"en": "winter", "zh": "冬天", "emoji": "⛄", "sentence": "Winter is cold.", "phonics": "w-i-n-t-er"}
    ]
  },
  {
    "category": "數字與時間", "page": 5, "title": "天氣",
    "words": [
      {"en": "sunny", "zh": "晴天", "emoji": "☀️", "sentence": "It is sunny.", "phonics": "s-u-nn-y"},
      {"en": "rainy", "zh": "雨天", "emoji": "🌧️", "sentence": "It is rainy.", "phonics": "r-ai-n-y"},
      {"en": "cloudy", "zh": "多雲", "emoji": "☁️", "sentence": "It is cloudy.", "phonics": "c-l-ou-d-y"},
      {"en": "windy", "zh": "有風", "emoji": "🌬️", "sentence": "It is windy.", "phonics": "w-i-n-d-y"},
      {"en": "snowy", "zh": "下雪", "emoji": "🌨️", "sentence": "It is snowy.", "phonics": "s-n-ow-y"}
    ]
  },
  {
    "category": "家人與人物", "page": 1, "title": "家人",
    "words": [
      {"en": "mother", "zh": "媽媽", "emoji": "👩", "sentence": "She is my mother.", "phonics": "m-o-th-er"},
      {"en": "father", "zh": "爸爸", "emoji": "👨", "sentence": "He is my father.", "phonics": "f-a-th-er"},
      {"en": "sister", "zh": "姊妹", "emoji": "👧", "sentence": "She is my sister.", "phonics": "s-i-s-t-er"},
      {"en": "brother", "zh": "兄弟", "emoji": "👦", "sentence": "He is my brother.", "phonics": "br-o-th-er"},
      {"en": "baby", "zh": "寶寶", "emoji": "👶", "sentence": "The baby is cute.", "phonics": "b-a-b-y"}
    ]
  },
  {
    "category": "家人與人物", "page": 2, "title": "長輩",
    "words": [
      {"en": "grandma", "zh": "奶奶／外婆", "emoji": "👵", "sentence": "I love my grandma.", "phonics": "gr-a-n-d-m-a"},
      {"en": "grandpa", "zh": "爺爺／外公", "emoji": "👴", "sentence": "I love my grandpa.", "phonics": "gr-a-n-d-p-a"},
      {"en": "aunt", "zh": "阿姨／姑姑", "emoji": "👩‍🦰", "sentence": "She is my aunt.", "phonics": "au-n-t"},
      {"en": "uncle", "zh": "叔叔／舅舅", "emoji": "🧔", "sentence": "He is my uncle.", "phonics": "u-n-c-le"},
      {"en": "cousin", "zh": "表兄弟姊妹", "emoji": "🧒", "sentence": "My cousin is fun.", "phonics": "c-ou-s-i-n"}
    ]
  },
  {
    "category": "家人與人物", "page": 3, "title": "身邊的人",
    "words": [
      {"en": "friend", "zh": "朋友", "emoji": "🤝", "sentence": "You are my friend.", "phonics": "fr-ie-n-d"},
      {"en": "neighbor", "zh": "鄰居", "emoji": "🏘️", "sentence": "My neighbor is nice.", "phonics": "n-eigh-b-or"},
      {"en": "classmate", "zh": "同學", "emoji": "🧑‍🎓", "sentence": "He is my classmate.", "phonics": "c-l-a-ss-m-a-te"},
      {"en": "family", "zh": "家庭", "emoji": "👪", "sentence": "I love my family.", "phonics": "f-a-m-i-l-y"},
      {"en": "people", "zh": "人們", "emoji": "👥", "sentence": "I see many people.", "phonics": "p-eo-p-le"}
    ]
  },
  {
    "category": "家人與人物", "page": 4, "title": "人物",
    "words": [
      {"en": "boy", "zh": "男孩", "emoji": "👦", "sentence": "The boy can run.", "phonics": "b-oy"},
      {"en": "girl", "zh": "女孩", "emoji": "👧", "sentence": "The girl can sing.", "phonics": "g-ir-l"},
      {"en": "man", "zh": "男人", "emoji": "👨", "sentence": "The man is tall.", "phonics": "m-a-n"},
      {"en": "woman", "zh": "女人", "emoji": "👩", "sentence": "The woman is kind.", "phonics": "w-o-m-a-n"},
      {"en": "child", "zh": "小孩", "emoji": "🧒", "sentence": "The child is happy.", "phonics": "ch-i-l-d"}
    ]
  },
  {
    "category": "家人與人物", "page": 5, "title": "故事人物",
    "words": [
      {"en": "king", "zh": "國王", "emoji": "🤴", "sentence": "The king is rich.", "phonics": "k-i-ng"},
      {"en": "queen", "zh": "皇后", "emoji": "👸", "sentence": "The queen is kind.", "phonics": "qu-ee-n"},
      {"en": "fairy", "zh": "仙子", "emoji": "🧚", "sentence": "The fairy can fly.", "phonics": "f-air-y"},
      {"en": "wizard", "zh": "巫師", "emoji": "🧙", "sentence": "The wizard has a hat.", "phonics": "w-i-z-ar-d"},
      {"en": "hero", "zh": "英雄", "emoji": "🦸", "sentence": "The hero is brave.", "phonics": "h-er-o"}
    ]
  },
  {
    "category": "學校", "page": 1, "title": "文具",
    "words": [
      {"en": "book", "zh": "書", "emoji": "📖", "sentence": "This is my book.", "phonics": "b-oo-k"},
      {"en": "pencil", "zh": "鉛筆", "emoji": "✏️", "sentence": "I have a pencil.", "phonics": "p-e-n-c-i-l"},
      {"en": "ruler", "zh": "尺", "emoji": "📏", "sentence": "I use a ruler.", "phonics": "r-u-l-er"},
      {"en": "crayon", "zh": "蠟筆", "emoji": "🖍️", "sentence": "The crayon is red.", "phonics": "cr-ay-o-n"},
      {"en": "scissors", "zh": "剪刀", "emoji": "✂️", "sentence": "Be careful with scissors.", "phonics": "s-c-i-ss-or-s"}
    ]
  },
  {
    "category": "學校", "page": 2, "title": "教室用品",
    "words": [
      {"en": "desk", "zh": "書桌", "emoji": "🗄️", "sentence": "This is my desk.", "phonics": "d-e-s-k"},
      {"en": "bag", "zh": "書包", "emoji": "🎒", "sentence": "My bag is heavy.", "phonics": "b-a-g"},
      {"en": "paper", "zh": "紙", "emoji": "📄", "sentence": "I draw on paper.", "phonics": "p-a-p-er"},
      {"en": "pen", "zh": "原子筆", "emoji": "🖊️", "sentence": "I write with a pen.", "phonics": "p-e-n"},
      {"en": "computer", "zh": "電腦", "emoji": "💻", "sentence": "I use a computer.", "phonics": "c-o-m-p-u-t-er"}
    ]
  },
  {
    "category": "學校", "page": 3, "title": "科目",
    "words": [
      {"en": "math", "zh": "數學", "emoji": "➗", "sentence": "I like math.", "phonics": "m-a-th"},
      {"en": "English", "zh": "英文", "emoji": "🔤", "sentence": "I learn English.", "phonics": "E-ng-l-i-sh"},
      {"en": "art", "zh": "美勞", "emoji": "🎨", "sentence": "Art is fun.", "phonics": "ar-t"},
      {"en": "music", "zh": "音樂", "emoji": "🎵", "sentence": "I like music.", "phonics": "m-u-s-i-c"},
      {"en": "science", "zh": "自然科學", "emoji": "🔬", "sentence": "Science is cool.", "phonics": "s-c-ie-n-ce"}
    ]
  },
  {
    "category": "學校", "page": 4, "title": "學校場所",
    "words": [
      {"en": "classroom", "zh": "教室", "emoji": "🏫", "sentence": "This is my classroom.", "phonics": "c-l-a-ss-r-oo-m"},
      {"en": "library", "zh": "圖書館", "emoji": "📚", "sentence": "The library is quiet.", "phonics": "l-i-br-ar-y"},
      {"en": "playground", "zh": "遊樂場", "emoji": "🛝", "sentence": "We play at the playground.", "phonics": "p-l-ay-gr-ou-n-d"},
      {"en": "office", "zh": "辦公室", "emoji": "🏢", "sentence": "This is the office.", "phonics": "o-ff-i-ce"},
      {"en": "toilet", "zh": "廁所", "emoji": "🚻", "sentence": "Where is the toilet?", "phonics": "t-oi-l-e-t"}
    ]
  },
  {
    "category": "學校", "page": 5, "title": "上學",
    "words": [
      {"en": "teacher", "zh": "老師", "emoji": "🧑‍🏫", "sentence": "My teacher is nice.", "phonics": "t-ea-ch-er"},
      {"en": "student", "zh": "學生", "emoji": "🧑‍🎓", "sentence": "I am a student.", "phonics": "s-t-u-d-e-n-t"},
      {"en": "class", "zh": "班級／課", "emoji": "👥", "sentence": "The class is fun.", "phonics": "c-l-a-ss"},
      {"en": "homework", "zh": "功課", "emoji": "📝", "sentence": "I do my homework.", "phonics": "h-o-me-w-or-k"},
      {"en": "test", "zh": "考試", "emoji": "💯", "sentence": "I have a test.", "phonics": "t-e-s-t"}
    ]
  },
  {
    "category": "家裡", "page": 1, "title": "房間",
    "words": [
      {"en": "house", "zh": "房子", "emoji": "🏠", "sentence": "This is my house.", "phonics": "h-ou-se"},
      {"en": "bedroom", "zh": "臥室", "emoji": "🛌", "sentence": "I sleep in my bedroom.", "phonics": "b-e-d-r-oo-m"},
      {"en": "kitchen", "zh": "廚房", "emoji": "🍳", "sentence": "Mom is in the kitchen.", "phonics": "k-i-tch-e-n"},
      {"en": "bathroom", "zh": "浴室", "emoji": "🛁", "sentence": "This is the bathroom.", "phonics": "b-a-th-r-oo-m"},
      {"en": "garden", "zh": "花園", "emoji": "🏡", "sentence": "The garden is pretty.", "phonics": "g-ar-d-e-n"}
    ]
  },
  {
    "category": "家裡", "page": 2, "title": "家具",
    "words": [
      {"en": "bed", "zh": "床", "emoji": "🛏️", "sentence": "This is my bed.", "phonics": "b-e-d"},
      {"en": "chair", "zh": "椅子", "emoji": "🪑", "sentence": "Sit on the chair.", "phonics": "ch-air"},
      {"en": "sofa", "zh": "沙發", "emoji": "🛋️", "sentence": "The sofa is soft.", "phonics": "s-o-f-a"},
      {"en": "door", "zh": "門", "emoji": "🚪", "sentence": "Open the door.", "phonics": "d-oor"},
      {"en": "window", "zh": "窗戶", "emoji": "🪟", "sentence": "Close the window.", "phonics": "w-i-n-d-ow"}
    ]
  },
  {
    "category": "家裡", "page": 3, "title": "廚房裡",
    "words": [
      {"en": "fridge", "zh": "冰箱", "emoji": "🧊", "sentence": "The fridge is cold.", "phonics": "fr-i-dge"},
      {"en": "stove", "zh": "爐子", "emoji": "🔥", "sentence": "The stove is hot.", "phonics": "s-t-o-ve"},
      {"en": "sink", "zh": "水槽", "emoji": "🚰", "sentence": "Wash it in the sink.", "phonics": "s-i-n-k"},
      {"en": "trash can", "zh": "垃圾桶", "emoji": "🗑️", "sentence": "This is a trash can.", "phonics": "tr-a-sh c-a-n"},
      {"en": "broom", "zh": "掃把", "emoji": "🧹", "sentence": "I use a broom.", "phonics": "br-oo-m"}
    ]
  },
  {
    "category": "家裡", "page": 4, "title": "浴室裡",
    "words": [
      {"en": "soap", "zh": "肥皂", "emoji": "🧼", "sentence": "I use soap.", "phonics": "s-oa-p"},
      {"en": "towel", "zh": "毛巾", "emoji": "🧖", "sentence": "This is my towel.", "phonics": "t-ow-e-l"},
      {"en": "toothbrush", "zh": "牙刷", "emoji": "🪥", "sentence": "This is my toothbrush.", "phonics": "t-oo-th-br-u-sh"},
      {"en": "mirror", "zh": "鏡子", "emoji": "🪞", "sentence": "Look in the mirror.", "phonics": "m-i-rr-or"},
      {"en": "bathtub", "zh": "浴缸", "emoji": "🛀", "sentence": "The bathtub is full.", "phonics": "b-a-th-t-u-b"}
    ]
  },
  {
    "category": "家裡", "page": 5, "title": "客廳裡",
    "words": [
      {"en": "TV", "zh": "電視", "emoji": "📺", "sentence": "I watch TV.", "phonics": "T-V"},
      {"en": "phone", "zh": "電話", "emoji": "📱", "sentence": "This is my phone.", "phonics": "ph-o-ne"},
      {"en": "lamp", "zh": "檯燈", "emoji": "💡", "sentence": "Turn on the lamp.", "phonics": "l-a-m-p"},
      {"en": "clock", "zh": "時鐘", "emoji": "🕒", "sentence": "Look at the clock.", "phonics": "c-l-o-ck"},
      {"en": "picture", "zh": "圖畫", "emoji": "🖼️", "sentence": "The picture is nice.", "phonics": "p-i-c-t-ure"}
    ]
  },
  {
    "category": "衣服", "page": 1, "title": "上身",
    "words": [
      {"en": "shirt", "zh": "襯衫", "emoji": "👔", "sentence": "This is my shirt.", "phonics": "sh-ir-t"},
      {"en": "T-shirt", "zh": "T 恤", "emoji": "👕", "sentence": "I wear a T-shirt.", "phonics": "T-sh-ir-t"},
      {"en": "coat", "zh": "大衣", "emoji": "🧥", "sentence": "My coat is warm.", "phonics": "c-oa-t"},
      {"en": "dress", "zh": "洋裝", "emoji": "👗", "sentence": "The dress is pretty.", "phonics": "dr-e-ss"},
      {"en": "vest", "zh": "背心", "emoji": "🦺", "sentence": "I wear a vest.", "phonics": "v-e-s-t"}
    ]
  },
  {
    "category": "衣服", "page": 2, "title": "下身和腳",
    "words": [
      {"en": "pants", "zh": "長褲", "emoji": "👖", "sentence": "These are my pants.", "phonics": "p-a-n-t-s"},
      {"en": "shorts", "zh": "短褲", "emoji": "🩳", "sentence": "I wear shorts.", "phonics": "sh-or-t-s"},
      {"en": "socks", "zh": "襪子", "emoji": "🧦", "sentence": "These are my socks.", "phonics": "s-o-ck-s"},
      {"en": "shoes", "zh": "鞋子", "emoji": "👟", "sentence": "Put on your shoes.", "phonics": "sh-oe-s"},
      {"en": "boots", "zh": "靴子", "emoji": "👢", "sentence": "I like my boots.", "phonics": "b-oo-t-s"}
    ]
  },
  {
    "category": "衣服", "page": 3, "title": "頭和手",
    "words": [
      {"en": "hat", "zh": "帽子", "emoji": "👒", "sentence": "I wear a hat.", "phonics": "h-a-t"},
      {"en": "cap", "zh": "鴨舌帽", "emoji": "🧢", "sentence": "This is my cap.", "phonics": "c-a-p"},
      {"en": "gloves", "zh": "手套", "emoji": "🧤", "sentence": "The gloves are warm.", "phonics": "g-l-o-ve-s"},
      {"en": "scarf", "zh": "圍巾", "emoji": "🧣", "sentence": "I wear a scarf.", "phonics": "s-c-ar-f"},
      {"en": "glasses", "zh": "眼鏡", "emoji": "👓", "sentence": "These are my glasses.", "phonics": "g-l-a-ss-e-s"}
    ]
  },
  {
    "category": "衣服", "page": 4, "title": "配件",
    "words": [
      {"en": "watch", "zh": "手錶", "emoji": "⌚", "sentence": "I have a watch.", "phonics": "w-a-tch"},
      {"en": "ring", "zh": "戒指", "emoji": "💍", "sentence": "The ring is shiny.", "phonics": "r-i-ng"},
      {"en": "crown", "zh": "皇冠", "emoji": "👑", "sentence": "The crown is gold.", "phonics": "cr-ow-n"},
      {"en": "tie", "zh": "領帶", "emoji": "👔", "sentence": "Dad wears a tie.", "phonics": "t-ie"},
      {"en": "purse", "zh": "手提包", "emoji": "👜", "sentence": "Mom has a purse.", "phonics": "p-ur-se"}
    ]
  },
  {
    "category": "衣服", "page": 5, "title": "特別場合",
    "words": [
      {"en": "swimsuit", "zh": "泳衣", "emoji": "🩱", "sentence": "I wear a swimsuit.", "phonics": "s-w-i-m-s-ui-t"},
      {"en": "sandals", "zh": "涼鞋", "emoji": "👡", "sentence": "I wear sandals.", "phonics": "s-a-n-d-a-l-s"},
      {"en": "umbrella", "zh": "雨傘", "emoji": "☂️", "sentence": "Take an umbrella.", "phonics": "u-m-br-e-ll-a"},
      {"en": "uniform", "zh": "制服", "emoji": "🥋", "sentence": "This is my uniform.", "phonics": "u-n-i-f-or-m"},
      {"en": "sunglasses", "zh": "太陽眼鏡", "emoji": "🕶️", "sentence": "I wear sunglasses.", "phonics": "s-u-n-g-l-a-ss-e-s"}
    ]
  },
  {
    "category": "大自然", "page": 1, "title": "天空",
    "words": [
      {"en": "sky", "zh": "天空", "emoji": "🌌", "sentence": "The sky is big.", "phonics": "s-k-y"},
      {"en": "sun", "zh": "太陽", "emoji": "☀️", "sentence": "The sun is hot.", "phonics": "s-u-n"},
      {"en": "moon", "zh": "月亮", "emoji": "🌙", "sentence": "I see the moon.", "phonics": "m-oo-n"},
      {"en": "cloud", "zh": "雲", "emoji": "☁️", "sentence": "The cloud is white.", "phonics": "c-l-ou-d"},
      {"en": "lightning", "zh": "閃電", "emoji": "⚡", "sentence": "I see lightning.", "phonics": "l-igh-t-n-i-ng"}
    ]
  },
  {
    "category": "大自然", "page": 2, "title": "山和水",
    "words": [
      {"en": "mountain", "zh": "山", "emoji": "⛰️", "sentence": "The mountain is high.", "phonics": "m-ou-n-t-ai-n"},
      {"en": "river", "zh": "河流", "emoji": "🏞️", "sentence": "The river is long.", "phonics": "r-i-v-er"},
      {"en": "sea", "zh": "大海", "emoji": "🌊", "sentence": "The sea is blue.", "phonics": "s-ea"},
      {"en": "rock", "zh": "石頭", "emoji": "🪨", "sentence": "The rock is hard.", "phonics": "r-o-ck"},
      {"en": "volcano", "zh": "火山", "emoji": "🌋", "sentence": "The volcano is hot.", "phonics": "v-o-l-c-a-n-o"}
    ]
  },
  {
    "category": "大自然", "page": 3, "title": "植物",
    "words": [
      {"en": "tree", "zh": "樹", "emoji": "🌳", "sentence": "The tree is tall.", "phonics": "tr-ee"},
      {"en": "flower", "zh": "花", "emoji": "🌸", "sentence": "The flower is pretty.", "phonics": "f-l-ow-er"},
      {"en": "grass", "zh": "草", "emoji": "🌿", "sentence": "The grass is green.", "phonics": "gr-a-ss"},
      {"en": "leaf", "zh": "葉子", "emoji": "🍃", "sentence": "I see a leaf.", "phonics": "l-ea-f"},
      {"en": "cactus", "zh": "仙人掌", "emoji": "🌵", "sentence": "Do not touch the cactus.", "phonics": "c-a-c-t-u-s"}
    ]
  },
  {
    "category": "大自然", "page": 4, "title": "四季景色",
    "words": [
      {"en": "snow", "zh": "雪", "emoji": "❄️", "sentence": "I like snow.", "phonics": "s-n-ow"},
      {"en": "rain", "zh": "雨", "emoji": "🌧️", "sentence": "I like the rain.", "phonics": "r-ai-n"},
      {"en": "wind", "zh": "風", "emoji": "💨", "sentence": "The wind is strong.", "phonics": "w-i-n-d"},
      {"en": "ice", "zh": "冰", "emoji": "🧊", "sentence": "The ice is cold.", "phonics": "i-ce"},
      {"en": "fire", "zh": "火", "emoji": "🔥", "sentence": "The fire is hot.", "phonics": "f-ire"}
    ]
  },
  {
    "category": "大自然", "page": 5, "title": "大地",
    "words": [
      {"en": "island", "zh": "小島", "emoji": "🏝️", "sentence": "I see an island.", "phonics": "i-s-l-a-n-d"},
      {"en": "desert", "zh": "沙漠", "emoji": "🏜️", "sentence": "The desert is dry.", "phonics": "d-e-s-er-t"},
      {"en": "land", "zh": "陸地", "emoji": "🗾", "sentence": "We live on land.", "phonics": "l-a-n-d"},
      {"en": "earth", "zh": "地球", "emoji": "🌍", "sentence": "The earth is round.", "phonics": "ear-th"},
      {"en": "mushroom", "zh": "蘑菇", "emoji": "🍄", "sentence": "This is a mushroom.", "phonics": "m-u-sh-r-oo-m"}
    ]
  },
  {
    "category": "運動與遊戲", "page": 1, "title": "球類",
    "words": [
      {"en": "soccer", "zh": "足球", "emoji": "⚽", "sentence": "I play soccer.", "phonics": "s-o-cc-er"},
      {"en": "basketball", "zh": "籃球", "emoji": "🏀", "sentence": "I play basketball.", "phonics": "b-a-s-k-e-t-b-a-ll"},
      {"en": "baseball", "zh": "棒球", "emoji": "⚾", "sentence": "I like baseball.", "phonics": "b-a-se-b-a-ll"},
      {"en": "tennis", "zh": "網球", "emoji": "🎾", "sentence": "I play tennis.", "phonics": "t-e-nn-i-s"},
      {"en": "volleyball", "zh": "排球", "emoji": "🏐", "sentence": "Volleyball is fun.", "phonics": "v-o-ll-ey-b-a-ll"}
    ]
  },
  {
    "category": "運動與遊戲", "page": 2, "title": "水上和冰上",
    "words": [
      {"en": "swimming", "zh": "游泳", "emoji": "🏊", "sentence": "I like swimming.", "phonics": "s-w-i-mm-i-ng"},
      {"en": "surfing", "zh": "衝浪", "emoji": "🏄", "sentence": "Surfing is cool.", "phonics": "s-ur-f-i-ng"},
      {"en": "skiing", "zh": "滑雪", "emoji": "⛷️", "sentence": "I like skiing.", "phonics": "s-k-i-i-ng"},
      {"en": "skating", "zh": "溜冰", "emoji": "⛸️", "sentence": "I like skating.", "phonics": "s-k-a-t-i-ng"},
      {"en": "fishing", "zh": "釣魚", "emoji": "🎣", "sentence": "Dad likes fishing.", "phonics": "f-i-sh-i-ng"}
    ]
  },
  {
    "category": "運動與遊戲", "page": 3, "title": "戶外運動",
    "words": [
      {"en": "running", "zh": "跑步", "emoji": "🏃", "sentence": "I like running.", "phonics": "r-u-nn-i-ng"},
      {"en": "cycling", "zh": "騎單車", "emoji": "🚴", "sentence": "Cycling is fun.", "phonics": "c-y-c-l-i-ng"},
      {"en": "climbing", "zh": "攀爬", "emoji": "🧗", "sentence": "I like climbing.", "phonics": "c-l-i-mb-i-ng"},
      {"en": "badminton", "zh": "羽毛球", "emoji": "🏸", "sentence": "We play badminton.", "phonics": "b-a-d-m-i-n-t-o-n"},
      {"en": "golf", "zh": "高爾夫", "emoji": "⛳", "sentence": "He plays golf.", "phonics": "g-o-l-f"}
    ]
  },
  {
    "category": "運動與遊戲", "page": 4, "title": "遊戲",
    "words": [
      {"en": "game", "zh": "遊戲", "emoji": "🎮", "sentence": "I play a game.", "phonics": "g-a-me"},
      {"en": "puzzle", "zh": "拼圖", "emoji": "🧩", "sentence": "I do a puzzle.", "phonics": "p-u-zz-le"},
      {"en": "chess", "zh": "西洋棋", "emoji": "♟️", "sentence": "I play chess.", "phonics": "ch-e-ss"},
      {"en": "cards", "zh": "紙牌", "emoji": "🃏", "sentence": "We play cards.", "phonics": "c-ar-d-s"},
      {"en": "dice", "zh": "骰子", "emoji": "🎲", "sentence": "Roll the dice.", "phonics": "d-i-ce"}
    ]
  },
  {
    "category": "運動與遊戲", "page": 5, "title": "比賽",
    "words": [
      {"en": "win", "zh": "贏", "emoji": "🏆", "sentence": "I want to win.", "phonics": "w-i-n"},
      {"en": "team", "zh": "隊伍", "emoji": "👥", "sentence": "We are a team.", "phonics": "t-ea-m"},
      {"en": "race", "zh": "賽跑比賽", "emoji": "🏁", "sentence": "I am in a race.", "phonics": "r-a-ce"},
      {"en": "medal", "zh": "獎牌", "emoji": "🏅", "sentence": "I get a medal.", "phonics": "m-e-d-a-l"},
      {"en": "goal", "zh": "球門／目標", "emoji": "🥅", "sentence": "He kicks to the goal.", "phonics": "g-oa-l"}
    ]
  },
  {
    "category": "職業", "page": 1, "title": "幫助大家",
    "words": [
      {"en": "doctor", "zh": "醫生", "emoji": "🧑‍⚕️", "sentence": "She is a doctor.", "phonics": "d-o-c-t-or"},
      {"en": "police", "zh": "警察", "emoji": "👮", "sentence": "He is a police officer.", "phonics": "p-o-l-i-ce"},
      {"en": "firefighter", "zh": "消防員", "emoji": "🧑‍🚒", "sentence": "The firefighter is brave.", "phonics": "f-ire-f-igh-t-er"},
      {"en": "teacher aide", "zh": "助教", "emoji": "🧑‍🏫", "sentence": "She is a teacher aide.", "phonics": "t-ea-ch-er ai-de"},
      {"en": "judge", "zh": "法官", "emoji": "🧑‍⚖️", "sentence": "The judge is fair.", "phonics": "j-u-dge"}
    ]
  },
  {
    "category": "職業", "page": 2, "title": "生活中的",
    "words": [
      {"en": "cook", "zh": "廚師", "emoji": "🧑‍🍳", "sentence": "The cook makes food.", "phonics": "c-oo-k"},
      {"en": "farmer", "zh": "農夫", "emoji": "🧑‍🌾", "sentence": "The farmer grows rice.", "phonics": "f-ar-m-er"},
      {"en": "driver", "zh": "司機", "emoji": "🚗", "sentence": "The driver drives a car.", "phonics": "dr-i-v-er"},
      {"en": "worker", "zh": "工人", "emoji": "👷", "sentence": "The worker is busy.", "phonics": "w-or-k-er"},
      {"en": "cleaner", "zh": "清潔人員", "emoji": "🧹", "sentence": "The cleaner is kind.", "phonics": "c-l-ea-n-er"}
    ]
  },
  {
    "category": "職業", "page": 3, "title": "藝術和表演",
    "words": [
      {"en": "singer", "zh": "歌手", "emoji": "🧑‍🎤", "sentence": "The singer can sing.", "phonics": "s-i-ng-er"},
      {"en": "painter", "zh": "畫家", "emoji": "🧑‍🎨", "sentence": "The painter can paint.", "phonics": "p-ai-n-t-er"},
      {"en": "dancer", "zh": "舞者", "emoji": "💃", "sentence": "The dancer can dance.", "phonics": "d-a-n-c-er"},
      {"en": "writer", "zh": "作家", "emoji": "✍️", "sentence": "The writer writes books.", "phonics": "wr-i-t-er"},
      {"en": "actor", "zh": "演員", "emoji": "🎭", "sentence": "The actor is famous.", "phonics": "a-c-t-or"}
    ]
  },
  {
    "category": "職業", "page": 4, "title": "科技",
    "words": [
      {"en": "pilot", "zh": "飛行員", "emoji": "🧑‍✈️", "sentence": "The pilot flies a plane.", "phonics": "p-i-l-o-t"},
      {"en": "scientist", "zh": "科學家", "emoji": "🧑‍🔬", "sentence": "The scientist is smart.", "phonics": "s-c-ie-n-t-i-s-t"},
      {"en": "astronaut", "zh": "太空人", "emoji": "🧑‍🚀", "sentence": "I want to be an astronaut.", "phonics": "a-s-tr-o-n-au-t"},
      {"en": "engineer", "zh": "工程師", "emoji": "🧑‍🔧", "sentence": "The engineer fixes it.", "phonics": "e-n-g-i-n-eer"},
      {"en": "programmer", "zh": "程式設計師", "emoji": "🧑‍💻", "sentence": "The programmer uses a computer.", "phonics": "pr-o-gr-a-mm-er"}
    ]
  },
  {
    "category": "職業", "page": 5, "title": "服務",
    "words": [
      {"en": "nurse", "zh": "護理師", "emoji": "💉", "sentence": "The nurse helps me.", "phonics": "n-ur-se"},
      {"en": "waiter", "zh": "服務生", "emoji": "🤵", "sentence": "The waiter brings food.", "phonics": "w-ai-t-er"},
      {"en": "baker", "zh": "麵包師傅", "emoji": "🥖", "sentence": "The baker makes bread.", "phonics": "b-a-k-er"},
      {"en": "barber", "zh": "理髮師", "emoji": "💈", "sentence": "The barber cuts hair.", "phonics": "b-ar-b-er"},
      {"en": "mail carrier", "zh": "郵差", "emoji": "📮", "sentence": "The mail carrier brings letters.", "phonics": "m-ai-l c-a-rr-ie-r"}
    ]
  },
  {
    "category": "城市與場所", "page": 1, "title": "商店",
    "words": [
      {"en": "shop", "zh": "商店", "emoji": "🏪", "sentence": "I go to the shop.", "phonics": "sh-o-p"},
      {"en": "market", "zh": "市場", "emoji": "🧺", "sentence": "We go to the market.", "phonics": "m-ar-k-e-t"},
      {"en": "bakery", "zh": "麵包店", "emoji": "🥐", "sentence": "The bakery smells good.", "phonics": "b-a-k-er-y"},
      {"en": "restaurant", "zh": "餐廳", "emoji": "🍽️", "sentence": "We eat at a restaurant.", "phonics": "r-e-s-t-au-r-a-n-t"},
      {"en": "bookstore", "zh": "書店", "emoji": "📚", "sentence": "I like the bookstore.", "phonics": "b-oo-k-s-t-ore"}
    ]
  },
  {
    "category": "城市與場所", "page": 2, "title": "公共服務",
    "words": [
      {"en": "hospital", "zh": "醫院", "emoji": "🏥", "sentence": "This is a hospital.", "phonics": "h-o-s-p-i-t-a-l"},
      {"en": "post office", "zh": "郵局", "emoji": "🏤", "sentence": "Go to the post office.", "phonics": "p-o-s-t o-ff-i-ce"},
      {"en": "bank", "zh": "銀行", "emoji": "🏦", "sentence": "Mom goes to the bank.", "phonics": "b-a-n-k"},
      {"en": "police station", "zh": "警察局", "emoji": "🚓", "sentence": "This is the police station.", "phonics": "p-o-l-i-ce s-t-a-tion"},
      {"en": "fire station", "zh": "消防局", "emoji": "🚒", "sentence": "This is the fire station.", "phonics": "f-ire s-t-a-tion"}
    ]
  },
  {
    "category": "城市與場所", "page": 3, "title": "休閒",
    "words": [
      {"en": "park", "zh": "公園", "emoji": "🏞️", "sentence": "I play in the park.", "phonics": "p-ar-k"},
      {"en": "zoo", "zh": "動物園", "emoji": "🦒", "sentence": "We go to the zoo.", "phonics": "z-oo"},
      {"en": "museum", "zh": "博物館", "emoji": "🏛️", "sentence": "The museum is big.", "phonics": "m-u-s-eu-m"},
      {"en": "cinema", "zh": "電影院", "emoji": "🎦", "sentence": "We go to the cinema.", "phonics": "c-i-n-e-m-a"},
      {"en": "stadium", "zh": "體育場", "emoji": "🏟️", "sentence": "The stadium is huge.", "phonics": "s-t-a-d-i-u-m"}
    ]
  },
  {
    "category": "城市與場所", "page": 4, "title": "建築",
    "words": [
      {"en": "building", "zh": "大樓", "emoji": "🏢", "sentence": "The building is tall.", "phonics": "b-ui-l-d-i-ng"},
      {"en": "castle", "zh": "城堡", "emoji": "🏰", "sentence": "I see a castle.", "phonics": "c-a-s-t-le"},
      {"en": "church", "zh": "教堂", "emoji": "⛪", "sentence": "This is a church.", "phonics": "ch-ur-ch"},
      {"en": "temple", "zh": "寺廟", "emoji": "🛕", "sentence": "This is a temple.", "phonics": "t-e-m-p-le"},
      {"en": "factory", "zh": "工廠", "emoji": "🏭", "sentence": "The factory is big.", "phonics": "f-a-c-t-or-y"}
    ]
  },
  {
    "category": "城市與場所", "page": 5, "title": "街道",
    "words": [
      {"en": "road", "zh": "道路", "emoji": "🛣️", "sentence": "The road is long.", "phonics": "r-oa-d"},
      {"en": "bridge", "zh": "橋", "emoji": "🌉", "sentence": "We cross the bridge.", "phonics": "br-i-dge"},
      {"en": "city", "zh": "城市", "emoji": "🏙️", "sentence": "I live in a city.", "phonics": "c-i-t-y"},
      {"en": "hotel", "zh": "旅館", "emoji": "🏨", "sentence": "We stay at a hotel.", "phonics": "h-o-t-e-l"},
      {"en": "fountain", "zh": "噴水池", "emoji": "⛲", "sentence": "The fountain is pretty.", "phonics": "f-ou-n-t-ai-n"}
    ]
  },
  {
    "category": "動作動詞", "page": 1, "title": "移動",
    "words": [
      {"en": "run", "zh": "跑", "emoji": "🏃", "sentence": "I can run.", "phonics": "r-u-n"},
      {"en": "walk", "zh": "走", "emoji": "🚶", "sentence": "I walk to school.", "phonics": "w-a-l-k"},
      {"en": "jump", "zh": "跳", "emoji": "🤸", "sentence": "I can jump.", "phonics": "j-u-m-p"},
      {"en": "swim", "zh": "游", "emoji": "🏊", "sentence": "I can swim.", "phonics": "s-w-i-m"},
      {"en": "fly", "zh": "飛", "emoji": "🕊️", "sentence": "Birds can fly.", "phonics": "f-l-y"}
    ]
  },
  {
    "category": "動作動詞", "page": 2, "title": "生活",
    "words": [
      {"en": "eat", "zh": "吃", "emoji": "🍽️", "sentence": "I eat lunch.", "phonics": "ea-t"},
      {"en": "drink", "zh": "喝", "emoji": "🥤", "sentence": "I drink water.", "phonics": "dr-i-n-k"},
      {"en": "sleep", "zh": "睡覺", "emoji": "😴", "sentence": "I sleep at night.", "phonics": "s-l-ee-p"},
      {"en": "wake", "zh": "起床", "emoji": "⏰", "sentence": "I wake up early.", "phonics": "w-a-ke"},
      {"en": "wash", "zh": "洗", "emoji": "🧼", "sentence": "I wash my hands.", "phonics": "w-a-sh"}
    ]
  },
  {
    "category": "動作動詞", "page": 3, "title": "學習",
    "words": [
      {"en": "read", "zh": "閱讀", "emoji": "📖", "sentence": "I read a book.", "phonics": "r-ea-d"},
      {"en": "write", "zh": "寫", "emoji": "✍️", "sentence": "I write my name.", "phonics": "wr-i-te"},
      {"en": "draw", "zh": "畫", "emoji": "🖍️", "sentence": "I draw a cat.", "phonics": "dr-aw"},
      {"en": "listen", "zh": "聆聽", "emoji": "👂", "sentence": "Listen to me.", "phonics": "l-i-s-t-e-n"},
      {"en": "speak", "zh": "說", "emoji": "🗣️", "sentence": "I speak English.", "phonics": "s-p-ea-k"}
    ]
  },
  {
    "category": "動作動詞", "page": 4, "title": "玩樂",
    "words": [
      {"en": "sing", "zh": "唱歌", "emoji": "🎤", "sentence": "I like to sing.", "phonics": "s-i-ng"},
      {"en": "dance", "zh": "跳舞", "emoji": "💃", "sentence": "I like to dance.", "phonics": "d-a-n-ce"},
      {"en": "play", "zh": "玩", "emoji": "🪀", "sentence": "Let's play.", "phonics": "p-l-ay"},
      {"en": "throw", "zh": "丟", "emoji": "🤾", "sentence": "Throw the ball.", "phonics": "th-r-ow"},
      {"en": "kick", "zh": "踢", "emoji": "🦵", "sentence": "Kick the ball.", "phonics": "k-i-ck"}
    ]
  },
  {
    "category": "動作動詞", "page": 5, "title": "日常",
    "words": [
      {"en": "open", "zh": "打開", "emoji": "📂", "sentence": "Open the box.", "phonics": "o-p-e-n"},
      {"en": "sit", "zh": "坐", "emoji": "🪑", "sentence": "Please sit down.", "phonics": "s-i-t"},
      {"en": "stand", "zh": "站", "emoji": "🧍", "sentence": "Please stand up.", "phonics": "s-t-a-n-d"},
      {"en": "cry", "zh": "哭", "emoji": "😢", "sentence": "The baby can cry.", "phonics": "cr-y"},
      {"en": "laugh", "zh": "大笑", "emoji": "😆", "sentence": "We laugh together.", "phonics": "l-au-gh"}
    ]
  },
  {
    "category": "形容詞", "page": 1, "title": "大小長短",
    "words": [
      {"en": "big", "zh": "大的", "emoji": "🐘", "sentence": "The elephant is big.", "phonics": "b-i-g"},
      {"en": "small", "zh": "小的", "emoji": "🐜", "sentence": "The ant is small.", "phonics": "s-m-a-ll"},
      {"en": "long", "zh": "長的", "emoji": "🐍", "sentence": "The snake is long.", "phonics": "l-o-ng"},
      {"en": "short", "zh": "短的", "emoji": "🩳", "sentence": "The pants are short.", "phonics": "sh-or-t"},
      {"en": "tall", "zh": "高的", "emoji": "🦒", "sentence": "The giraffe is tall.", "phonics": "t-a-ll"}
    ]
  },
  {
    "category": "形容詞", "page": 2, "title": "快慢冷熱",
    "words": [
      {"en": "fast", "zh": "快的", "emoji": "🐆", "sentence": "The car is fast.", "phonics": "f-a-s-t"},
      {"en": "slow", "zh": "慢的", "emoji": "🐢", "sentence": "The turtle is slow.", "phonics": "s-l-ow"},
      {"en": "hot", "zh": "熱的", "emoji": "🔥", "sentence": "The soup is hot.", "phonics": "h-o-t"},
      {"en": "cold", "zh": "冷的", "emoji": "🥶", "sentence": "The ice is cold.", "phonics": "c-o-l-d"},
      {"en": "warm", "zh": "溫暖的", "emoji": "🧣", "sentence": "The coat is warm.", "phonics": "w-ar-m"}
    ]
  },
  {
    "category": "形容詞", "page": 3, "title": "心情",
    "words": [
      {"en": "happy", "zh": "開心的", "emoji": "😊", "sentence": "I am happy.", "phonics": "h-a-pp-y"},
      {"en": "sad", "zh": "難過的", "emoji": "😢", "sentence": "I am sad.", "phonics": "s-a-d"},
      {"en": "angry", "zh": "生氣的", "emoji": "😠", "sentence": "He is angry.", "phonics": "a-n-gr-y"},
      {"en": "tired", "zh": "累的", "emoji": "🥱", "sentence": "I am tired.", "phonics": "t-ir-ed"},
      {"en": "scared", "zh": "害怕的", "emoji": "😨", "sentence": "I am scared.", "phonics": "s-c-are-d"}
    ]
  },
  {
    "category": "形容詞", "page": 4, "title": "狀態",
    "words": [
      {"en": "new", "zh": "新的", "emoji": "🆕", "sentence": "My bag is new.", "phonics": "n-ew"},
      {"en": "old", "zh": "老的／舊的", "emoji": "👴", "sentence": "The man is old.", "phonics": "o-l-d"},
      {"en": "clean", "zh": "乾淨的", "emoji": "✨", "sentence": "My room is clean.", "phonics": "c-l-ea-n"},
      {"en": "dirty", "zh": "髒的", "emoji": "💩", "sentence": "My shoes are dirty.", "phonics": "d-ir-t-y"},
      {"en": "hungry", "zh": "餓的", "emoji": "😋", "sentence": "I am hungry.", "phonics": "h-u-n-gr-y"}
    ]
  },
  {
    "category": "形容詞", "page": 5, "title": "感受",
    "words": [
      {"en": "heavy", "zh": "重的", "emoji": "🏋️", "sentence": "The box is heavy.", "phonics": "h-ea-v-y"},
      {"en": "light", "zh": "輕的", "emoji": "🪶", "sentence": "The feather is light.", "phonics": "l-igh-t"},
      {"en": "soft", "zh": "軟的", "emoji": "🧸", "sentence": "The bear is soft.", "phonics": "s-o-f-t"},
      {"en": "loud", "zh": "大聲的", "emoji": "📢", "sentence": "The music is loud.", "phonics": "l-ou-d"},
      {"en": "quiet", "zh": "安靜的", "emoji": "🤫", "sentence": "Please be quiet.", "phonics": "qu-ie-t"}
    ]
  },
  {
    "category": "方向與位置", "page": 1, "title": "上下左右",
    "words": [
      {"en": "up", "zh": "上", "emoji": "⬆️", "sentence": "Look up.", "phonics": "u-p"},
      {"en": "down", "zh": "下", "emoji": "⬇️", "sentence": "Look down.", "phonics": "d-ow-n"},
      {"en": "left", "zh": "左", "emoji": "⬅️", "sentence": "Turn left.", "phonics": "l-e-f-t"},
      {"en": "right", "zh": "右", "emoji": "➡️", "sentence": "Turn right.", "phonics": "r-igh-t"},
      {"en": "middle", "zh": "中間", "emoji": "⏺️", "sentence": "Stand in the middle.", "phonics": "m-i-dd-le"}
    ]
  },
  {
    "category": "方向與位置", "page": 2, "title": "裡外上下",
    "words": [
      {"en": "in", "zh": "在裡面", "emoji": "圖:in", "sentence": "The ball is in the box.", "phonics": "i-n"},
      {"en": "out", "zh": "在外面", "emoji": "圖:out", "sentence": "The ball is out of the box.", "phonics": "ou-t"},
      {"en": "on", "zh": "在上面", "emoji": "圖:on", "sentence": "The ball is on the box.", "phonics": "o-n"},
      {"en": "under", "zh": "在下面", "emoji": "圖:under", "sentence": "The ball is under the box.", "phonics": "u-n-d-er"},
      {"en": "next to", "zh": "在旁邊", "emoji": "圖:next", "sentence": "The ball is next to the box.", "phonics": "n-e-x-t t-o"}
    ]
  },
  {
    "category": "方向與位置", "page": 3, "title": "前後遠近",
    "words": [
      {"en": "behind", "zh": "在後面", "emoji": "圖:behind", "sentence": "The ball is behind the box.", "phonics": "b-e-h-i-n-d"},
      {"en": "in front of", "zh": "在前面", "emoji": "圖:front", "sentence": "The ball is in front of the box.", "phonics": "i-n fr-o-n-t o-f"},
      {"en": "between", "zh": "在中間", "emoji": "圖:between", "sentence": "The ball is between the boxes.", "phonics": "b-e-tw-ee-n"},
      {"en": "near", "zh": "近的", "emoji": "圖:near", "sentence": "The ball is near the box.", "phonics": "n-ear"},
      {"en": "far", "zh": "遠的", "emoji": "圖:far", "sentence": "The ball is far from the box.", "phonics": "f-ar"}
    ]
  },
  {
    "category": "方向與位置", "page": 4, "title": "指示方向",
    "words": [
      {"en": "here", "zh": "這裡", "emoji": "📍", "sentence": "Come here.", "phonics": "h-ere"},
      {"en": "there", "zh": "那裡", "emoji": "👉", "sentence": "Go there.", "phonics": "th-ere"},
      {"en": "go", "zh": "前進", "emoji": "🟢", "sentence": "Let's go.", "phonics": "g-o"},
      {"en": "stop", "zh": "停", "emoji": "🛑", "sentence": "Please stop.", "phonics": "s-t-o-p"},
      {"en": "back", "zh": "後面／返回", "emoji": "🔙", "sentence": "Go back home.", "phonics": "b-a-ck"}
    ]
  },
  {
    "category": "方向與位置", "page": 5, "title": "方位",
    "words": [
      {"en": "north", "zh": "北", "emoji": "N", "sentence": "The bird flies north.", "phonics": "n-or-th"},
      {"en": "south", "zh": "南", "emoji": "S", "sentence": "We go south.", "phonics": "s-ou-th"},
      {"en": "east", "zh": "東", "emoji": "E", "sentence": "The sun rises in the east.", "phonics": "ea-s-t"},
      {"en": "west", "zh": "西", "emoji": "W", "sentence": "The sun sets in the west.", "phonics": "w-e-s-t"},
      {"en": "map", "zh": "地圖", "emoji": "🗺️", "sentence": "Look at the map.", "phonics": "m-a-p"}
    ]
  },
  {
    "category": "節日與慶祝", "page": 1, "title": "生日",
    "words": [
      {"en": "birthday", "zh": "生日", "emoji": "🎂", "sentence": "Happy birthday!", "phonics": "b-ir-th-d-ay"},
      {"en": "party", "zh": "派對", "emoji": "🎉", "sentence": "I go to a party.", "phonics": "p-ar-t-y"},
      {"en": "present", "zh": "禮物", "emoji": "🎁", "sentence": "This present is for you.", "phonics": "pr-e-s-e-n-t"},
      {"en": "candle", "zh": "蠟燭", "emoji": "🕯️", "sentence": "Blow out the candle.", "phonics": "c-a-n-d-le"},
      {"en": "wish", "zh": "願望", "emoji": "🌠", "sentence": "Make a wish.", "phonics": "w-i-sh"}
    ]
  },
  {
    "category": "節日與慶祝", "page": 2, "title": "聖誕節",
    "words": [
      {"en": "Christmas", "zh": "聖誕節", "emoji": "🎄", "sentence": "Merry Christmas!", "phonics": "Ch-r-i-s-t-m-a-s"},
      {"en": "Santa", "zh": "聖誕老人", "emoji": "🎅", "sentence": "Santa is here.", "phonics": "S-a-n-t-a"},
      {"en": "reindeer", "zh": "馴鹿", "emoji": "🦌", "sentence": "The reindeer can run.", "phonics": "r-ei-n-d-eer"},
      {"en": "snowman", "zh": "雪人", "emoji": "⛄", "sentence": "I make a snowman.", "phonics": "s-n-ow-m-a-n"},
      {"en": "stocking", "zh": "聖誕襪", "emoji": "🧦", "sentence": "Hang up your stocking.", "phonics": "s-t-o-ck-i-ng"}
    ]
  },
  {
    "category": "節日與慶祝", "page": 3, "title": "新年",
    "words": [
      {"en": "New Year", "zh": "新年", "emoji": "🎊", "sentence": "Happy New Year!", "phonics": "N-ew Y-ear"},
      {"en": "fireworks", "zh": "煙火", "emoji": "🎆", "sentence": "I see fireworks.", "phonics": "f-ire-w-or-k-s"},
      {"en": "lantern", "zh": "燈籠", "emoji": "🏮", "sentence": "The lantern is red.", "phonics": "l-a-n-t-er-n"},
      {"en": "red envelope", "zh": "紅包", "emoji": "🧧", "sentence": "I get a red envelope.", "phonics": "r-e-d e-n-v-e-l-o-pe"},
      {"en": "dragon", "zh": "龍", "emoji": "🐉", "sentence": "The dragon dance is fun.", "phonics": "dr-a-g-o-n"}
    ]
  },
  {
    "category": "節日與慶祝", "page": 4, "title": "其他節日",
    "words": [
      {"en": "Halloween", "zh": "萬聖節", "emoji": "🎃", "sentence": "Happy Halloween!", "phonics": "H-a-ll-ow-ee-n"},
      {"en": "ghost", "zh": "鬼", "emoji": "👻", "sentence": "The ghost says boo.", "phonics": "gh-o-s-t"},
      {"en": "Easter", "zh": "復活節", "emoji": "🐣", "sentence": "Happy Easter!", "phonics": "Ea-s-t-er"},
      {"en": "moon cake", "zh": "月餅", "emoji": "🥮", "sentence": "I eat a moon cake.", "phonics": "m-oo-n c-a-ke"},
      {"en": "Valentine", "zh": "情人節", "emoji": "💝", "sentence": "This is a Valentine card.", "phonics": "V-a-l-e-n-t-i-ne"}
    ]
  },
  {
    "category": "節日與慶祝", "page": 5, "title": "慶祝",
    "words": [
      {"en": "card", "zh": "卡片", "emoji": "💌", "sentence": "I make a card.", "phonics": "c-ar-d"},
      {"en": "ribbon", "zh": "緞帶", "emoji": "🎀", "sentence": "The ribbon is pink.", "phonics": "r-i-bb-o-n"},
      {"en": "confetti", "zh": "彩紙", "emoji": "✨", "sentence": "Throw the confetti.", "phonics": "c-o-n-f-e-tt-i"},
      {"en": "holiday", "zh": "假日", "emoji": "🏖️", "sentence": "I love holidays.", "phonics": "h-o-l-i-d-ay"},
      {"en": "cheers", "zh": "乾杯", "emoji": "🥂", "sentence": "Cheers to you!", "phonics": "ch-eer-s"}
    ]
  },
  {
    "category": "音樂與樂器", "page": 1, "title": "鍵盤和弦樂",
    "words": [
      {"en": "piano", "zh": "鋼琴", "emoji": "🎹", "sentence": "I play the piano.", "phonics": "p-i-a-n-o"},
      {"en": "guitar", "zh": "吉他", "emoji": "🎸", "sentence": "I play the guitar.", "phonics": "g-ui-t-ar"},
      {"en": "violin", "zh": "小提琴", "emoji": "🎻", "sentence": "She plays the violin.", "phonics": "v-i-o-l-i-n"},
      {"en": "banjo", "zh": "班鳩琴", "emoji": "🪕", "sentence": "He plays the banjo.", "phonics": "b-a-n-j-o"},
      {"en": "string", "zh": "琴弦", "emoji": "🧵", "sentence": "The string is thin.", "phonics": "s-tr-i-ng"}
    ]
  },
  {
    "category": "音樂與樂器", "page": 2, "title": "吹和打",
    "words": [
      {"en": "drum", "zh": "鼓", "emoji": "🥁", "sentence": "I hit the drum.", "phonics": "dr-u-m"},
      {"en": "trumpet", "zh": "小號", "emoji": "🎺", "sentence": "The trumpet is loud.", "phonics": "tr-u-m-p-e-t"},
      {"en": "saxophone", "zh": "薩克斯風", "emoji": "🎷", "sentence": "He plays the saxophone.", "phonics": "s-a-x-o-ph-o-ne"},
      {"en": "flute", "zh": "長笛", "emoji": "🪈", "sentence": "She plays the flute.", "phonics": "f-l-u-te"},
      {"en": "bell", "zh": "鈴鐺", "emoji": "🔔", "sentence": "Ring the bell.", "phonics": "b-e-ll"}
    ]
  },
  {
    "category": "音樂與樂器", "page": 3, "title": "唱歌",
    "words": [
      {"en": "song", "zh": "歌曲", "emoji": "🎵", "sentence": "I like this song.", "phonics": "s-o-ng"},
      {"en": "voice", "zh": "嗓音", "emoji": "🗣️", "sentence": "Your voice is nice.", "phonics": "v-oi-ce"},
      {"en": "microphone", "zh": "麥克風", "emoji": "🎤", "sentence": "This is a microphone.", "phonics": "m-i-c-r-o-ph-o-ne"},
      {"en": "choir", "zh": "合唱團", "emoji": "👥", "sentence": "I am in the choir.", "phonics": "ch-oi-r"},
      {"en": "band", "zh": "樂團", "emoji": "🧑‍🎤", "sentence": "The band is great.", "phonics": "b-a-n-d"}
    ]
  },
  {
    "category": "音樂與樂器", "page": 4, "title": "聆聽",
    "words": [
      {"en": "radio", "zh": "收音機", "emoji": "📻", "sentence": "I listen to the radio.", "phonics": "r-a-d-i-o"},
      {"en": "headphones", "zh": "耳機", "emoji": "🎧", "sentence": "I wear headphones.", "phonics": "h-ea-d-ph-o-ne-s"},
      {"en": "speaker", "zh": "喇叭", "emoji": "🔊", "sentence": "The speaker is loud.", "phonics": "s-p-ea-k-er"},
      {"en": "note", "zh": "音符", "emoji": "🎶", "sentence": "I see a music note.", "phonics": "n-o-te"},
      {"en": "concert", "zh": "音樂會", "emoji": "🎫", "sentence": "We go to a concert.", "phonics": "c-o-n-c-er-t"}
    ]
  },
  {
    "category": "音樂與樂器", "page": 5, "title": "節奏和舞台",
    "words": [
      {"en": "accordion", "zh": "手風琴", "emoji": "🪗", "sentence": "He plays the accordion.", "phonics": "a-cc-or-d-i-o-n"},
      {"en": "maracas", "zh": "沙鈴", "emoji": "🪇", "sentence": "I shake the maracas.", "phonics": "m-a-r-a-c-a-s"},
      {"en": "tambourine", "zh": "鈴鼓", "emoji": "🪘", "sentence": "Tap the tambourine.", "phonics": "t-a-m-b-our-i-ne"},
      {"en": "stage", "zh": "舞台", "emoji": "🎪", "sentence": "We sing on the stage.", "phonics": "s-t-a-ge"},
      {"en": "rhythm", "zh": "節奏", "emoji": "👏", "sentence": "Clap the rhythm.", "phonics": "r-h-y-th-m"}
    ]
  },
  {
    "category": "玩具", "page": 1, "title": "抱和扮",
    "words": [
      {"en": "doll", "zh": "娃娃", "emoji": "🪆", "sentence": "This is my doll.", "phonics": "d-o-ll"},
      {"en": "teddy bear", "zh": "泰迪熊", "emoji": "🧸", "sentence": "I hug my teddy bear.", "phonics": "t-e-dd-y b-ear"},
      {"en": "robot", "zh": "機器人", "emoji": "🤖", "sentence": "The robot can walk.", "phonics": "r-o-b-o-t"},
      {"en": "mask", "zh": "面具", "emoji": "🎭", "sentence": "I wear a mask.", "phonics": "m-a-s-k"},
      {"en": "puppet", "zh": "手偶", "emoji": "🧦", "sentence": "The puppet is funny.", "phonics": "p-u-pp-e-t"}
    ]
  },
  {
    "category": "玩具", "page": 2, "title": "戶外玩具",
    "words": [
      {"en": "ball", "zh": "球", "emoji": "⚽", "sentence": "Throw the ball.", "phonics": "b-a-ll"},
      {"en": "kite", "zh": "風箏", "emoji": "🪁", "sentence": "I fly a kite.", "phonics": "k-i-te"},
      {"en": "yo-yo", "zh": "溜溜球", "emoji": "🪀", "sentence": "I play with a yo-yo.", "phonics": "y-o-y-o"},
      {"en": "bubbles", "zh": "泡泡", "emoji": "🫧", "sentence": "I blow bubbles.", "phonics": "b-u-bb-le-s"},
      {"en": "slide", "zh": "溜滑梯", "emoji": "🛝", "sentence": "I go down the slide.", "phonics": "s-l-i-de"}
    ]
  },
  {
    "category": "玩具", "page": 3, "title": "動手玩",
    "words": [
      {"en": "blocks", "zh": "積木", "emoji": "🧱", "sentence": "I build with blocks.", "phonics": "b-l-o-ck-s"},
      {"en": "clay", "zh": "黏土", "emoji": "🏺", "sentence": "I play with clay.", "phonics": "c-l-ay"},
      {"en": "paint", "zh": "顏料", "emoji": "🎨", "sentence": "I play with paint.", "phonics": "p-ai-n-t"},
      {"en": "jigsaw", "zh": "拼圖片", "emoji": "🧩", "sentence": "The jigsaw is hard.", "phonics": "j-i-g-s-aw"},
      {"en": "magnet", "zh": "磁鐵", "emoji": "🧲", "sentence": "The magnet sticks.", "phonics": "m-a-g-n-e-t"}
    ]
  },
  {
    "category": "玩具", "page": 4, "title": "交通玩具",
    "words": [
      {"en": "toy car", "zh": "玩具車", "emoji": "🚗", "sentence": "My toy car is fast.", "phonics": "t-oy c-ar"},
      {"en": "toy train", "zh": "玩具火車", "emoji": "🚂", "sentence": "I have a toy train.", "phonics": "t-oy tr-ai-n"},
      {"en": "toy plane", "zh": "玩具飛機", "emoji": "🛩️", "sentence": "This is my toy plane.", "phonics": "t-oy p-l-a-ne"},
      {"en": "rocking horse", "zh": "木馬", "emoji": "🎠", "sentence": "I ride the rocking horse.", "phonics": "r-o-ck-i-ng h-or-se"},
      {"en": "skateboard", "zh": "滑板", "emoji": "🛹", "sentence": "My skateboard is cool.", "phonics": "s-k-a-te-b-oar-d"}
    ]
  },
  {
    "category": "玩具", "page": 5, "title": "玩具箱",
    "words": [
      {"en": "toy", "zh": "玩具", "emoji": "🪅", "sentence": "This is my toy.", "phonics": "t-oy"},
      {"en": "box", "zh": "盒子", "emoji": "📦", "sentence": "Put it in the box.", "phonics": "b-o-x"},
      {"en": "top", "zh": "陀螺", "emoji": "🌀", "sentence": "Spin the top.", "phonics": "t-o-p"},
      {"en": "marble", "zh": "彈珠", "emoji": "🔮", "sentence": "The marble is round.", "phonics": "m-ar-b-le"},
      {"en": "water gun", "zh": "水槍", "emoji": "🔫", "sentence": "The water gun is wet.", "phonics": "w-a-t-er g-u-n"}
    ]
  },
  {
    "category": "餐具與廚房用品", "page": 1, "title": "餐具",
    "words": [
      {"en": "spoon", "zh": "湯匙", "emoji": "🥄", "sentence": "I use a spoon.", "phonics": "s-p-oo-n"},
      {"en": "fork", "zh": "叉子", "emoji": "🍴", "sentence": "I use a fork.", "phonics": "f-or-k"},
      {"en": "knife", "zh": "刀子", "emoji": "🔪", "sentence": "The knife is sharp.", "phonics": "kn-i-fe"},
      {"en": "chopsticks", "zh": "筷子", "emoji": "🥢", "sentence": "I use chopsticks.", "phonics": "ch-o-p-s-t-i-ck-s"},
      {"en": "straw", "zh": "吸管", "emoji": "🥤", "sentence": "I drink with a straw.", "phonics": "s-tr-aw"}
    ]
  },
  {
    "category": "餐具與廚房用品", "page": 2, "title": "盛裝",
    "words": [
      {"en": "bowl", "zh": "碗", "emoji": "🥣", "sentence": "This is my bowl.", "phonics": "b-ow-l"},
      {"en": "plate", "zh": "盤子", "emoji": "🍽️", "sentence": "The plate is clean.", "phonics": "p-l-a-te"},
      {"en": "cup", "zh": "杯子", "emoji": "☕", "sentence": "This is my cup.", "phonics": "c-u-p"},
      {"en": "glass", "zh": "玻璃杯", "emoji": "🥛", "sentence": "A glass of milk, please.", "phonics": "g-l-a-ss"},
      {"en": "bottle", "zh": "瓶子", "emoji": "🍼", "sentence": "This is a bottle.", "phonics": "b-o-tt-le"}
    ]
  },
  {
    "category": "餐具與廚房用品", "page": 3, "title": "烹飪",
    "words": [
      {"en": "pot", "zh": "鍋子", "emoji": "🍲", "sentence": "The pot is hot.", "phonics": "p-o-t"},
      {"en": "pan", "zh": "平底鍋", "emoji": "🍳", "sentence": "Mom uses a pan.", "phonics": "p-a-n"},
      {"en": "kettle", "zh": "水壺", "emoji": "🫖", "sentence": "The kettle is full.", "phonics": "k-e-tt-le"},
      {"en": "oven", "zh": "烤箱", "emoji": "♨️", "sentence": "The oven is hot.", "phonics": "o-v-e-n"},
      {"en": "lid", "zh": "鍋蓋", "emoji": "🔘", "sentence": "Put on the lid.", "phonics": "l-i-d"}
    ]
  },
  {
    "category": "餐具與廚房用品", "page": 4, "title": "調味",
    "words": [
      {"en": "salt", "zh": "鹽", "emoji": "🧂", "sentence": "The salt is white.", "phonics": "s-a-l-t"},
      {"en": "sugar", "zh": "糖", "emoji": "🍭", "sentence": "Sugar is sweet.", "phonics": "s-u-g-ar"},
      {"en": "butter", "zh": "奶油", "emoji": "🧈", "sentence": "I like butter.", "phonics": "b-u-tt-er"},
      {"en": "honey", "zh": "蜂蜜", "emoji": "🍯", "sentence": "Honey is sweet.", "phonics": "h-o-n-ey"},
      {"en": "sauce", "zh": "醬料", "emoji": "🥫", "sentence": "I want some sauce.", "phonics": "s-au-ce"}
    ]
  },
  {
    "category": "餐具與廚房用品", "page": 5, "title": "用餐",
    "words": [
      {"en": "napkin", "zh": "餐巾", "emoji": "🧻", "sentence": "Use a napkin.", "phonics": "n-a-p-k-i-n"},
      {"en": "table", "zh": "餐桌", "emoji": "🪑", "sentence": "Set the table.", "phonics": "t-a-b-le"},
      {"en": "lunchbox", "zh": "便當盒", "emoji": "🍱", "sentence": "This is my lunchbox.", "phonics": "l-u-n-ch-b-o-x"},
      {"en": "tray", "zh": "托盤", "emoji": "📥", "sentence": "Carry the tray.", "phonics": "tr-ay"},
      {"en": "apron", "zh": "圍裙", "emoji": "🧑‍🍳", "sentence": "Dad wears an apron.", "phonics": "a-pr-o-n"}
    ]
  },
  {
    "category": "交通標誌與安全", "page": 1, "title": "紅綠燈",
    "words": [
      {"en": "traffic light", "zh": "紅綠燈", "emoji": "🚦", "sentence": "Look at the traffic light.", "phonics": "tr-a-ff-i-c l-igh-t"},
      {"en": "red light", "zh": "紅燈", "emoji": "🔴", "sentence": "Stop at the red light.", "phonics": "r-e-d l-igh-t"},
      {"en": "green light", "zh": "綠燈", "emoji": "🟢", "sentence": "Go on the green light.", "phonics": "gr-ee-n l-igh-t"},
      {"en": "yellow light", "zh": "黃燈", "emoji": "🟡", "sentence": "Slow down at the yellow light.", "phonics": "y-e-ll-ow l-igh-t"},
      {"en": "crosswalk", "zh": "斑馬線", "emoji": "🚸", "sentence": "Walk on the crosswalk.", "phonics": "cr-o-ss-w-a-l-k"}
    ]
  },
  {
    "category": "交通標誌與安全", "page": 2, "title": "標誌",
    "words": [
      {"en": "sign", "zh": "標誌", "emoji": "🪧", "sentence": "Read the sign.", "phonics": "s-ign"},
      {"en": "stop sign", "zh": "停車標誌", "emoji": "🛑", "sentence": "This is a stop sign.", "phonics": "s-t-o-p s-ign"},
      {"en": "no entry", "zh": "禁止進入", "emoji": "⛔", "sentence": "The sign says no entry.", "phonics": "n-o e-n-tr-y"},
      {"en": "danger", "zh": "危險", "emoji": "☠️", "sentence": "Danger! Stay away.", "phonics": "d-a-n-g-er"},
      {"en": "warning", "zh": "警告", "emoji": "⚠️", "sentence": "This is a warning.", "phonics": "w-ar-n-i-ng"}
    ]
  },
  {
    "category": "交通標誌與安全", "page": 3, "title": "保護自己",
    "words": [
      {"en": "helmet", "zh": "安全帽", "emoji": "⛑️", "sentence": "Wear a helmet.", "phonics": "h-e-l-m-e-t"},
      {"en": "seat belt", "zh": "安全帶", "emoji": "💺", "sentence": "Wear your seat belt.", "phonics": "s-ea-t b-e-l-t"},
      {"en": "life jacket", "zh": "救生衣", "emoji": "🦺", "sentence": "Put on a life jacket.", "phonics": "l-i-fe j-a-ck-e-t"},
      {"en": "mask up", "zh": "戴口罩", "emoji": "😷", "sentence": "Please mask up.", "phonics": "m-a-s-k u-p"},
      {"en": "lock", "zh": "鎖", "emoji": "🔒", "sentence": "Lock the door.", "phonics": "l-o-ck"}
    ]
  },
  {
    "category": "交通標誌與安全", "page": 4, "title": "緊急",
    "words": [
      {"en": "help", "zh": "幫忙", "emoji": "🆘", "sentence": "Help me, please.", "phonics": "h-e-l-p"},
      {"en": "exit", "zh": "出口", "emoji": "🚪", "sentence": "Where is the exit?", "phonics": "e-x-i-t"},
      {"en": "alarm", "zh": "警鈴", "emoji": "🚨", "sentence": "I hear the alarm.", "phonics": "a-l-ar-m"},
      {"en": "extinguisher", "zh": "滅火器", "emoji": "🧯", "sentence": "This is an extinguisher.", "phonics": "e-x-t-i-n-gu-i-sh-er"},
      {"en": "call", "zh": "打電話", "emoji": "📞", "sentence": "Call for help.", "phonics": "c-a-ll"}
    ]
  },
  {
    "category": "交通標誌與安全", "page": 5, "title": "走路安全",
    "words": [
      {"en": "look", "zh": "看", "emoji": "👀", "sentence": "Look left and right.", "phonics": "l-oo-k"},
      {"en": "wait", "zh": "等待", "emoji": "⏳", "sentence": "Wait for the light.", "phonics": "w-ai-t"},
      {"en": "slow down", "zh": "放慢", "emoji": "🐢", "sentence": "Slow down, please.", "phonics": "s-l-ow d-ow-n"},
      {"en": "careful", "zh": "小心的", "emoji": "🧐", "sentence": "Be careful.", "phonics": "c-are-f-u-l"},
      {"en": "sidewalk", "zh": "人行道", "emoji": "🚶", "sentence": "Walk on the sidewalk.", "phonics": "s-i-de-w-a-l-k"}
    ]
  },
  {
    "category": "農場與花園", "page": 1, "title": "農場動物朋友",
    "words": [
      {"en": "chicken", "zh": "雞", "emoji": "🐔", "sentence": "The chicken lays eggs.", "phonics": "ch-i-ck-e-n"},
      {"en": "rooster", "zh": "公雞", "emoji": "🐓", "sentence": "The rooster says hello.", "phonics": "r-oo-s-t-er"},
      {"en": "goat", "zh": "山羊", "emoji": "🐐", "sentence": "The goat eats grass.", "phonics": "g-oa-t"},
      {"en": "turkey", "zh": "火雞", "emoji": "🦃", "sentence": "The turkey is big.", "phonics": "t-ur-k-ey"},
      {"en": "donkey", "zh": "驢子", "emoji": "🫏", "sentence": "The donkey is strong.", "phonics": "d-o-n-k-ey"}
    ]
  },
  {
    "category": "農場與花園", "page": 2, "title": "農場",
    "words": [
      {"en": "farm", "zh": "農場", "emoji": "🚜", "sentence": "I visit a farm.", "phonics": "f-ar-m"},
      {"en": "barn", "zh": "穀倉", "emoji": "🛖", "sentence": "The barn is red.", "phonics": "b-ar-n"},
      {"en": "field", "zh": "田地", "emoji": "🌾", "sentence": "The field is big.", "phonics": "f-ie-l-d"},
      {"en": "hay", "zh": "乾草", "emoji": "🟨", "sentence": "The horse eats hay.", "phonics": "h-ay"},
      {"en": "fence", "zh": "柵欄", "emoji": "🚧", "sentence": "The fence is long.", "phonics": "f-e-n-ce"}
    ]
  },
  {
    "category": "農場與花園", "page": 3, "title": "花園植物",
    "words": [
      {"en": "rose", "zh": "玫瑰", "emoji": "🌹", "sentence": "The rose is red.", "phonics": "r-o-se"},
      {"en": "tulip", "zh": "鬱金香", "emoji": "🌷", "sentence": "I see a tulip.", "phonics": "t-u-l-i-p"},
      {"en": "sunflower", "zh": "向日葵", "emoji": "🌻", "sentence": "The sunflower is tall.", "phonics": "s-u-n-f-l-ow-er"},
      {"en": "seed", "zh": "種子", "emoji": "🌰", "sentence": "Plant the seed.", "phonics": "s-ee-d"},
      {"en": "sprout", "zh": "嫩芽", "emoji": "🌱", "sentence": "The sprout is small.", "phonics": "s-pr-ou-t"}
    ]
  },
  {
    "category": "農場與花園", "page": 4, "title": "園藝",
    "words": [
      {"en": "dig", "zh": "挖", "emoji": "⛏️", "sentence": "I dig a hole.", "phonics": "d-i-g"},
      {"en": "soil", "zh": "泥土", "emoji": "🟫", "sentence": "The soil is wet.", "phonics": "s-oi-l"},
      {"en": "bucket", "zh": "水桶", "emoji": "🪣", "sentence": "Fill the bucket.", "phonics": "b-u-ck-e-t"},
      {"en": "grow", "zh": "生長", "emoji": "📈", "sentence": "Plants grow.", "phonics": "gr-ow"},
      {"en": "pick", "zh": "採摘", "emoji": "🧺", "sentence": "We pick fruit.", "phonics": "p-i-ck"}
    ]
  },
  {
    "category": "農場與花園", "page": 5, "title": "收成",
    "words": [
      {"en": "pumpkin", "zh": "南瓜", "emoji": "🎃", "sentence": "The pumpkin is orange.", "phonics": "p-u-m-p-k-i-n"},
      {"en": "watermelon", "zh": "西瓜", "emoji": "🍉", "sentence": "I like watermelon.", "phonics": "w-a-t-er-m-e-l-o-n"},
      {"en": "peach", "zh": "桃子", "emoji": "🍑", "sentence": "The peach is sweet.", "phonics": "p-ea-ch"},
      {"en": "lemon", "zh": "檸檬", "emoji": "🍋", "sentence": "The lemon is sour.", "phonics": "l-e-m-o-n"},
      {"en": "onion", "zh": "洋蔥", "emoji": "🧅", "sentence": "This is an onion.", "phonics": "o-n-i-o-n"}
    ]
  },
  {
    "category": "太空", "page": 1, "title": "星球",
    "words": [
      {"en": "planet", "zh": "行星", "emoji": "🪐", "sentence": "I see a planet.", "phonics": "p-l-a-n-e-t"},
      {"en": "Mars", "zh": "火星", "emoji": "🔴", "sentence": "Mars is red.", "phonics": "M-ar-s"},
      {"en": "world", "zh": "世界", "emoji": "🌏", "sentence": "We love our world.", "phonics": "w-or-l-d"},
      {"en": "full moon", "zh": "滿月", "emoji": "🌕", "sentence": "Look at the full moon.", "phonics": "f-u-ll m-oo-n"},
      {"en": "crescent", "zh": "弦月", "emoji": "🌙", "sentence": "I see a crescent.", "phonics": "cr-e-s-c-e-n-t"}
    ]
  },
  {
    "category": "太空", "page": 2, "title": "星空",
    "words": [
      {"en": "galaxy", "zh": "銀河", "emoji": "🌌", "sentence": "The galaxy is huge.", "phonics": "g-a-l-a-x-y"},
      {"en": "comet", "zh": "彗星", "emoji": "☄️", "sentence": "The comet is bright.", "phonics": "c-o-m-e-t"},
      {"en": "shooting star", "zh": "流星", "emoji": "🌠", "sentence": "I see a shooting star.", "phonics": "sh-oo-t-i-ng s-t-ar"},
      {"en": "night", "zh": "夜晚", "emoji": "🌃", "sentence": "Stars shine at night.", "phonics": "n-igh-t"},
      {"en": "telescope", "zh": "望遠鏡", "emoji": "🔭", "sentence": "I use a telescope.", "phonics": "t-e-l-e-s-c-o-pe"}
    ]
  },
  {
    "category": "太空", "page": 3, "title": "太空旅行",
    "words": [
      {"en": "spaceship", "zh": "太空船", "emoji": "🚀", "sentence": "The spaceship is fast.", "phonics": "s-p-a-ce-sh-i-p"},
      {"en": "satellite", "zh": "人造衛星", "emoji": "🛰️", "sentence": "The satellite is in space.", "phonics": "s-a-t-e-ll-i-te"},
      {"en": "space suit", "zh": "太空衣", "emoji": "🧑‍🚀", "sentence": "This is a space suit.", "phonics": "s-p-a-ce s-ui-t"},
      {"en": "launch", "zh": "發射", "emoji": "🔥", "sentence": "Ready to launch!", "phonics": "l-au-n-ch"},
      {"en": "space", "zh": "太空", "emoji": "✨", "sentence": "Space is dark.", "phonics": "s-p-a-ce"}
    ]
  },
  {
    "category": "太空", "page": 4, "title": "外星",
    "words": [
      {"en": "alien", "zh": "外星人", "emoji": "👽", "sentence": "The alien is green.", "phonics": "a-l-ie-n"},
      {"en": "UFO", "zh": "飛碟", "emoji": "🛸", "sentence": "I see a UFO.", "phonics": "U-F-O"},
      {"en": "monster", "zh": "怪獸", "emoji": "👾", "sentence": "The monster is silly.", "phonics": "m-o-n-s-t-er"},
      {"en": "signal", "zh": "訊號", "emoji": "📡", "sentence": "We send a signal.", "phonics": "s-i-g-n-a-l"},
      {"en": "light year", "zh": "光年", "emoji": "💫", "sentence": "A light year is very far.", "phonics": "l-igh-t y-ear"}
    ]
  },
  {
    "category": "太空", "page": 5, "title": "科學",
    "words": [
      {"en": "orbit", "zh": "軌道", "emoji": "🔄", "sentence": "The moon is in orbit.", "phonics": "or-b-i-t"},
      {"en": "gravity", "zh": "重力", "emoji": "🍎", "sentence": "Gravity pulls us down.", "phonics": "gr-a-v-i-t-y"},
      {"en": "crater", "zh": "隕石坑", "emoji": "🕳️", "sentence": "The moon has a crater.", "phonics": "cr-a-t-er"},
      {"en": "sunrise", "zh": "日出", "emoji": "🌅", "sentence": "I watch the sunrise.", "phonics": "s-u-n-r-i-se"},
      {"en": "sunset", "zh": "日落", "emoji": "🌇", "sentence": "The sunset is pretty.", "phonics": "s-u-n-s-e-t"}
    ]
  },
  {
    "category": "海洋與海邊", "page": 1, "title": "沙灘",
    "words": [
      {"en": "beach", "zh": "海灘", "emoji": "🏖️", "sentence": "I play on the beach.", "phonics": "b-ea-ch"},
      {"en": "sand", "zh": "沙子", "emoji": "⏳", "sentence": "The sand is warm.", "phonics": "s-a-n-d"},
      {"en": "shell", "zh": "貝殼", "emoji": "🐚", "sentence": "I find a shell.", "phonics": "sh-e-ll"},
      {"en": "sandcastle", "zh": "沙堡", "emoji": "🏰", "sentence": "I build a sandcastle.", "phonics": "s-a-n-d-c-a-s-t-le"},
      {"en": "shovel", "zh": "鏟子", "emoji": "⛏️", "sentence": "I have a shovel.", "phonics": "sh-o-v-e-l"}
    ]
  },
  {
    "category": "海洋與海邊", "page": 2, "title": "海裡生物",
    "words": [
      {"en": "turtle", "zh": "海龜", "emoji": "🐢", "sentence": "The turtle can swim.", "phonics": "t-ur-t-le"},
      {"en": "squid", "zh": "魷魚", "emoji": "🦑", "sentence": "The squid has long arms.", "phonics": "s-qu-i-d"},
      {"en": "lobster", "zh": "龍蝦", "emoji": "🦞", "sentence": "The lobster is red.", "phonics": "l-o-b-s-t-er"},
      {"en": "shrimp", "zh": "蝦子", "emoji": "🦐", "sentence": "The shrimp is small.", "phonics": "sh-r-i-m-p"},
      {"en": "seal", "zh": "海豹", "emoji": "🦭", "sentence": "The seal can clap.", "phonics": "s-ea-l"}
    ]
  },
  {
    "category": "海洋與海邊", "page": 3, "title": "更多海洋",
    "words": [
      {"en": "pufferfish", "zh": "河豚", "emoji": "🐡", "sentence": "The pufferfish is round.", "phonics": "p-u-ff-er-f-i-sh"},
      {"en": "tropical fish", "zh": "熱帶魚", "emoji": "🐠", "sentence": "The tropical fish is colorful.", "phonics": "tr-o-p-i-c-a-l f-i-sh"},
      {"en": "jellyfish", "zh": "水母", "emoji": "🪼", "sentence": "The jellyfish is soft.", "phonics": "j-e-ll-y-f-i-sh"},
      {"en": "coral", "zh": "珊瑚", "emoji": "🪸", "sentence": "The coral is pretty.", "phonics": "c-or-a-l"},
      {"en": "seaweed", "zh": "海草", "emoji": "🌿", "sentence": "Fish hide in seaweed.", "phonics": "s-ea-w-ee-d"}
    ]
  },
  {
    "category": "海洋與海邊", "page": 4, "title": "海邊活動",
    "words": [
      {"en": "dive", "zh": "潛水", "emoji": "🤿", "sentence": "I want to dive.", "phonics": "d-i-ve"},
      {"en": "swim ring", "zh": "游泳圈", "emoji": "🛟", "sentence": "I use a swim ring.", "phonics": "s-w-i-m r-i-ng"},
      {"en": "sail", "zh": "航行", "emoji": "⛵", "sentence": "We sail on the sea.", "phonics": "s-ai-l"},
      {"en": "surf", "zh": "衝浪", "emoji": "🏄", "sentence": "He can surf.", "phonics": "s-ur-f"},
      {"en": "sunscreen", "zh": "防曬乳", "emoji": "🧴", "sentence": "Put on sunscreen.", "phonics": "s-u-n-s-cr-ee-n"}
    ]
  },
  {
    "category": "海洋與海邊", "page": 5, "title": "海邊景物",
    "words": [
      {"en": "lighthouse", "zh": "燈塔", "emoji": "🗼", "sentence": "The lighthouse is tall.", "phonics": "l-igh-t-h-ou-se"},
      {"en": "harbor", "zh": "港口", "emoji": "⚓", "sentence": "Ships are in the harbor.", "phonics": "h-ar-b-or"},
      {"en": "tide", "zh": "潮水", "emoji": "🌊", "sentence": "The tide is high.", "phonics": "t-i-de"},
      {"en": "treasure", "zh": "寶藏", "emoji": "💰", "sentence": "We look for treasure.", "phonics": "tr-ea-s-ure"},
      {"en": "pirate", "zh": "海盜", "emoji": "🏴‍☠️", "sentence": "The pirate has a ship.", "phonics": "p-i-r-a-te"}
    ]
  },
  {
    "category": "森林與露營", "page": 1, "title": "露營用品",
    "words": [
      {"en": "tent", "zh": "帳篷", "emoji": "⛺", "sentence": "We sleep in a tent.", "phonics": "t-e-n-t"},
      {"en": "sleeping bag", "zh": "睡袋", "emoji": "🛌", "sentence": "This is my sleeping bag.", "phonics": "s-l-ee-p-i-ng b-a-g"},
      {"en": "flashlight", "zh": "手電筒", "emoji": "🔦", "sentence": "Turn on the flashlight.", "phonics": "f-l-a-sh-l-igh-t"},
      {"en": "compass", "zh": "指南針", "emoji": "🧭", "sentence": "I have a compass.", "phonics": "c-o-m-p-a-ss"},
      {"en": "backpack", "zh": "背包", "emoji": "🎒", "sentence": "My backpack is full.", "phonics": "b-a-ck-p-a-ck"}
    ]
  },
  {
    "category": "森林與露營", "page": 2, "title": "營火",
    "words": [
      {"en": "campfire", "zh": "營火", "emoji": "🔥", "sentence": "We sit by the campfire.", "phonics": "c-a-m-p-f-ire"},
      {"en": "wood", "zh": "木頭", "emoji": "🪵", "sentence": "We need wood.", "phonics": "w-oo-d"},
      {"en": "rope", "zh": "繩子", "emoji": "🪢", "sentence": "I tie a rope.", "phonics": "r-o-pe"},
      {"en": "marshmallow", "zh": "棉花糖", "emoji": "🍡", "sentence": "I toast a marshmallow.", "phonics": "m-ar-sh-m-a-ll-ow"},
      {"en": "camp", "zh": "露營地", "emoji": "🏕️", "sentence": "I love to camp.", "phonics": "c-a-m-p"}
    ]
  },
  {
    "category": "森林與露營", "page": 3, "title": "森林動物",
    "words": [
      {"en": "deer", "zh": "鹿", "emoji": "🦌", "sentence": "I see a deer.", "phonics": "d-eer"},
      {"en": "fox", "zh": "狐狸", "emoji": "🦊", "sentence": "The fox is smart.", "phonics": "f-o-x"},
      {"en": "squirrel", "zh": "松鼠", "emoji": "🐿️", "sentence": "The squirrel likes nuts.", "phonics": "s-qu-i-rr-e-l"},
      {"en": "hedgehog", "zh": "刺蝟", "emoji": "🦔", "sentence": "The hedgehog is small.", "phonics": "h-e-dge-h-o-g"},
      {"en": "wolf", "zh": "狼", "emoji": "🐺", "sentence": "The wolf can howl.", "phonics": "w-o-l-f"}
    ]
  },
  {
    "category": "森林與露營", "page": 4, "title": "森林小生物",
    "words": [
      {"en": "frog", "zh": "青蛙", "emoji": "🐸", "sentence": "The frog can hop.", "phonics": "fr-o-g"},
      {"en": "snail", "zh": "蝸牛", "emoji": "🐌", "sentence": "The snail is slow.", "phonics": "s-n-ai-l"},
      {"en": "spider", "zh": "蜘蛛", "emoji": "🕷️", "sentence": "The spider has eight legs.", "phonics": "s-p-i-d-er"},
      {"en": "snake", "zh": "蛇", "emoji": "🐍", "sentence": "The snake is long.", "phonics": "s-n-a-ke"},
      {"en": "ladybug", "zh": "瓢蟲", "emoji": "🐞", "sentence": "The ladybug is red.", "phonics": "l-a-d-y-b-u-g"}
    ]
  },
  {
    "category": "森林與露營", "page": 5, "title": "健行",
    "words": [
      {"en": "forest", "zh": "森林", "emoji": "🌲", "sentence": "The forest is green.", "phonics": "f-or-e-s-t"},
      {"en": "trail", "zh": "步道", "emoji": "🥾", "sentence": "We walk on the trail.", "phonics": "tr-ai-l"},
      {"en": "pine cone", "zh": "松果", "emoji": "🌰", "sentence": "I find a pine cone.", "phonics": "p-i-ne c-o-ne"},
      {"en": "binoculars", "zh": "雙筒望遠鏡", "emoji": "🔭", "sentence": "I look with binoculars.", "phonics": "b-i-n-o-c-u-l-ar-s"},
      {"en": "picnic", "zh": "野餐", "emoji": "🧺", "sentence": "We have a picnic.", "phonics": "p-i-c-n-i-c"}
    ]
  },
  {
    "category": "醫院與健康", "page": 1, "title": "生病",
    "words": [
      {"en": "sick", "zh": "生病的", "emoji": "🤒", "sentence": "I am sick.", "phonics": "s-i-ck"},
      {"en": "cough", "zh": "咳嗽", "emoji": "😷", "sentence": "I have a cough.", "phonics": "c-ou-gh"},
      {"en": "fever", "zh": "發燒", "emoji": "🌡️", "sentence": "He has a fever.", "phonics": "f-e-v-er"},
      {"en": "sneeze", "zh": "打噴嚏", "emoji": "🤧", "sentence": "I sneeze a lot.", "phonics": "s-n-ee-ze"},
      {"en": "hurt", "zh": "疼痛", "emoji": "🤕", "sentence": "Does it hurt?", "phonics": "h-ur-t"}
    ]
  },
  {
    "category": "醫院與健康", "page": 2, "title": "看醫生",
    "words": [
      {"en": "medicine", "zh": "藥", "emoji": "💊", "sentence": "Take your medicine.", "phonics": "m-e-d-i-c-i-ne"},
      {"en": "shot", "zh": "打針", "emoji": "💉", "sentence": "The shot is quick.", "phonics": "sh-o-t"},
      {"en": "bandage", "zh": "繃帶", "emoji": "🩹", "sentence": "I need a bandage.", "phonics": "b-a-n-d-a-ge"},
      {"en": "stethoscope", "zh": "聽診器", "emoji": "🩺", "sentence": "The doctor uses a stethoscope.", "phonics": "s-t-e-th-o-s-c-o-pe"},
      {"en": "X-ray", "zh": "X 光", "emoji": "🩻", "sentence": "This is an X-ray.", "phonics": "X-r-ay"}
    ]
  },
  {
    "category": "醫院與健康", "page": 3, "title": "醫院裡",
    "words": [
      {"en": "patient", "zh": "病人", "emoji": "🛌", "sentence": "The patient is resting.", "phonics": "p-a-tient"},
      {"en": "dentist", "zh": "牙醫", "emoji": "🦷", "sentence": "I see the dentist.", "phonics": "d-e-n-t-i-s-t"},
      {"en": "wheelchair", "zh": "輪椅", "emoji": "🦽", "sentence": "He uses a wheelchair.", "phonics": "wh-ee-l-ch-air"},
      {"en": "crutch", "zh": "拐杖", "emoji": "🩼", "sentence": "She uses a crutch.", "phonics": "cr-u-tch"},
      {"en": "clinic", "zh": "診所", "emoji": "🏥", "sentence": "We go to the clinic.", "phonics": "c-l-i-n-i-c"}
    ]
  },
  {
    "category": "醫院與健康", "page": 4, "title": "保持健康",
    "words": [
      {"en": "exercise", "zh": "運動", "emoji": "🤸", "sentence": "I exercise every day.", "phonics": "e-x-er-c-i-se"},
      {"en": "rest", "zh": "休息", "emoji": "😴", "sentence": "Get some rest.", "phonics": "r-e-s-t"},
      {"en": "fruit", "zh": "水果", "emoji": "🍎", "sentence": "Eat more fruit.", "phonics": "fr-ui-t"},
      {"en": "vegetable", "zh": "蔬菜", "emoji": "🥦", "sentence": "Vegetables are good.", "phonics": "v-e-ge-t-a-b-le"},
      {"en": "healthy", "zh": "健康的", "emoji": "💪", "sentence": "I am healthy.", "phonics": "h-ea-l-th-y"}
    ]
  },
  {
    "category": "醫院與健康", "page": 5, "title": "清潔衛生",
    "words": [
      {"en": "brush", "zh": "刷", "emoji": "🪥", "sentence": "Brush your teeth.", "phonics": "br-u-sh"},
      {"en": "wash hands", "zh": "洗手", "emoji": "🧼", "sentence": "Wash hands before you eat.", "phonics": "w-a-sh h-a-n-d-s"},
      {"en": "bath", "zh": "洗澡", "emoji": "🛁", "sentence": "I take a bath.", "phonics": "b-a-th"},
      {"en": "tissue", "zh": "衛生紙", "emoji": "🧻", "sentence": "I need a tissue.", "phonics": "t-i-ss-ue"},
      {"en": "germ", "zh": "細菌", "emoji": "🦠", "sentence": "Germs are very small.", "phonics": "g-er-m"}
    ]
  },
  {
    "category": "購物與錢", "page": 1, "title": "錢",
    "words": [
      {"en": "money", "zh": "錢", "emoji": "💰", "sentence": "I save money.", "phonics": "m-o-n-ey"},
      {"en": "coin", "zh": "硬幣", "emoji": "🪙", "sentence": "I have a coin.", "phonics": "c-oi-n"},
      {"en": "bill", "zh": "紙鈔", "emoji": "💵", "sentence": "This is a bill.", "phonics": "b-i-ll"},
      {"en": "wallet", "zh": "皮夾", "emoji": "👛", "sentence": "Dad has a wallet.", "phonics": "w-a-ll-e-t"},
      {"en": "piggy bank", "zh": "撲滿", "emoji": "🐷", "sentence": "This is my piggy bank.", "phonics": "p-i-gg-y b-a-n-k"}
    ]
  },
  {
    "category": "購物與錢", "page": 2, "title": "購物",
    "words": [
      {"en": "buy", "zh": "買", "emoji": "🛍️", "sentence": "I want to buy it.", "phonics": "b-uy"},
      {"en": "sell", "zh": "賣", "emoji": "🏪", "sentence": "They sell fruit.", "phonics": "s-e-ll"},
      {"en": "pay", "zh": "付錢", "emoji": "💳", "sentence": "I pay at the counter.", "phonics": "p-ay"},
      {"en": "cart", "zh": "購物車", "emoji": "🛒", "sentence": "Push the cart.", "phonics": "c-ar-t"},
      {"en": "basket", "zh": "籃子", "emoji": "🧺", "sentence": "The basket is full.", "phonics": "b-a-s-k-e-t"}
    ]
  },
  {
    "category": "購物與錢", "page": 3, "title": "價格",
    "words": [
      {"en": "price", "zh": "價格", "emoji": "🏷️", "sentence": "What is the price?", "phonics": "pr-i-ce"},
      {"en": "cheap", "zh": "便宜的", "emoji": "👍", "sentence": "This one is cheap.", "phonics": "ch-ea-p"},
      {"en": "expensive", "zh": "昂貴的", "emoji": "💎", "sentence": "It is expensive.", "phonics": "e-x-p-e-n-s-i-ve"},
      {"en": "free", "zh": "免費的", "emoji": "🆓", "sentence": "The balloon is free.", "phonics": "fr-ee"},
      {"en": "sale", "zh": "特價", "emoji": "🔖", "sentence": "The shoes are on sale.", "phonics": "s-a-le"}
    ]
  },
  {
    "category": "購物與錢", "page": 4, "title": "結帳",
    "words": [
      {"en": "receipt", "zh": "收據", "emoji": "🧾", "sentence": "Keep the receipt.", "phonics": "r-e-c-ei-p-t"},
      {"en": "cashier", "zh": "收銀員", "emoji": "🧑‍💼", "sentence": "The cashier is kind.", "phonics": "c-a-sh-ie-r"},
      {"en": "change", "zh": "找零", "emoji": "💱", "sentence": "Here is your change.", "phonics": "ch-a-n-ge"},
      {"en": "count", "zh": "數", "emoji": "🔢", "sentence": "I count the coins.", "phonics": "c-ou-n-t"},
      {"en": "list", "zh": "清單", "emoji": "📋", "sentence": "Make a shopping list.", "phonics": "l-i-s-t"}
    ]
  },
  {
    "category": "購物與錢", "page": 5, "title": "店裡",
    "words": [
      {"en": "gift", "zh": "禮品", "emoji": "🎁", "sentence": "I buy a gift.", "phonics": "g-i-f-t"},
      {"en": "snack", "zh": "點心", "emoji": "🍿", "sentence": "I want a snack.", "phonics": "s-n-a-ck"},
      {"en": "size", "zh": "尺寸", "emoji": "📐", "sentence": "What size is it?", "phonics": "s-i-ze"},
      {"en": "open sign", "zh": "營業中", "emoji": "🔓", "sentence": "Look at the open sign.", "phonics": "o-p-e-n s-ign"},
      {"en": "closed", "zh": "打烊了", "emoji": "🔒", "sentence": "The shop is closed.", "phonics": "c-l-o-s-ed"}
    ]
  },
  {
    "category": "問候與禮貌用語", "page": 1, "title": "打招呼",
    "words": [
      {"en": "hello", "zh": "你好", "emoji": "👋", "sentence": "Hello, my friend.", "phonics": "h-e-ll-o"},
      {"en": "hi", "zh": "嗨", "emoji": "🙋", "sentence": "Hi, how are you?", "phonics": "h-i"},
      {"en": "goodbye", "zh": "再見", "emoji": "🚪", "sentence": "Goodbye, see you.", "phonics": "g-oo-d-b-ye"},
      {"en": "good morning", "zh": "早安", "emoji": "🌅", "sentence": "Good morning, Mom.", "phonics": "g-oo-d m-or-n-i-ng"},
      {"en": "good night", "zh": "晚安", "emoji": "🌙", "sentence": "Good night, Dad.", "phonics": "g-oo-d n-igh-t"}
    ]
  },
  {
    "category": "問候與禮貌用語", "page": 2, "title": "禮貌",
    "words": [
      {"en": "please", "zh": "請", "emoji": "🙏", "sentence": "Water, please.", "phonics": "p-l-ea-se"},
      {"en": "thank you", "zh": "謝謝你", "emoji": "💐", "sentence": "Thank you very much.", "phonics": "th-a-n-k y-ou"},
      {"en": "sorry", "zh": "對不起", "emoji": "🙇", "sentence": "I am sorry.", "phonics": "s-o-rr-y"},
      {"en": "excuse me", "zh": "不好意思", "emoji": "🙋", "sentence": "Excuse me, may I pass?", "phonics": "e-x-c-u-se m-e"},
      {"en": "you're welcome", "zh": "不客氣", "emoji": "🤗", "sentence": "You're welcome, my friend.", "phonics": "y-ou-re w-e-l-c-o-me"}
    ]
  },
  {
    "category": "問候與禮貌用語", "page": 3, "title": "問答",
    "words": [
      {"en": "yes", "zh": "是", "emoji": "✅", "sentence": "Yes, I do.", "phonics": "y-e-s"},
      {"en": "no", "zh": "不是", "emoji": "❌", "sentence": "No, thank you.", "phonics": "n-o"},
      {"en": "okay", "zh": "好的", "emoji": "👌", "sentence": "Okay, let's go.", "phonics": "o-k-ay"},
      {"en": "how are you", "zh": "你好嗎", "emoji": "😊", "sentence": "Hello, how are you?", "phonics": "h-ow ar-e y-ou"},
      {"en": "I'm fine", "zh": "我很好", "emoji": "👍", "sentence": "I'm fine, thank you.", "phonics": "I-m f-i-ne"}
    ]
  },
  {
    "category": "問候與禮貌用語", "page": 4, "title": "認識朋友",
    "words": [
      {"en": "my name is", "zh": "我的名字是", "emoji": "📛", "sentence": "Hello, my name is Amy.", "phonics": "m-y n-a-me i-s"},
      {"en": "nice to meet you", "zh": "很高興認識你", "emoji": "🤝", "sentence": "Hi, nice to meet you.", "phonics": "n-i-ce t-o m-ee-t y-ou"},
      {"en": "see you", "zh": "待會見", "emoji": "👀", "sentence": "See you tomorrow.", "phonics": "s-ee y-ou"},
      {"en": "let's play", "zh": "一起玩", "emoji": "🤸", "sentence": "Let's play together.", "phonics": "l-e-t-s p-l-ay"},
      {"en": "good job", "zh": "做得好", "emoji": "🌟", "sentence": "Good job, everyone!", "phonics": "g-oo-d j-o-b"}
    ]
  },
  {
    "category": "問候與禮貌用語", "page": 5, "title": "祝福與關心",
    "words": [
      {"en": "have fun", "zh": "玩得開心", "emoji": "🎈", "sentence": "Have fun at school.", "phonics": "h-a-ve f-u-n"},
      {"en": "good luck", "zh": "祝好運", "emoji": "🍀", "sentence": "Good luck to you.", "phonics": "g-oo-d l-u-ck"},
      {"en": "well done", "zh": "很棒", "emoji": "👏", "sentence": "Well done, Tom!", "phonics": "w-e-ll d-o-ne"},
      {"en": "take care", "zh": "保重", "emoji": "💖", "sentence": "Take care, Grandma.", "phonics": "t-a-ke c-are"},
      {"en": "I love you", "zh": "我愛你", "emoji": "❤️", "sentence": "Mom, I love you.", "phonics": "I l-o-ve y-ou"}
    ]
  },
  {
    "category": "綜合複習", "page": 1, "title": "闖關一",
    "words": [
      {"en": "dog", "zh": "狗", "emoji": "🐶", "sentence": "I see a dog.", "phonics": "d-o-g"},
      {"en": "car", "zh": "汽車", "emoji": "🚗", "sentence": "I see a car.", "phonics": "c-ar"},
      {"en": "apple", "zh": "蘋果", "emoji": "🍎", "sentence": "I like apples.", "phonics": "a-pp-le"},
      {"en": "hand", "zh": "手", "emoji": "✋", "sentence": "Wash your hand.", "phonics": "h-a-n-d"},
      {"en": "red", "zh": "紅色", "emoji": "🔴", "sentence": "It is red.", "phonics": "r-e-d"}
    ]
  },
  {
    "category": "綜合複習", "page": 2, "title": "闖關二",
    "words": [
      {"en": "three", "zh": "三", "emoji": "3", "sentence": "I see three cats.", "phonics": "th-r-ee"},
      {"en": "mother", "zh": "媽媽", "emoji": "👩", "sentence": "She is my mother.", "phonics": "m-o-th-er"},
      {"en": "book", "zh": "書", "emoji": "📖", "sentence": "This is my book.", "phonics": "b-oo-k"},
      {"en": "bed", "zh": "床", "emoji": "🛏️", "sentence": "This is my bed.", "phonics": "b-e-d"},
      {"en": "shoes", "zh": "鞋子", "emoji": "👟", "sentence": "Put on your shoes.", "phonics": "sh-oe-s"}
    ]
  },
  {
    "category": "綜合複習", "page": 3, "title": "闖關三",
    "words": [
      {"en": "tree", "zh": "樹", "emoji": "🌳", "sentence": "The tree is tall.", "phonics": "tr-ee"},
      {"en": "soccer", "zh": "足球", "emoji": "⚽", "sentence": "I play soccer.", "phonics": "s-o-cc-er"},
      {"en": "doctor", "zh": "醫生", "emoji": "🧑‍⚕️", "sentence": "She is a doctor.", "phonics": "d-o-c-t-or"},
      {"en": "park", "zh": "公園", "emoji": "🏞️", "sentence": "I play in the park.", "phonics": "p-ar-k"},
      {"en": "run", "zh": "跑", "emoji": "🏃", "sentence": "I can run.", "phonics": "r-u-n"}
    ]
  },
  {
    "category": "綜合複習", "page": 4, "title": "闖關四",
    "words": [
      {"en": "happy", "zh": "開心的", "emoji": "😊", "sentence": "I am happy.", "phonics": "h-a-pp-y"},
      {"en": "up", "zh": "上", "emoji": "⬆️", "sentence": "Look up.", "phonics": "u-p"},
      {"en": "birthday", "zh": "生日", "emoji": "🎂", "sentence": "Happy birthday!", "phonics": "b-ir-th-d-ay"},
      {"en": "piano", "zh": "鋼琴", "emoji": "🎹", "sentence": "I play the piano.", "phonics": "p-i-a-n-o"},
      {"en": "kite", "zh": "風箏", "emoji": "🪁", "sentence": "I fly a kite.", "phonics": "k-i-te"}
    ]
  },
  {
    "category": "綜合複習", "page": 5, "title": "闖關五",
    "words": [
      {"en": "spoon", "zh": "湯匙", "emoji": "🥄", "sentence": "I use a spoon.", "phonics": "s-p-oo-n"},
      {"en": "tent", "zh": "帳篷", "emoji": "⛺", "sentence": "We sleep in a tent.", "phonics": "t-e-n-t"},
      {"en": "rocket", "zh": "火箭", "emoji": "🚀", "sentence": "The rocket goes up.", "phonics": "r-o-ck-e-t"},
      {"en": "money", "zh": "錢", "emoji": "💰", "sentence": "I save money.", "phonics": "m-o-n-ey"},
      {"en": "thank you", "zh": "謝謝你", "emoji": "💐", "sentence": "Thank you very much.", "phonics": "th-a-n-k y-ou"}
    ]
  }
];
