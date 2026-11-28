// Original supplementary lessons; estimates of difficulty, not an official syllabus.
const extraGrammar = {
    N4: [
      ["V ている", "Ongoing action or resulting state", "Attach いる to the て-form. Context distinguishes an action in progress from its result.", "今、駅で友だちを待っています。", "I am waiting for a friend at the station now."],
      ["V てもいい", "May; be allowed to", "Attach もいい to the て-form to give or request permission.", "ここで写真を撮ってもいいですか。", "May I take photos here?"],
      ["V てはいけない", "Must not", "Attach はいけない to the て-form to prohibit an action.", "この部屋で食べてはいけません。", "You must not eat in this room."],
      ["V ておく", "Do in advance", "Use the て-form plus おく for preparation or leaving something in a state.", "旅行の前に切符を買っておきます。", "I will buy tickets before the trip."],
      ["V てみる", "Try doing", "Use the て-form plus みる to try an action and see the result.", "この料理を作ってみます。", "I will try making this dish."],
      ["V つもりだ", "Intend to", "Use dictionary form or ない-form before つもり to express an intention.", "来年、日本で働くつもりです。", "I intend to work in Japan next year."],
      ["V 予定だ", "Be scheduled to", "Use dictionary form or noun + の before 予定 for a schedule.", "会議は三時に始まる予定です。", "The meeting is scheduled to start at three."],
      ["〜かもしれない", "Might; perhaps", "Attach to a plain-form predicate; omit だ after nouns and な-adjectives.", "午後は雨が降るかもしれません。", "It might rain this afternoon."],
      ["〜ので", "Because; since", "Give a reason with plain form + ので; nouns and な-adjectives use なので.", "明日は試験なので、早く寝ます。", "Since tomorrow is an exam, I will go to bed early."],
      ["V たら", "If; when", "Use the past plain form plus ら for a condition or an event followed by another.", "駅に着いたら、電話してください。", "Please call when you arrive at the station."],
      ["V ても", "Even if", "Use the て-form plus も to say a result holds despite a condition.", "雨が降っても、行きます。", "I will go even if it rains."],
      ["V やすい", "Easy to do", "Attach やすい to the ます-stem; it conjugates as an い-adjective.", "この本は読みやすいです。", "This book is easy to read."],
      ["V にくい", "Difficult to do", "Attach にくい to the ます-stem for difficulty performing an action.", "このペンは書きにくいです。", "This pen is difficult to write with."],
      ["V ようになる", "Come to; become able to", "Use dictionary form, often a potential verb, before ようになる for a change.", "漢字が読めるようになりました。", "I have become able to read kanji."],
      ["〜そうだ（伝聞）", "I hear that", "Attach そうだ to the complete plain form, including noun + だ; unlike appearance そう, do not remove the predicate ending.", "天気予報によると、明日は寒いそうです。", "According to the forecast, I hear it will be cold tomorrow."]
    ],
    N3: [
      ["〜はずだ", "Be expected to", "Use an adnominal plain form; nouns take の and な-adjectives take な. Express a reasoned expectation.", "電車はもう着いているはずです。", "The train should have arrived already."],
      ["〜ようだ", "Seem; appear", "Use an adnominal form, with noun + の and な-adjective + な, for an inference from evidence.", "外は雨が降っているようです。", "It seems to be raining outside."],
      ["〜らしい", "Apparently; reportedly", "Attach to a plain predicate, omitting だ after nouns and な-adjectives, for information heard or inferred.", "新しい店は人気があるらしいです。", "Apparently the new shop is popular."],
      ["V ところだ", "Be about to do", "Dictionary form + ところだ describes the moment just before an action.", "今から昼ご飯を食べるところです。", "I am just about to have lunch."],
      ["V たところだ", "Have just done", "Past plain form + ところだ focuses on the immediate moment after completion.", "今、仕事が終わったところです。", "I have just finished work."],
      ["V うちに", "While; before the opportunity ends", "Use dictionary or ない-form before うちに; nouns use の. Act before a state changes.", "忘れないうちに、メモします。", "I will make a note before I forget."],
      ["V たびに", "Every time", "Use dictionary form or noun + の to describe a repeated connection.", "この写真を見るたびに、旅行を思い出します。", "Every time I see this photo, I remember the trip."],
      ["〜おかげで", "Thanks to", "Use an adnominal form; nouns take の. Usually attribute a positive result.", "先生のおかげで、合格できました。", "Thanks to my teacher, I was able to pass."],
      ["〜せいで", "Because of; owing to", "Use an adnominal form; nouns take の. Usually attribute an undesirable result.", "雪のせいで、電車が遅れました。", "The train was delayed because of snow."],
      ["N によって", "Depending on; by", "Follow a noun with によって; the example illustrates variation, not a passive agent.", "国によって、習慣が違います。", "Customs differ depending on the country."],
      ["N について", "About; concerning", "Follow a noun with について for the subject of discussion or study.", "日本の歴史について調べています。", "I am researching Japanese history."],
      ["N に対して", "Toward; in relation to", "Follow a noun with に対して for a target of action or attitude.", "お客様に対して、丁寧に話します。", "I speak politely to customers."],
      ["V ことにする", "Decide to", "Dictionary or ない-form + ことにする expresses one's own decision.", "毎日、日記を書くことにしました。", "I decided to write a diary every day."],
      ["〜ほど〜ない", "Not as … as", "Use a comparison noun before ほど and a negative predicate afterward.", "今日は昨日ほど暑くありません。", "Today is not as hot as yesterday."],
      ["〜のに", "Although; despite", "Use plain form + のに; nouns and な-adjectives use なのに. Contrast an expectation with reality.", "たくさん寝たのに、まだ眠いです。", "Although I slept a lot, I am still sleepy."]
    ],
    N2: [
      ["〜わけにはいかない", "Cannot, because of circumstances", "Dictionary form + わけにはいかない expresses a social or situational constraint, not lack of ability. With ない-form, it means one cannot avoid doing something.", "約束したので、行かないわけにはいきません。", "Since I promised, I cannot simply not go."],
      ["V ざるを得ない", "Have no choice but to", "Replace ない with ざるを得ない; する becomes せざるを得ない.", "予算が減り、計画を変えざるを得ません。", "The budget has fallen, so we have no choice but to change the plan."],
      ["V かねる", "Be unable to; find it difficult to", "Attach かねる to the ます-stem, often in a polite refusal. Contrast with undesirable possibility かねない.", "その質問にはお答えしかねます。", "I am afraid I cannot answer that question."],
      ["N に限らず", "Not limited to", "Follow a noun with に限らず, then extend the statement to a broader range.", "この店は週末に限らず、平日も混んでいます。", "This shop is crowded not only on weekends but also on weekdays."],
      ["〜に限って", "Precisely on; of all occasions", "Attach to a time or occasion noun for an unexpected coincidence.", "急いでいる日に限って、電車が遅れます。", "The train is delayed precisely on days when I am in a hurry."],
      ["N に応じて", "According to; in response to", "Follow a noun with に応じて when something adapts to its conditions.", "経験に応じて、仕事を分けます。", "We allocate work according to experience."],
      ["N に伴って", "Along with; accompanying", "Follow a noun with に伴って for a change associated with another change.", "人口の増加に伴って、交通量も増えました。", "Traffic increased along with the increase in population."],
      ["V につれて", "As; in proportion as", "Use dictionary form or a change noun to describe linked gradual changes.", "日本語を学ぶにつれて、読める本が増えました。", "As I studied Japanese, the number of books I could read increased."],
      ["〜としても", "Even assuming that", "Use plain form; nouns and な-adjectives take だとしても. Make a hypothetical concession.", "今から出発するとしても、間に合いません。", "Even if we leave now, we will not make it."],
      ["〜ものの", "Although; but", "Use an adnominal form; nouns often use であるものの. Contrast a fact with an unresolved result.", "説明を読んだものの、使い方が分かりません。", "Although I read the instructions, I do not understand how to use it."],
      ["〜ばかりか", "Not only … but also", "Attach to an adnominal predicate; nouns can attach directly. Add a stronger fact.", "彼は英語ばかりか、フランス語も話せます。", "He can speak not only English but also French."],
      ["V ずにはいられない", "Cannot help doing", "Replace ない with ずにはいられない; する becomes せずにはいられない.", "その話を聞くと、笑わずにはいられません。", "When I hear that story, I cannot help laughing."],
      ["V た上で", "After doing; having done", "Past plain form + 上で stresses a prerequisite before the next action.", "内容を確認した上で、署名してください。", "Please sign after checking the contents."],
      ["〜にすぎない", "Be no more than", "Attach to a noun or plain predicate to limit its significance.", "これは一つの例にすぎません。", "This is no more than one example."],
      ["〜だけあって", "As expected of; being …", "Use an adnominal form or noun directly. Explain an outcome consistent with a characteristic.", "長年住んでいるだけあって、町に詳しいです。", "As expected of someone who has lived here for years, they know the town well."]
    ],
    N1: [
      ["V ずにはおかない", "Will inevitably; be sure to", "Replace ない with ずにはおかない; する becomes せずにはおかない. Express a powerful inevitable effect.", "その演奏は聴く人を感動させずにはおきません。", "That performance is sure to move its listeners."],
      ["N を禁じ得ない", "Cannot suppress", "Use an emotion noun before を禁じ得ない; formal written language.", "突然の知らせに驚きを禁じ得ません。", "I cannot suppress my surprise at the sudden news."],
      ["N に堪えない", "Be overcome with; be unbearable to", "With emotion nouns, express a strong feeling. With verbs, the construction can mean unbearable to do.", "皆様のご支援には感謝に堪えません。", "I am deeply grateful for everyone's support."],
      ["N を踏まえて", "Taking into account", "Follow a noun with を踏まえて for a basis considered before a decision.", "調査結果を踏まえて、制度を見直します。", "We will review the system in light of the survey results."],
      ["N をもって", "As of; with", "Formal expression; the example marks a boundary in time.", "本日をもって、受付を終了します。", "Applications will close as of today."],
      ["N いかんによって", "Depending on", "A formal expression after a noun, sometimes noun + の, for an outcome determined by circumstances.", "結果いかんによって、計画を変更します。", "We will change the plan depending on the results."],
      ["N を問わず", "Regardless of", "Follow a noun denoting a category or condition with を問わず.", "年齢を問わず、誰でも参加できます。", "Anyone can participate, regardless of age."],
      ["〜とはいえ", "Although it is true that", "Attach to a plain predicate or noun, conceding a fact before qualifying it.", "春とはいえ、朝晩はまだ寒いです。", "Although it is spring, mornings and evenings are still cold."],
      ["〜といえども", "Even; although", "A formal concession after a noun or plain predicate.", "専門家といえども、間違うことはあります。", "Even experts sometimes make mistakes."],
      ["V そばから", "As soon as … again", "Use dictionary or past form before そばから for a repeated action immediately undone.", "覚えたそばから忘れてしまいます。", "I forget things almost as soon as I memorize them."],
      ["V なり", "As soon as", "Dictionary form + なり links an action to an immediate, often unexpected next action; typically narrative.", "彼は帰宅するなり、眠ってしまいました。", "As soon as he got home, he fell asleep."],
      ["V までもない", "There is no need to", "Dictionary form + までもない says an action is unnecessary.", "近いので、タクシーに乗るまでもありません。", "It is close, so there is no need to take a taxi."],
      ["V に足る", "Be worthy of", "Dictionary form + に足る, often before a noun, evaluates worthiness.", "彼は信頼するに足る人物です。", "He is a person worthy of trust."],
      ["N なしには", "Without … cannot", "Use a noun + なしには with a negative or difficult consequence.", "皆さんの協力なしには、実現できません。", "We cannot achieve it without everyone's cooperation."],
      ["N に至るまで", "Even as far as", "Follow a noun with に至るまで to emphasize the full extent.", "この計画は細部に至るまで検討されています。", "This plan has been examined down to the smallest detail."]
    ]
  };
  
  const readingLessons = {
    N5: [
      { title: "A library visit", text: "今日は日曜日です。図書館は九時から五時までです。わたしは十時に行きます。", translation: "Today is Sunday. The library is open from nine to five. I will go at ten.", question: "When will the speaker go?", options: ["At nine", "At ten", "At five"], answer: 1, explanation: "十時に行きます explicitly states the planned arrival time." },
      { title: "Lunch with a friend", text: "わたしはパンを食べます。友だちはご飯を食べます。二人でお茶を飲みます。", translation: "I eat bread. My friend eats rice. The two of us drink tea.", question: "What do both people drink?", options: ["Tea", "Milk", "Coffee"], answer: 0, explanation: "二人でお茶を飲みます says the two people drink tea together." }
    ],
    N4: [
      { title: "Preparing for a trip", text: "明日は京都へ行く予定です。朝は忙しいので、今夜、切符を買っておきます。駅に着いたら、友だちに電話します。", translation: "I am scheduled to go to Kyoto tomorrow. Since the morning will be busy, I will buy the tickets tonight in advance. When I arrive at the station, I will call my friend.", question: "Why will the speaker buy tickets tonight?", options: ["The station will be closed", "Tomorrow morning will be busy", "A friend asked them to"], answer: 1, explanation: "朝は忙しいので gives the reason. 買っておきます indicates preparation.", focus: "予定・ので・ておく・たら" },
      { title: "A changed study habit", text: "前は漢字があまり読めませんでした。でも、毎日少しずつ練習して、短い手紙が読めるようになりました。来月は日本語で手紙を書いてみるつもりです。", translation: "Before, I could not read much kanji. But through a little practice every day, I became able to read short letters. Next month I intend to try writing a letter in Japanese.", question: "What has already changed?", options: ["The speaker can read short letters", "The speaker has sent a letter", "The speaker has stopped practising"], answer: 0, explanation: "読めるようになりました describes the achieved change; writing a letter is still an intention.", focus: "ようになる・てみる・つもり" }
    ],
    N3: [
      { title: "A lost opportunity", text: "旅行で撮った写真を見るたびに、その町の小さな店を思い出す。店主ともっと話したかったのに、電車の時間が気になって、すぐに帰ってしまった。次に行くときは、時間に余裕を持つことにした。", translation: "Every time I look at photos from my trip, I remember a little shop in that town. Although I wanted to talk more with the owner, I was worried about the train time and left straight away. I decided to allow more time on my next visit.", question: "What does the writer plan to change?", options: ["Avoid trains", "Leave more time for the visit", "Take fewer photos"], answer: 1, explanation: "時間に余裕を持つことにした is the decision following regret over the rushed visit.", focus: "たびに・のに・てしまう・ことにする" },
      { title: "Choosing information", text: "国によって、ニュースで大きく取り上げられる話題は違う。だから、一つの記事を読んだだけで、全部分かったと思わないようにしている。異なる立場の記事も読むおかげで、新しい疑問が生まれることがある。", translation: "The topics prominently covered in the news differ by country. So I make a point of not thinking I understand everything after reading just one article. Reading articles from other perspectives sometimes raises new questions.", question: "What is the writer's approach?", options: ["Trust only one article", "Avoid unfamiliar opinions", "Read different perspectives"], answer: 2, explanation: "異なる立場の記事も読む states the approach; new questions are a benefit, not a failure.", focus: "によって・ようにする・おかげで" }
    ],
    N2: [
      { title: "Convenience and access", text: "市は窓口の混雑を減らすため、申請をオンライン化した。便利な一方で、機器に不慣れな人には利用しにくい面もある。効率だけを重視すると、必要な支援を受けられない人を増やしかねない。利用者の状況に応じて、対面での案内も残すべきだ。", translation: "The city moved applications online to reduce congestion at service counters. While convenient, the system can be difficult for people unfamiliar with the equipment. Focusing only on efficiency could increase the number of people unable to receive necessary support. In-person guidance should also remain, tailored to users' circumstances.", question: "Which policy does the writer support?", options: ["Keep online and in-person help", "Remove all online applications", "Consider only processing speed"], answer: 0, explanation: "対面での案内も残すべき adds support to online provision rather than rejecting digital services.", focus: "一方で・かねない・に応じて" },
      { title: "Checking before deciding", text: "新しい設備の説明を読んだものの、維持費までは分からなかった。価格が安いからといって、長期的にも得だとは限らない。実際の利用条件を確認した上で、導入するかどうかを決める必要がある。", translation: "Although I read the description of the new equipment, I could not determine even the maintenance costs. A low purchase price does not necessarily mean a good long-term deal. We need to decide whether to introduce it after checking the actual conditions of use.", question: "What should be done before purchasing?", options: ["Ignore running costs", "Check the actual conditions and costs", "Choose solely by price"], answer: 1, explanation: "確認した上で marks a prerequisite; the writer warns against judging only the purchase price.", focus: "ものの・た上で" }
    ],
    N1: [
      { title: "Beyond a numerical target", text: "地域の再生を論じる際、来訪者数の増加だけを成果と見なすわけにはいかない。数字の改善は評価に値するとはいえ、住民の暮らしが損なわれては本末転倒である。現場の声を踏まえ、地域ならではの営みを維持する視点なしには、持続的な再生は実現し得ない。", translation: "When discussing regional revitalization, we cannot treat growth in visitor numbers alone as success. Although improved figures deserve recognition, it defeats the purpose if residents' lives suffer. Sustainable revitalization cannot be achieved without considering local voices and maintaining ways of life unique to the region.", question: "What is central to the writer's argument?", options: ["Visitor numbers are the only valid measure", "Residents' lives must inform evaluation", "Tourism must always be abolished"], answer: 1, explanation: "The concession acknowledges numerical improvement, then makes residents' lives and local practices necessary criteria.", focus: "とはいえ・を踏まえ・ならでは・なしには" },
      { title: "Revising a precedent", text: "過去の成功例に学ぶことは重要だが、それをそのまま踏襲すればよいというものではない。条件が異なれば、同じ方法が逆の結果を招くことさえある。専門家といえども、前提を点検する作業を省くべきではない。調査結果いかんによっては、計画の変更を余儀なくされるだろう。", translation: "Learning from past successes matters, but that does not mean simply following them unchanged is enough. Under different conditions, the same method can even produce the opposite result. Even experts should not omit checking the assumptions. Depending on the survey results, a change of plan may be unavoidable.", question: "How should a successful precedent be used?", options: ["Copy it without checking", "Ignore every previous success", "Recheck its assumptions in the current setting"], answer: 2, explanation: "The writer values precedent but rejects uncritical repetition; experts too must check the premises.", focus: "といえども・いかんによって・を余儀なくされる" }
    ]
  };
  
  const levelPractice = {
    N4: [
      { prompt: "Choose the reading of 予定.", options: ["よてい", "よて", "よでい"], answer: 0, explanation: "予定（よてい）means plan or schedule." },
      { prompt: "What does 準備 mean?", options: ["Permission", "Preparation", "Departure"], answer: 1, explanation: "準備（じゅんび）is preparation." },
      { prompt: "旅行の前に、ホテルを予約して（　）。", options: ["ありますか", "しまったそう", "おきます"], answer: 2, explanation: "ておく expresses doing something in advance: booking before the trip." },
      { prompt: "You want permission: ここに座って（　）ですか。", options: ["もいい", "はいけない", "にくい"], answer: 0, explanation: "てもいいですか asks whether an action is allowed." },
      { prompt: "この本は字が大きくて、読み（　）です。", options: ["ながら", "やすい", "つもり"], answer: 1, explanation: "ます-stem + やすい means easy to do." },
      { prompt: "駅に（　）、連絡してください。", options: ["着きながら", "着くつもり", "着いたら"], answer: 2, explanation: "たら marks the event after which the listener should get in touch." }
    ],
    N3: [
      { prompt: "Choose the reading of 習慣.", options: ["しゅかん", "しゅうかん", "しゅっかん"], answer: 1, explanation: "習慣（しゅうかん）means habit." },
      { prompt: "What does 連絡 mean?", options: ["Contact; communication", "An examination", "A limit"], answer: 0, explanation: "連絡（れんらく）means contact or communication." },
      { prompt: "先生の（　）、試験に合格できました。", options: ["せいで", "ところで", "おかげで"], answer: 2, explanation: "おかげで attributes a positive result to help received." },
      { prompt: "毎日、新聞を読む（　）しています。", options: ["ように", "たびに", "ところに"], answer: 0, explanation: "ようにしている expresses deliberate habitual effort." },
      { prompt: "忘れない（　）、メモしましょう。", options: ["せいで", "うちに", "はずに"], answer: 1, explanation: "ないうちに means before the negative state changes—in this case before forgetting." },
      { prompt: "You regret leaving your bag: かばんを忘れて（　）。", options: ["みます", "あります", "しまいました"], answer: 2, explanation: "てしまった can convey regret about an accidental completed event." }
    ],
    N2: [
      { prompt: "Choose the reading of 判断.", options: ["はんだん", "ばんだん", "はんたん"], answer: 0, explanation: "判断（はんだん）means judgment or decision." },
      { prompt: "What does 傾向 mean?", options: ["A warning", "A tendency", "An obligation"], answer: 1, explanation: "傾向（けいこう）is a tendency or trend." },
      { prompt: "内容を確認した（　）、署名してください。", options: ["かねて", "すぎて", "上で"], answer: 2, explanation: "た上で makes checking the contents a prerequisite to signing." },
      { prompt: "確認を怠ると、大きなミスにつながり（　）。", options: ["かねません", "かねます", "限りません"], answer: 0, explanation: "かねない warns of an undesirable possibility; かねる instead means being unable to do." },
      { prompt: "利用者の希望に（　）、内容を調整します。", options: ["限らず", "応じて", "すぎず"], answer: 1, explanation: "に応じて indicates adapting to users' wishes." },
      { prompt: "これは一つの例に（　）。", options: ["かねません", "伴いません", "すぎません"], answer: 2, explanation: "にすぎない limits the statement: it is only one example." }
    ],
    N1: [
      { prompt: "Choose the reading of 踏襲.", options: ["とうしゅう", "とうじゅう", "ふしゅう"], answer: 0, explanation: "踏襲（とうしゅう）means following a precedent or established practice." },
      { prompt: "What does 懸念 mean?", options: ["A concession", "Concern; apprehension", "A celebration"], answer: 1, explanation: "懸念（けねん）means concern or apprehension." },
      { prompt: "調査結果を（　）、方針を決めます。", options: ["ものともせず", "禁じ得ず", "踏まえて"], answer: 2, explanation: "を踏まえて means taking evidence or circumstances into account." },
      { prompt: "皆様の協力（　）、完成できません。", options: ["なしには", "をもって", "に至るまで"], answer: 0, explanation: "なしには with a negative consequence makes cooperation necessary." },
      { prompt: "専門家（　）、判断を誤ることはある。", options: ["に足る", "といえども", "なり"], answer: 1, explanation: "といえども concedes the status: even an expert can err." },
      { prompt: "本日（　）、応募を締め切ります。", options: ["ならでは", "に堪えず", "をもって"], answer: 2, explanation: "をもって formally marks the time boundary, here the application deadline." }
    ]
  };
  
  // A small editorial layer, not a claim that all dictionary entries have been reviewed.
  const vocabularyChoices = {
    "万": [["一万", "いちまん", "ten thousand"], ["万年筆", "まんねんひつ", "fountain pen"]],
    "漢": [["漢字", "かんじ", "kanji; Chinese character"], ["漢和辞典", "かんわじてん", "kanji dictionary"]],
    "駅": [["駅", "えき", "train station"], ["駅前", "えきまえ", "in front of a station"]],
    "仕": [["仕事", "しごと", "work; job"], ["仕方", "しかた", "way; method"]],
    "皿": [["皿", "さら", "plate; dish"], ["小皿", "こざら", "small plate"]],
    "億": [["一億", "いちおく", "one hundred million"], ["十億", "じゅうおく", "one billion"]],
    "匹": [["一匹", "いっぴき", "one small animal"], ["二匹", "にひき", "two small animals"]],
    "冊": [["一冊", "いっさつ", "one book or bound volume"], ["二冊", "にさつ", "two books or bound volumes"]],
    "枚": [["一枚", "いちまい", "one flat item or sheet"], ["二枚", "にまい", "two flat items or sheets"]],
    "杯": [["一杯", "いっぱい", "one cupful"], ["二杯", "にはい", "two cupfuls"]],
    "個": [["一個", "いっこ", "one item"], ["二個", "にこ", "two items"]],
    "件": [["事件", "じけん", "incident; case"], ["条件", "じょうけん", "condition; requirement"]],
    "兆": [["一兆", "いっちょう", "one trillion"], ["兆候", "ちょうこう", "sign; indication"]],
    "零": [["零", "れい", "zero"], ["零点", "れいてん", "zero points"]],
    "氏": [["氏名", "しめい", "full name"], ["氏", "し", "Mr.; Ms. (formal suffix)"]],
    "姓": [["姓", "せい", "surname"], ["姓名", "せいめい", "full name"]],
    "叔": [["叔父", "おじ", "uncle younger than one's parent"], ["叔母", "おば", "aunt younger than one's parent"]],
    "伯": [["伯父", "おじ", "uncle older than one's parent"], ["伯母", "おば", "aunt older than one's parent"]],
    "誰": [["誰", "だれ", "who"], ["誰か", "だれか", "someone"]],
    "彼": [["彼", "かれ", "he; boyfriend"], ["彼女", "かのじょ", "she; girlfriend"]]
  };