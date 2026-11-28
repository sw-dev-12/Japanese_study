const n5Study = {
    vocabularyTopics: [
      {
        id: "pointing", title: "Pointing things out",
        note: "これ / ここ are near the speaker; それ / そこ are near the listener; あれ / あそこ are away from both.",
        items: [
          ["これ", "これ", "this thing", "これはペンです。", "This is a pen."],
          ["それ", "それ", "that thing near you", "それはかばんです。", "That is a bag."],
          ["あれ", "あれ", "that thing over there", "あれはバスです。", "That over there is a bus."],
          ["ここ", "ここ", "here", "ここはホテルです。", "This place is a hotel."],
          ["そこ", "そこ", "there near you", "そこはトイレです。", "The restroom is there."],
          ["どこ", "どこ", "where", "トイレはどこですか。", "Where is the restroom?"]
        ]
      },
      {
        id: "greetings", title: "Greetings & polite expressions",
        note: "These expressions are useful in everyday interaction; choose a polite form when meeting someone new.",
        items: [
          ["おはようございます", "おはようございます", "good morning (polite)", "おはようございます、ミアさん。", "Good morning, Mia."],
          ["こんにちは", "こんにちは", "hello; good afternoon", "こんにちは、アリさん。", "Hello, Ali."],
          ["こんばんは", "こんばんは", "good evening", "こんばんは、ミアさん。", "Good evening, Mia."],
          ["ありがとうございます", "ありがとうございます", "thank you (polite)", "ありがとうございます。", "Thank you."],
          ["すみません", "すみません", "excuse me; sorry", "すみません、トイレはどこですか。", "Excuse me, where is the restroom?"],
          ["さようなら", "さようなら", "goodbye", "さようなら、アリさん。", "Goodbye, Ali."]
        ]
      },
      {
        id: "food", title: "Food & drink",
        note: "Katakana is common for borrowed food names. The pronunciation line is in hiragana so you can check the sounds.",
        items: [
          ["パン", "ぱん", "bread", "パンをください。", "Bread, please."],
          ["コーヒー", "こーひー", "coffee", "コーヒーをのみます。", "I drink coffee."],
          ["りんご", "りんご", "apple", "りんごがすきです。", "I like apples."],
          ["みかん", "みかん", "mandarin orange", "みかんをたべます。", "I eat a mandarin orange."],
          ["バナナ", "ばなな", "banana", "バナナはいくらですか。", "How much are the bananas?"],
          ["おいしい", "おいしい", "delicious", "このパンはおいしいです。", "This bread is delicious."]
        ]
      },
      {
        id: "daily-objects", title: "Everyday objects",
        note: "Use この / その / あの directly before a noun; use これ / それ / あれ without a following noun.",
        items: [
          ["ペン", "ぺん", "pen", "これはわたしのペンです。", "This is my pen."],
          ["かばん", "かばん", "bag", "かばんはここにあります。", "The bag is here."],
          ["いす", "いす", "chair", "ここにいすがあります。", "There is a chair here."],
          ["つくえ", "つくえ", "desk", "ペンはつくえのうえにあります。", "The pen is on the desk."],
          ["くつ", "くつ", "shoes", "このくつはやすいです。", "These shoes are inexpensive."],
          ["かさ", "かさ", "umbrella", "そのかさをください。", "That umbrella, please."]
        ]
      },
      {
        id: "descriptions", title: "Describing your day",
        note: "Learn each adjective with a short sentence. きれい is a な-adjective even though it ends in い.",
        items: [
          ["あつい", "あつい", "hot (weather)", "きょうはあついです。", "It is hot today."],
          ["さむい", "さむい", "cold (weather)", "きょうはさむいです。", "It is cold today."],
          ["やすい", "やすい", "inexpensive", "このペンはやすいです。", "This pen is inexpensive."],
          ["いそがしい", "いそがしい", "busy", "きょうはいそがしいです。", "I am busy today."],
          ["しずか", "しずか", "quiet (な-adjective)", "ここはしずかです。", "It is quiet here."],
          ["きれい", "きれい", "clean; beautiful (な-adjective)", "きれいなかさですね。", "That is a beautiful umbrella."]
        ]
      }
    ],
    grammarModules: [
      {
        title: "2. Questions, pointing & particles",
        note: "N means noun; V means verb. With は as a particle, pronounce it wa; with を, pronounce it o.",
        items: [
          ["N は N ですか", "Ask a polite question", "Add か to a polite statement. An answer can omit information that is already clear.", "これはかさですか。", "Is this an umbrella?"],
          ["これ・それ・あれ / この N", "This / that; this + noun", "これ stands in for a thing. この must be followed by a noun; その and あの work the same way.", "このかばんはわたしのです。", "This bag is mine."],
          ["N も", "Also; too", "も can replace は when the same description applies to another topic.", "アリさんも学生です。", "Ali is also a student."],
          ["Place で V", "Do something at a place", "で marks where an action happens. Use に rather than で for the location of something with あります or います.", "うちで日本語を勉強します。", "I study Japanese at home."],
          ["Time に V", "Do something at a specified time", "Use に with a clock time or a specific day. Usually omit it with words such as きょう and あした.", "七時におきます。", "I get up at seven."]
        ]
      },
      {
        title: "3. Existence & descriptions",
        note: "Build descriptions of people, objects, and places before moving on to longer sentences.",
        items: [
          ["Place に N が あります / います", "There is / are", "Use あります for things and います for people and animals. に marks their location.", "へやにねこがいます。", "There is a cat in the room."],
          ["い-adjective + N / い-adjective です", "Describe a noun or make a polite statement", "An い-adjective directly modifies a noun. Add です to make a polite sentence ending.", "あたらしいかばんです。", "It is a new bag."],
          ["な-adjective な N", "Describe a noun with a な-adjective", "Add な before a noun, but do not add な before sentence-ending です.", "しずかなへやです。", "It is a quiet room."],
          ["い-adjective → くないです", "An adjective's negative form", "Replace the final い with くないです. いい is irregular: its negative is よくないです.", "このかばんはたかくないです。", "This bag is not expensive."],
          ["い-adjective → かったです", "An adjective's past form", "Replace the final い with かったです. For nouns and な-adjectives, use でした instead.", "きのうはさむかったです。", "It was cold yesterday."]
        ]
      },
      {
        title: "4. Verb forms & requests",
        note: "Learn a verb's dictionary form and verb group, not just its ます-form. Conjugation depends on the group.",
        items: [
          ["V ます / ません / ました / ませんでした", "Polite non-past, negative & past", "For a known ます-form, replace ます with the required ending. Non-past can describe a habit or a future action.", "きのうはコーヒーをのみませんでした。", "I did not drink coffee yesterday."],
          ["Dictionary form → ます-form", "Make a verb polite", "For godan verbs, change the final u-row sound to the i-row and add ます: かく → かきます. Ichidan verbs drop る: たべる → たべます. Irregular: する → します; くる → きます. Not every る-ending verb is ichidan.", "まいにちパンをたべます。", "I eat bread every day."],
          ["V て-form", "Connect a verb to another expression", "Ichidan: drop る and add て. Godan: う・つ・る → って; む・ぶ・ぬ → んで; く → いて; ぐ → いで; す → して. Exceptions include いく → いって, する → して, くる → きて.", "あさごはんをたべて、学校へ行きます。", "I eat breakfast and go to school."],
          ["V てください", "Please do", "Use the て-form followed by ください for a polite request. For a noun request, use N をください.", "ここに名前を書いてください。", "Please write your name here."],
          ["V ない-form", "Plain negative", "Ichidan: drop る and add ない. Godan: change the final u-row sound to the a-row and add ない; う becomes わない. Irregular: する → しない; くる → こない; ある → ない.", "あしたは学校へ行かない。", "I am not going to school tomorrow."]
        ]
      },
      {
        title: "5. Wants, invitations & reasons",
        note: "Practise these with familiar words. A short, correct sentence is more useful than memorising a long formula.",
        items: [
          ["V stem + たいです", "Want to do", "Remove ます from a verb's ます-form and add たいです to express your own wish.", "日本へ行きたいです。", "I want to go to Japan."],
          ["V ませんか / V ましょう", "Invite / suggest", "ませんか invites someone to join you; ましょう suggests doing something together.", "いっしょにパンをたべませんか。", "Would you like to eat bread together?"],
          ["V ています", "Be doing something now", "Combine て-form with います to describe an action in progress. This form can have other meanings with other verbs.", "いま、本を読んでいます。", "I am reading a book now."],
          ["N がすきです", "Like something", "すき is a な-adjective, not a verb. Use が for the thing you like.", "りんごがすきです。", "I like apples."],
          ["Sentence から、sentence", "Because; so", "Put から after the reason. The second clause gives the result or decision.", "あしたは休みですから、うちにいます。", "Tomorrow is a day off, so I will stay home."]
        ]
      }
    ],
    quiz: [
      {
        prompt: "Choose the word for a thing close to the speaker: ___ はペンです。",
        options: ["これ", "それ", "あれ"], answer: 0,
        explanation: "これ means this thing near the speaker. それ is near the listener; あれ is away from both."
      },
      {
        prompt: "Choose the location particle: うち ___ 日本語を勉強します。",
        options: ["に", "で", "を"], answer: 1,
        explanation: "で marks the place where studying happens: I study Japanese at home."
      },
      {
        prompt: "Complete: There is a cat in the room. へやにねこが ___。",
        options: ["あります", "です", "います"], answer: 2,
        explanation: "Use います for a person or animal; use あります for things."
      },
      {
        prompt: "Choose the negative of たかいです (is expensive).",
        options: ["たかいないです", "たかくないです", "たかかったです"], answer: 1,
        explanation: "Replace the final い with くないです. たかかったです is the past affirmative."
      },
      {
        prompt: "Choose the polite past negative of のみます (drink).",
        options: ["のみませんでした", "のみました", "のまない"], answer: 0,
        explanation: "のみませんでした means did not drink. のみました is drank; のまない is plain non-past negative."
      },
      {
        prompt: "Complete the request: Please write your name. 名前を ___ ください。",
        options: ["かく", "かきます", "かいて"], answer: 2,
        explanation: "かく becomes かいて in the て-form; かいてください means please write."
      },
      {
        prompt: "Choose the reading of 人 in 日本人 (Japanese person).",
        options: ["ひと", "じん", "にん"], answer: 1,
        explanation: "日本人 is にほんじん. The on'yomi ジン is written in hiragana within a whole-word pronunciation."
      },
      {
        prompt: "A pen costs 100 yen. Which response answers いくらですか。",
        options: ["百円です。", "ここです。", "ペンです。"], answer: 0,
        explanation: "百円です (ひゃくえんです) means It is 100 yen. いくら asks the price."
      }
    ]
  };
  