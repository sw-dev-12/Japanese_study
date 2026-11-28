const kanaRows = [
    ["あ", "い", "う", "え", "お"],
    ["か", "き", "く", "け", "こ"],
    ["さ", "し", "す", "せ", "そ"],
    ["た", "ち", "つ", "て", "と"],
    ["な", "に", "ぬ", "ね", "の"],
    ["は", "ひ", "ふ", "へ", "ほ"],
    ["ま", "み", "む", "め", "も"],
    ["や", "", "ゆ", "", "よ"],
    ["ら", "り", "る", "れ", "ろ"],
    ["わ", "", "", "", "を"],
    ["ん", "", "", "", ""]
  ];
  
  const katakanaRows = [
    ["ア", "イ", "ウ", "エ", "オ"],
    ["カ", "キ", "ク", "ケ", "コ"],
    ["サ", "シ", "ス", "セ", "ソ"],
    ["タ", "チ", "ツ", "テ", "ト"],
    ["ナ", "ニ", "ヌ", "ネ", "ノ"],
    ["ハ", "ヒ", "フ", "ヘ", "ホ"],
    ["マ", "ミ", "ム", "メ", "モ"],
    ["ヤ", "", "ユ", "", "ヨ"],
    ["ラ", "リ", "ル", "レ", "ロ"],
    ["ワ", "", "", "", "ヲ"],
    ["ン", "", "", "", ""]
  ];
  
  const kanjiReadings = {
    N5: {
      "一": ["ひと(つ)", "いち・いつ"], "二": ["ふた(つ)", "に"], "三": ["みっ(つ)", "さん"],
      "四": ["よん・よ(つ)", "し"], "五": ["いつ(つ)", "ご"], "六": ["むっ(つ)", "ろく"],
      "七": ["なな(つ)", "しち"], "八": ["やっ(つ)・よう", "はち"], "九": ["ここの(つ)", "きゅう・く"],
      "十": ["とお", "じゅう"], "百": ["—", "ひゃく"], "千": ["ち", "せん"],
      "日": ["ひ・か", "にち・じつ"], "月": ["つき", "げつ・がつ"], "火": ["ひ", "か"],
      "水": ["みず", "すい"], "木": ["き", "もく"], "金": ["かね", "きん"], "土": ["つち", "ど"],
      "年": ["とし", "ねん"], "週": ["—", "しゅう"], "今": ["いま", "こん"], "曜": ["—", "よう"],
      "時": ["とき", "じ"], "分": ["わ(ける)", "ふん・ぷん・ぶん"], "午": ["—", "ご"],
      "前": ["まえ", "ぜん"], "人": ["ひと", "じん・にん"], "子": ["こ", "し"],
      "女": ["おんな", "じょ"], "男": ["おとこ", "だん"], "父": ["ちち", "ふ・とう"],
      "母": ["はは", "ぼ・かあ"], "友": ["とも", "ゆう"], "名": ["な", "めい・みょう"],
      "家": ["いえ・うち", "か・け"], "大": ["おお(きい)", "だい・たい"], "小": ["ちい(さい)・こ", "しょう"],
      "山": ["やま", "さん"], "川": ["かわ", "せん"], "田": ["た", "でん"], "天": ["—", "てん"],
      "気": ["—", "き・け"], "学": ["まな(ぶ)", "がく"], "校": ["—", "こう"],
      "生": ["い(きる)・う(まれる)・なま", "せい・しょう"], "先": ["さき", "せん"],
      "中": ["なか", "ちゅう・じゅう"], "国": ["くに", "こく"], "行": ["い(く)・ゆ(く)", "こう・ぎょう"],
      "来": ["く(る)・き(ます)", "らい"], "見": ["み(る)", "けん"], "食": ["た(べる)", "しょく"],
      "飲": ["の(む)", "いん"], "買": ["か(う)", "ばい"], "読": ["よ(む)", "どく"],
      "書": ["か(く)", "しょ"], "話": ["はな(す)", "わ"], "休": ["やす(む)", "きゅう"]
    },
    N4: {
      "会": ["あ(う)", "かい"], "同": ["おな(じ)", "どう"], "者": ["もの", "しゃ"],
      "方": ["かた", "ほう"], "心": ["こころ", "しん"], "事": ["こと", "じ"],
      "自": ["みずか(ら)", "じ・し"], "社": ["やしろ", "しゃ"], "発": ["—", "はつ・ほつ"],
      "地": ["—", "ち・じ"], "業": ["—", "ぎょう・ごう"], "新": ["あたら(しい)", "しん"]
    },
    N3: {
      "政": ["—", "せい・しょう"], "議": ["—", "ぎ"], "民": ["—", "みん"], "対": ["—", "たい"],
      "市": ["—", "し"], "経": ["へ(る)", "けい・きょう"], "済": ["す(む)", "さい・ざい"],
      "連": ["つら(なる)・つ(れる)", "れん"], "部": ["—", "ぶ"], "合": ["あ(う)", "ごう・がっ"],
      "内": ["うち", "ない"], "定": ["さだ(める)", "てい"]
    },
    N2: {
      "構": ["かま(う)", "こう"], "論": ["—", "ろん"], "能": ["—", "のう"], "確": ["たし(か)", "かく"],
      "統": ["す(べる)", "とう"], "断": ["ことわ(る)", "だん"], "境": ["さかい", "きょう"],
      "資": ["—", "し"], "減": ["へ(る)", "げん"], "税": ["—", "ぜい"], "価": ["あたい", "か"],
      "効": ["き(く)", "こう"]
    },
    N1: {
      "措": ["—", "そ"], "促": ["うなが(す)", "そく"], "損": ["そこ(なう)・そこ(ねる)", "そん"],
      "脅": ["おど(す)・おびや(かす)", "きょう"], "覆": ["おお(う)・くつがえ(す)", "ふく"],
      "譲": ["ゆず(る)", "じょう"], "懸": ["か(ける)", "けん"], "顕": ["あらわ(れる)", "けん"],
      "踏": ["ふ(む)", "とう"], "講": ["—", "こう"], "紛": ["まぎ(れる)", "ふん"],
      "著": ["いちじる(しい)", "ちょ"]
    }
  };
  
  const lessonData = {
    N5: {
      intro: "Begin with kana, then study a focused set of everyday kanji, foundational sentence patterns, and a short self-introduction.",
      kanaNote: "Start with Hiragana only: practice one row each day and learn to read and write its characters before moving to the next row. After you know the full Hiragana chart, start Katakana the same way. Each row follows the vowel order a, i, u, e, o. The basic charts show the 46 core sounds; small ゃ・ゅ・ょ, voiced sounds, and combined sounds come next.",
      calendarNote: "Weekdays combine a nature kanji with 曜日 (ようび). Month names combine a number with 月 (がつ), for example 一月 (いちがつ, January); 週 means week and 年 means year.",
      kanjiTopics: [
        { id: "numbers", title: "Numbers & counting", items: [
          ["一", "いち・ひと", "one", "一つ", "ひとつ", "one thing"],
          ["二", "に・ふた", "two", "二つ", "ふたつ", "two things"],
          ["三", "さん・みっ", "three", "三つ", "みっつ", "three things"],
          ["四", "し・よん", "four", "四月", "しがつ", "April"],
          ["五", "ご・いつ", "five", "五つ", "いつつ", "five things"],
          ["六", "ろく・むっ", "six", "六つ", "むっつ", "six things"],
          ["七", "しち・なな", "seven", "七つ", "ななつ", "seven things"],
          ["八", "はち・やっ", "eight", "八つ", "やっつ", "eight things"],
          ["九", "く・きゅう・ここの", "nine", "九つ", "ここのつ", "nine things"],
          ["十", "じゅう・とお", "ten", "十", "じゅう", "ten"],
          ["百", "ひゃく", "hundred", "三百", "さんびゃく", "three hundred"],
          ["千", "せん", "thousand", "千円", "せんえん", "one thousand yen"]
        ] },
        { id: "calendar", title: "Days, weeks, months & time", note: "Weekdays use a kanji + 曜日 (ようび). Month names use a number + 月 (がつ), such as 一月 (いちがつ, January); 週 means week and 年 means year.", items: [
          ["日", "ひ・にち", "sun; day", "日曜日", "にちようび", "Sunday"],
          ["月", "つき・げつ", "moon; month", "一月", "いちがつ", "January"],
          ["火", "ひ・か", "fire; Tuesday marker", "火曜日", "かようび", "Tuesday"],
          ["水", "みず・すい", "water; Wednesday marker", "水曜日", "すいようび", "Wednesday"],
          ["木", "き・もく", "tree; Thursday marker", "木曜日", "もくようび", "Thursday"],
          ["金", "かね・きん", "money; Friday marker", "金曜日", "きんようび", "Friday"],
          ["土", "つち・ど", "soil; Saturday marker", "土曜日", "どようび", "Saturday"],
          ["年", "とし・ねん", "year", "今年", "ことし", "this year"],
          ["週", "しゅう", "week", "今週", "こんしゅう", "this week"],
          ["今", "いま・こん", "now; this", "今月", "こんげつ", "this month"],
          ["曜", "よう", "weekday marker", "何曜日", "なんようび", "what day of the week"],
          ["時", "とき・じ", "time; hour", "三時", "さんじ", "three o'clock"],
          ["分", "ふん・ぷん・わ", "minute; part", "五分", "ごふん", "five minutes"],
          ["午", "ご", "noon marker", "午後", "ごご", "afternoon"],
          ["前", "まえ・ぜん", "before; front", "午前", "ごぜん", "morning; a.m."]
        ] },
        { id: "people-home", title: "People, family & home", items: [
          ["人", "ひと・じん・にん", "person", "日本人", "にほんじん", "Japanese person"],
          ["子", "こ・し", "child", "子ども", "こども", "child"],
          ["女", "おんな・じょ", "woman; female", "女の人", "おんなのひと", "woman"],
          ["男", "おとこ・だん", "man; male", "男の人", "おとこのひと", "man"],
          ["父", "ちち・とう", "father", "父", "ちち", "my father"],
          ["母", "はは・かあ", "mother", "母", "はは", "my mother"],
          ["友", "とも・ゆう", "friend", "友だち", "ともだち", "friend"],
          ["名", "な・めい", "name", "名前", "なまえ", "name"],
          ["家", "いえ・うち・か", "house; home", "家", "いえ", "house"],
          ["大", "おお・だい", "big; large", "大きい", "おおきい", "big"],
          ["小", "ちい・しょう", "small; little", "小さい", "ちいさい", "small"]
        ] },
        { id: "places-school", title: "Places, nature & school", items: [
          ["山", "やま・さん", "mountain", "火山", "かざん", "volcano"],
          ["川", "かわ・せん", "river", "川", "かわ", "river"],
          ["田", "た・でん", "rice field", "田んぼ", "たんぼ", "rice field"],
          ["天", "てん", "sky; heaven", "天気", "てんき", "weather"],
          ["気", "き", "spirit; feeling", "元気", "げんき", "well; energetic"],
          ["学", "がく・まな", "study; learning", "学校", "がっこう", "school"],
          ["校", "こう", "school", "高校", "こうこう", "high school"],
          ["生", "せい・い", "life; to live", "学生", "がくせい", "student"],
          ["先", "さき・せん", "ahead; previous", "先生", "せんせい", "teacher"],
          ["中", "なか・ちゅう", "inside; middle", "教室の中", "きょうしつのなか", "inside the classroom"],
          ["国", "くに・こく", "country", "外国", "がいこく", "foreign country"]
        ] },
        { id: "everyday-verbs", title: "Everyday actions & verbs", items: [
          ["行", "い・こう", "go", "行きます", "いきます", "go"],
          ["来", "く・らい", "come", "来ます", "きます", "come"],
          ["見", "み・けん", "see; look", "見ます", "みます", "see; watch"],
          ["食", "た・しょく", "eat; food", "食べます", "たべます", "eat"],
          ["飲", "の・いん", "drink", "飲みます", "のみます", "drink"],
          ["買", "か・ばい", "buy", "買います", "かいます", "buy"],
          ["読", "よ・どく", "read", "読みます", "よみます", "read"],
          ["書", "か・しょ", "write", "書きます", "かきます", "write"],
          ["話", "はな・わ", "speak; talk", "話します", "はなします", "speak"],
          ["休", "やす・きゅう", "rest; day off", "休みます", "やすみます", "rest; take a day off"]
        ] }
      ],
      grammar: [
        ["N は N です", "A is B", "Use は to mark the topic; です makes the statement polite.", "わたしは学生です。", "I am a student."],
        ["N は N じゃありません", "A is not B", "じゃありません is the polite negative form of です.", "田中さんは先生じゃありません。", "Mr./Ms. Tanaka is not a teacher."],
        ["N の N", "A's B; B of A", "の connects nouns to show possession, relationship, or description.", "これはわたしの本です。", "This is my book."],
        ["N を V", "Do an action to N", "を marks the direct object of many action verbs.", "毎朝パンを食べます。", "I eat bread every morning."],
        ["Place に 行きます", "Go to a place", "に marks a destination with movement verbs such as 行きます.", "日曜日に学校へ行きます。", "I go to school on Sunday."]
      ],
      conversation: {
        context: "Meeting a classmate before class",
        lines: [
          ["A", "ミアさんは学生ですか。", "みあさんはがくせいですか。", "Are you a student, Mia?"],
          ["B", "はい、学生です。これはわたしの本です。", "はい、がくせいです。これはわたしのほんです。", "Yes, I am. This is my book."]
        ]
      }
    },
    N4: {
      intro: "Extend beginner foundations with everyday kanji, past experiences, connected actions, obligations, and descriptions of appearance.",
      kanjiTopics: [
        { id: "people-life", title: "People & everyday life", items: [
          ["会", "あ・かい", "meet; association", "会社", "かいしゃ", "company"],
          ["同", "おな・どう", "same", "同じ", "おなじ", "same"],
          ["者", "もの・しゃ", "person", "医者", "いしゃ", "doctor"],
          ["方", "かた・ほう", "person; direction", "夕方", "ゆうがた", "evening"],
          ["心", "こころ・しん", "heart; mind", "安心", "あんしん", "relief; peace of mind"]
        ] },
        { id: "work-society", title: "Work, school & society", items: [
          ["事", "こと・じ", "matter; thing", "仕事", "しごと", "work; job"],
          ["自", "じ", "self; one's own", "自分", "じぶん", "oneself"],
          ["社", "しゃ", "company; society", "社会", "しゃかい", "society"],
          ["発", "はつ・はっ", "depart; emit", "出発", "しゅっぱつ", "departure"],
          ["地", "ち・じ", "ground; place", "地図", "ちず", "map"],
          ["業", "ぎょう", "work; business", "授業", "じゅぎょう", "class; lesson"],
          ["新", "あたら・しん", "new", "新聞", "しんぶん", "newspaper"]
        ] }
      ],
      grammar: [
        ["V たことがあります", "Have done before", "Attach た-form to describe a past experience.", "日本へ行ったことがあります。", "I have been to Japan."],
        ["V ながら", "While doing", "Attach to a verb stem when two actions happen at the same time.", "音楽を聞きながら勉強します。", "I study while listening to music."],
        ["V なければなりません", "Must do", "Expresses an obligation or something that must be done.", "明日早く起きなければなりません。", "I have to get up early tomorrow."],
        ["V たり、V たりします", "Do things such as…", "List representative actions; the list does not need to be complete.", "週末は本を読んだり、映画を見たりします。", "On weekends, I do things like read books and watch movies."],
        ["い-adjective そうです", "Looks; seems", "Attach to an adjective stem to describe how something appears.", "このケーキはおいしそうです。", "This cake looks delicious."]
      ],
      conversation: {
        context: "Talking about a trip and weekend plans",
        lines: [
          ["A", "日本へ行ったことがありますか。", "にほんへいったことがありますか。", "Have you ever been to Japan?"],
          ["B", "はい、京都で写真を撮りながら歩いたことがあります。", "はい、きょうとでしゃしんをとりながらあるいたことがあります。", "Yes, I have walked around Kyoto while taking photos."],
          ["A", "週末は本を読んだり、友だちに会ったりしますか。", "しゅうまつはほんをよんだり、ともだちにあったりしますか。", "Do you do things like read books and meet friends on weekends?"]
        ]
      }
    },
    N3: {
      intro: "Move into intermediate Japanese: understand relationships between ideas, express habits and rules, and read topic-based kanji in context.",
      kanjiTopics: [
        { id: "society-politics", title: "Society, government & public life", items: [
          ["政", "せい・しょう", "government; politics", "政治", "せいじ", "politics"],
          ["議", "ぎ", "deliberation; discussion", "会議", "かいぎ", "meeting"],
          ["民", "みん", "people; citizen", "国民", "こくみん", "citizens"],
          ["対", "たい", "opposite; versus", "反対", "はんたい", "opposition"],
          ["市", "し", "city; market", "市民", "しみん", "citizen"]
        ] },
        { id: "work-economy", title: "Work, economy & communication", items: [
          ["経", "けい・きょう", "manage; pass through", "経済", "けいざい", "economy"],
          ["済", "ざい・す", "finish; settle", "経済", "けいざい", "economy"],
          ["連", "れん・つ", "connect; take along", "連絡", "れんらく", "contact"],
          ["部", "ぶ", "part; department", "部分", "ぶぶん", "part; portion"],
          ["合", "あ・ごう", "fit; combine", "場合", "ばあい", "case; situation"],
          ["内", "ない・うち", "inside; within", "以内", "いない", "within"],
          ["定", "てい・さだ", "decide; establish", "予定", "よてい", "plan; schedule"]
        ] }
      ],
      grammar: [
        ["V ようにする", "Make an effort to; make it a habit to", "Use with a dictionary-form or negative-form verb for a deliberate effort.", "毎日、日本語の記事を読むようにしています。", "I make a point of reading Japanese articles every day."],
        ["V ことになっている", "It is arranged / established that", "Describes a rule, arrangement, or established expectation.", "この学校では、教室で靴を脱ぐことになっています。", "At this school, people are expected to take off their shoes in the classroom."],
        ["〜わけではない", "It does not mean that…", "Softens or qualifies a statement; denies a general conclusion.", "漢字が嫌いなわけではありません。", "It's not that I dislike kanji."],
        ["V てしまう", "Do completely; unfortunately do", "Can express completion or regret, depending on context.", "宿題を家に忘れてしまいました。", "I accidentally left my homework at home."],
        ["〜ばかり", "Just did; nothing but", "With a past verb, often means something happened very recently.", "今、駅に着いたばかりです。", "I just arrived at the station."]
      ],
      conversation: {
        context: "Discussing a study routine and a small mistake",
        lines: [
          ["A", "最近、毎朝ニュースを読むようにしています。", "さいきん、まいあさにゅーすをよむようにしています。", "Recently, I've been making a habit of reading the news every morning."],
          ["B", "難しい漢字が多いですか。", "むずかしいかんじがおおいですか。", "Are there a lot of difficult kanji?"],
          ["A", "多いですが、全部わからないわけではなく、毎日少しずつ読むようにしています。", "おおいですが、ぜんぶわからないわけではなく、まいにちすこしずつよむようにしています。", "There are many, but it's not that I understand none of them; I make a point of reading a little every day."]
        ]
      }
    },
    N2: {
      intro: "Build advanced reading and listening stamina with formal vocabulary, balanced arguments, inference, and precise written expressions.",
      kanjiTopics: [
        { id: "analysis-decisions", title: "Analysis, evidence & decisions", items: [
          ["構", "こう・かま", "construct; structure", "構造", "こうぞう", "structure"],
          ["論", "ろん", "argument; theory", "議論", "ぎろん", "discussion"],
          ["能", "のう", "ability; function", "能力", "のうりょく", "ability"],
          ["確", "かく・たし", "certain; confirm", "確認", "かくにん", "confirmation"],
          ["統", "とう", "unite; govern", "統計", "とうけい", "statistics"],
          ["断", "だん・ことわ", "decide; refuse", "判断", "はんだん", "judgment"]
        ] },
        { id: "resources-economy", title: "Resources, economy & environment", items: [
          ["境", "きょう・さかい", "boundary; environment", "環境", "かんきょう", "environment"],
          ["資", "し", "resources; capital", "資料", "しりょう", "materials; documents"],
          ["減", "げん・へ", "decrease", "減少", "げんしょう", "decrease"],
          ["税", "ぜい", "tax", "税金", "ぜいきん", "tax"],
          ["価", "か・あたい", "value; price", "価値", "かち", "value"],
          ["効", "こう・き", "effect; be effective", "効果", "こうか", "effect"]
        ] }
      ],
      grammar: [
        ["〜一方で", "While; on the other hand", "Presents a contrasting aspect or a second side of an issue.", "便利な一方で、使いすぎには注意が必要です。", "While it is convenient, you need to be careful not to overuse it."],
        ["〜に違いない", "Must be; surely", "Expresses a strong inference or confident conclusion.", "電気が消えているので、もう帰ったに違いありません。", "The lights are off, so they must have gone home already."],
        ["〜にもかかわらず", "Despite; even though", "A formal connector introducing a result that contrasts with expectations.", "雨にもかかわらず、多くの人が集まりました。", "Despite the rain, many people gathered."],
        ["〜を通じて", "Through; throughout", "Describes a means, intermediary, or entire period.", "友人を通じて、その会社を知りました。", "I learned about that company through a friend."],
        ["〜かねない", "Might; could possibly (undesirable)", "Warns that an action may lead to an unwanted outcome.", "確認しないと、大切な情報を見落としかねません。", "If we don't check, we might overlook important information."]
      ],
      conversation: {
        context: "Weighing the pros and cons of working remotely",
        lines: [
          ["A", "在宅勤務は便利な一方で、運動不足になりやすいですね。", "ざいたくきんむはべんりないっぽうで、うんどうぶそくになりやすいですね。", "While working from home is convenient, it's easy to get too little exercise."],
          ["B", "通勤時間がないにもかかわらず、忙しく感じる日もあります。", "つうきんじかんがないにもかかわらず、いそがしくかんじるひもあります。", "Even without commuting time, some days still feel busy."],
          ["A", "長時間続けると集中力が落ちかねないので、休憩時間を決めましょう。", "ちょうじかんつづけるとしゅうちゅうりょくがおちかねないので、きゅうけいじかんをきめましょう。", "If it continues for a long time, our concentration could suffer, so let's set break times."]
        ]
      }
    },
    N1: {
      intro: "Refine command of abstract kanji, formal registers, nuanced grammar, and the precise interpretation of complex arguments.",
      kanjiTopics: [
        { id: "policy-response", title: "Policy, measures & outcomes", items: [
          ["措", "そ", "placement; measure", "措置", "そち", "measure; action"],
          ["促", "そく・うなが", "urge; promote", "促進", "そくしん", "promotion; acceleration"],
          ["損", "そん・そこ", "loss; damage", "損失", "そんしつ", "loss"],
          ["脅", "きょう・おど", "threaten", "脅威", "きょうい", "threat"],
          ["覆", "ふく・おお", "cover; overturn", "覆す", "くつがえす", "overturn; reverse"],
          ["譲", "じょう・ゆず", "yield; transfer", "譲歩", "じょうほ", "concession"]
        ] },
        { id: "discourse-research", title: "Discourse, research & evaluation", items: [
          ["懸", "けん・か", "hang; concern", "懸念", "けねん", "concern"],
          ["顕", "けん・あらわ", "appear; manifest", "顕著", "けんちょ", "remarkable; notable"],
          ["踏", "とう・ふ", "step on; follow", "踏襲", "とうしゅう", "following a precedent"],
          ["講", "こう", "lecture; explain", "講演", "こうえん", "lecture; speech"],
          ["紛", "ふん・まぎ", "confuse; dispute", "紛争", "ふんそう", "conflict; dispute"],
          ["著", "ちょ・いちじる", "author; remarkable", "著作", "ちょさく", "written work"]
        ] }
      ],
      grammar: [
        ["〜を余儀なくされる", "Be forced to; have no choice but to", "Formal expression for being compelled by circumstances.", "大雨のため、計画の変更を余儀なくされました。", "Because of the heavy rain, we were forced to change the plan."],
        ["〜に即して", "In accordance with; based on", "Indicates that an action follows a standard, facts, or a specific situation.", "実際の状況に即して、対応を決めます。", "We will decide how to respond based on the actual situation."],
        ["〜ならでは", "Unique to; only possible because of", "Highlights a quality or experience characteristic of a particular person or place.", "これは、地元の人ならではの提案です。", "This is a suggestion unique to someone from the area."],
        ["〜をものともせず", "Undeterred by; without being daunted by", "Formal expression describing action taken despite an obstacle.", "彼女は批判をものともせず、研究を続けました。", "Undeterred by criticism, she continued her research."],
        ["〜と相まって", "Combined with; together with", "Describes multiple factors working together to create a result.", "経験と努力が相まって、成果につながりました。", "Experience combined with effort led to results."]
      ],
      conversation: {
        context: "A team discusses adapting a project plan",
        lines: [
          ["A", "当初の計画は、現場の状況に即して見直す必要があります。", "とうしょのけいかくは、げんばのじょうきょうにそくしてみなおすひつようがあります。", "We need to review the original plan in line with the conditions on site."],
          ["B", "予算の制約もあり、計画の変更を余儀なくされるかもしれません。", "よさんのせいやくもあり、けいかくのへんこうをよぎなくされるかもしれません。", "Budget constraints may force us to change the plan."],
          ["A", "地域の経験を生かせば、この場所ならではの案が出せます。", "ちいきのけいけんをいかせば、このばしょならではのあんがだせます。", "If we make use of local experience, we can create an idea unique to this place."]
        ]
      }
    }
  };