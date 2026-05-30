const LEVELS = [
  {
    id: 1,
    title: "變數",
    subtitle: "幫角色改名字",
    emoji: "🏷️",
    color: "#1D9E75",
    bgColor: "#04342C",
    concept: "變數就係一個有名字的盒子，可以入野。例如：let name = \"小龜\";",
    questions: [
      {
        type: "choice",
        turtle: "你好！我叫小龜 🐢 變數就係幫野野改名！",
        text: "我想幫我的分數改名做 score，要點寫？",
        code: null,
        choices: ["score = 10", "let score = 10", "name score = 10", "score := 10"],
        answer: "let score = 10",
        explanation: "let 係話：「我要建一個新盒子！」然後 score 係盒子的名字，10 係入面的野。"
      },
      {
        type: "choice",
        turtle: "好叻！繼續試吓！",
        text: "我想記住小龜的名字，以下哪個係正確？",
        code: 'let name = ___',
        choices: ['"小龜"', '小龜', '(小龜)', '小龜;'],
        answer: '"小龜"',
        explanation: "文字要用引號 \" \" 包住，電腦先知道係文字而唔係指令。"
      },
      {
        type: "blanks",
        turtle: "你學得好快！試試填空！",
        text: "幫小龜記住佢有幾多隻蘋果（3隻）：",
        code: '___ apples = 3',
        blank: "let",
        choices: ["let", "var", "get", "set"],
        answer: "let",
        explanation: "let 係最新、最好用的方式係 JavaScript 度建立變數！"
      },
      {
        type: "choice",
        turtle: "你知咩係變數了！",
        text: "如果我想之後改變 score 的值，用咩字？",
        code: 'let score = 10;\n___ = 20;',
        choices: ["score", "let score", "new score", "change score"],
        answer: "score",
        explanation: "建完之後想改，直接用名字就得，唔需要再寫 let！"
      },
      {
        type: "choice",
        turtle: "最後一題！你掂架！",
        text: "以下哪個變數名係對的？",
        code: null,
        choices: ["my score", "myScore", "my-score", "1score"],
        answer: "myScore",
        explanation: "變數名唔可以有空格同埋唔可以數字開頭。兩隻字接埋寫，後面個字大楷，叫做駝峰式！🐫"
      }
    ]
  },
  {
    id: 2,
    title: "顏色",
    subtitle: "塗色畫作",
    emoji: "🎨",
    color: "#D4537E",
    bgColor: "#4B1528",
    concept: "CSS 用 color 同 background 改顏色。可以用名字（red）或者代碼（#FF0000）！",
    questions: [
      {
        type: "choice",
        turtle: "今次學畫畫！CSS 可以改顏色 🎨",
        text: "點樣令文字變成紅色？",
        code: 'p {\n  ___ : red;\n}',
        choices: ["color", "text", "paint", "background"],
        answer: "color",
        explanation: "color 係改文字顏色！background 係改背景顏色，唔同架！"
      },
      {
        type: "choice",
        turtle: "叻女/叻仔！試多個！",
        text: "我想令整個背景變藍色，應該用？",
        code: 'body {\n  ___ : blue;\n}',
        choices: ["background-color", "color", "bg", "fill"],
        answer: "background-color",
        explanation: "background-color 係改背景！記憶方法：background = 背景。"
      },
      {
        type: "blanks",
        turtle: "顏色代碼係 # 開頭，好似密碼！",
        text: "紅色的顏色代碼係 #FF0000，綠色呢？",
        code: "color: ___",
        blank: "#00FF00",
        choices: ["#00FF00", "#FF0000", "#0000FF", "#FFFFFF"],
        answer: "#00FF00",
        explanation: "#FF0000 係紅，#00FF00 係綠，#0000FF 係藍。3組數字代表 紅、綠、藍 的光！"
      },
      {
        type: "choice",
        turtle: "你識色碼了！",
        text: "#FFFFFF 係咩顏色？",
        code: null,
        choices: ["白色", "黑色", "灰色", "透明"],
        answer: "白色",
        explanation: "全部 F 就係最亮，三色光全開 = 白色！全部 0 (#000000) 就係黑色。"
      },
      {
        type: "choice",
        turtle: "最後一題！",
        text: "點樣令字體大細變成 24px？",
        code: 'h1 {\n  ___ : 24px;\n}',
        choices: ["font-size", "text-size", "size", "font"],
        answer: "font-size",
        explanation: "font-size 係字體大小！px 係像素，數字越大字越大。"
      }
    ]
  },
  {
    id: 3,
    title: "Loop 循環",
    subtitle: "龜龜行路",
    emoji: "🔄",
    color: "#7F77DD",
    bgColor: "#26215C",
    concept: "Loop 係叫電腦重複做同一件事。for loop 就係：「由0數到某個數字，每次做一件事」。",
    questions: [
      {
        type: "choice",
        turtle: "Loop 係叫我行好多步！🚶 試試！",
        text: "叫小龜行 5 步，空格應填咩？",
        code: 'for (let i = 0; i < ___; i++) {\n  turtle.move(1);\n}',
        choices: ["5", "1", "0", "10"],
        answer: "5",
        explanation: "i < 5 即係 i 係 0,1,2,3,4，一共5次！所以龜龜行5步。"
      },
      {
        type: "choice",
        turtle: "明！繼續！",
        text: "i++ 係咩意思？",
        code: 'for (let i = 0; i < 3; i++) {\n  // i++ 係做咩？\n}',
        choices: ["i 加 1", "i 加 2", "i 變成0", "i 乘以2"],
        answer: "i 加 1",
        explanation: "++ 係加1的快捷寫法！i++ 即係 i = i + 1。每轉loop，i就大1。"
      },
      {
        type: "blanks",
        turtle: "你掌握 loop 的節奏！",
        text: "叫小龜說「你好」3次，填入正確的 loop：",
        code: 'for (let i = 0; i < 3; ___) {\n  console.log("你好");\n}',
        blank: "i++",
        choices: ["i++", "i--", "i+2", "i=0"],
        answer: "i++",
        explanation: "i++ 叫 loop 每次進行之後數多1，唔係的話 i 永遠係0，loop 唔停！"
      },
      {
        type: "choice",
        turtle: "差一點！加油！",
        text: "以下 loop 會執行幾多次？",
        code: 'for (let i = 0; i < 4; i++) {\n  turtle.jump();\n}',
        choices: ["4次", "3次", "5次", "無限次"],
        answer: "4次",
        explanation: "i 係 0、1、2、3，當 i = 4 停止，所以係4次！記住：從0開始數！"
      },
      {
        type: "choice",
        turtle: "最後一題！你係 Loop 大師！",
        text: "我想印出 1 到 5，以下哪個 loop 係對的？",
        code: null,
        choices: [
          "for (let i=1; i<=5; i++)",
          "for (let i=0; i<5; i++)",
          "for (let i=1; i<5; i++)",
          "for (let i=0; i<=5; i++)"
        ],
        answer: "for (let i=1; i<=5; i++)",
        explanation: "從1開始（i=1），去到5（i<=5），所以係 1,2,3,4,5 共5個！"
      }
    ]
  },
  {
    id: 4,
    title: "If / Else",
    subtitle: "迷宮大判決",
    emoji: "🔀",
    color: "#BA7517",
    bgColor: "#412402",
    concept: "If/Else 係話：「如果（條件成立）就做A，否則就做B」。電腦靠佢做判斷！",
    questions: [
      {
        type: "choice",
        turtle: "If/Else 係判斷！有路就行！",
        text: "如果 score 大過 10，就印出「你贏！」，填咩？",
        code: '___ (score > 10) {\n  console.log("你贏！");\n}',
        choices: ["if", "when", "check", "case"],
        answer: "if",
        explanation: "if 係「如果」！括號入面係條件，大括號入面係「如果成立」執行的代碼。"
      },
      {
        type: "choice",
        turtle: "掌握 if 了！加埋 else！",
        text: "「否則」點寫？",
        code: 'if (hp > 0) {\n  console.log("繼續打！");\n} ___ {\n  console.log("遊戲結束！");\n}',
        choices: ["else", "or", "otherwise", "other"],
        answer: "else",
        explanation: "else 係「否則」！當 if 的條件不成立，就執行 else 入面的代碼。"
      },
      {
        type: "blanks",
        turtle: "你識 if/else 了！",
        text: "大於係 >，小於係 <，等於係？",
        code: 'if (score ___ 100) {\n  console.log("滿分！");\n}',
        blank: "===",
        choices: ["===", "=", "==", "!="],
        answer: "===",
        explanation: "=== 係比較「係唔係相等」。= 係賦值（入野落盒子），唔同架！"
      },
      {
        type: "choice",
        turtle: "識分 = 同 === 係高手！",
        text: "以下代碼點解唔對？",
        code: 'if (name = "小龜") {\n  turtle.dance();\n}',
        choices: ["應該用 === 唔係 =", "name 要用引號", "dance() 拼錯", "括號多咗"],
        answer: "應該用 === 唔係 =",
        explanation: "if 入面係比較，要用 ===！用 = 係將「小龜」放入 name，唔係比較！"
      },
      {
        type: "choice",
        turtle: "最後一題！你識 if/else 喇！",
        text: "以下代碼，如果 age = 8，會印出咩？",
        code: 'if (age >= 10) {\n  console.log("大朋友");\n} else {\n  console.log("細朋友");\n}',
        choices: ["細朋友", "大朋友", "兩個都印", "甚麼都唔印"],
        answer: "細朋友",
        explanation: "8 >= 10 係假，所以去 else，印出「細朋友」！>= 係「大於或等於」。"
      }
    ]
  },
  {
    id: 5,
    title: "Function",
    subtitle: "教龜龜新技能",
    emoji: "⚡",
    color: "#D85A30",
    bgColor: "#4A1B0C",
    concept: "Function 係一組有名字的代碼，可以重複用。就係教龜龜一個新技能！",
    questions: [
      {
        type: "choice",
        turtle: "Function 係我的新技能！教我！",
        text: "點樣定義一個叫 dance 的 function？",
        code: '___ dance() {\n  turtle.spin();\n  turtle.jump();\n}',
        choices: ["function", "def", "make", "create"],
        answer: "function",
        explanation: "function 係關鍵字，後面係名字，大括號入面係要做的野！"
      },
      {
        type: "choice",
        turtle: "定義完要叫佢做野！",
        text: "點樣叫 dance 這個 function 執行？",
        code: 'function dance() {\n  turtle.spin();\n}\n\n// 點樣叫佢做？',
        choices: ["dance()", "run dance", "do dance", "dance!"],
        answer: "dance()",
        explanation: "名字加括號！() 係「執行」的符號，叫 dance function 跑起來！"
      },
      {
        type: "blanks",
        turtle: "Function 可以接收輸入！",
        text: "幫 greet function 加個參數（parameter）叫 name：",
        code: "function greet(___) {\n  console.log(\"你好，\" + name);\n}",
        blank: "name",
        choices: ["name", "\"name\"", "let name", "input"],
        answer: "name",
        explanation: "括號入面係 parameter，係 function 接收外面傳入的資料！"
      },
      {
        type: "choice",
        turtle: "Function 可以計算同傳回答案！",
        text: "點樣叫 function 傳回一個結果？",
        code: 'function add(a, b) {\n  ___ a + b;\n}',
        choices: ["return", "give", "output", "send"],
        answer: "return",
        explanation: "return 係「傳回」！function 計完之後用 return 傳答案出去。"
      },
      {
        type: "choice",
        turtle: "最後一題！你係 Function 大師！",
        text: "以下代碼，add(3, 4) 的結果係？",
        code: 'function add(a, b) {\n  return a + b;\n}\nadd(3, 4);',
        choices: ["7", "34", "3", "4"],
        answer: "7",
        explanation: "a=3, b=4，return 3+4 = 7！Function 就係一部計算機！"
      }
    ]
  },
  {
    id: 6,
    title: "Array 陣列",
    subtitle: "食物清單",
    emoji: "📋",
    color: "#1D9E75",
    bgColor: "#04342C",
    concept: "Array 係一個可以放好多野的清單！用方括號 [] 表示，每個野用逗號分開。",
    questions: [
      {
        type: "choice",
        turtle: "Array 係我的購物清單！",
        text: "點樣建立一個有蘋果、香蕉、橙的清單？",
        code: 'let fruits = ___',
        choices: ['["蘋果", "香蕉", "橙"]', '("蘋果", "香蕉", "橙")', '{蘋果, 香蕉, 橙}', '"蘋果, 香蕉, 橙"'],
        answer: '["蘋果", "香蕉", "橙"]',
        explanation: "Array 用方括號 []，每個項目用逗號分開！"
      },
      {
        type: "choice",
        turtle: "點樣攞 Array 入面的野？",
        text: "攞 fruits 第一個項目（蘋果），點寫？",
        code: 'let fruits = ["蘋果", "香蕉", "橙"];\nconsole.log(fruits[___]);',
        choices: ["0", "1", "first", "蘋果"],
        answer: "0",
        explanation: "Array 由 0 開始數！fruits[0] 係第一個，fruits[1] 係第二個，以此類推！"
      },
      {
        type: "blanks",
        turtle: "Array 有個 length 屬性！",
        text: "睇睇 fruits 有幾多個項目：",
        code: 'let fruits = ["蘋果", "香蕉", "橙"];\nconsole.log(fruits.___);',
        blank: "length",
        choices: ["length", "size", "count", "total"],
        answer: "length",
        explanation: ".length 會告訴你 Array 有幾多個項目！fruits.length 係 3。"
      },
      {
        type: "choice",
        turtle: "加野落 Array！",
        text: "加「葡萄」落 fruits 清單末尾，點寫？",
        code: 'let fruits = ["蘋果", "香蕉"];\nfruits.___("葡萄");',
        choices: ["push", "add", "append", "insert"],
        answer: "push",
        explanation: ".push() 係加野落 Array 末尾！係 JavaScript 最常用的 Array 方法！"
      },
      {
        type: "choice",
        turtle: "最後一題！Array 達人！",
        text: "以下代碼印出咩？",
        code: 'let nums = [10, 20, 30];\nconsole.log(nums[1]);',
        choices: ["20", "10", "30", "1"],
        answer: "20",
        explanation: "nums[0]=10, nums[1]=20, nums[2]=30。從0開始數，[1] 係第二個，係20！"
      }
    ]
  }
];
