// Original Business Japanese study content. Customs vary by company and industry.
const businessData = {
    sections: [
      ["start", "Start here & BJT exam", "What Business Japanese covers, a suggested study order, and the BJT test format."],
      ["keigo", "Keigo (polite language)", "The three politeness types, a respectful/humble verb table, in-group vs out-group rules and common mistakes."],
      ["greetings", "Greetings & introductions", "Everyday office greetings, a self-introduction template and business-card etiquette."],
      ["email", "Business email", "Email structure, five full templates with translations, and set phrases."],
      ["phone", "Phone calls", "Answering, transferring and taking messages, with a full call dialogue."],
      ["meetings", "Meetings", "Opening, giving opinions, confirming, disagreeing politely and closing, with a dialogue."],
      ["workplace", "Workplace communication", "Hō-ren-sō, cushion words, requests, refusals and absence messages."],
      ["vocabulary", "Business vocabulary", "Job titles, departments, documents and everyday office words."],
      ["practice", "Practice quiz", "Check keigo, email, phone and meeting choices with explanations."]
    ],
  
    bjtLevels: [
      ["J1+", "600–800", "Able to communicate sufficiently in Japanese in any business situation"],
      ["J1", "530–599", "Able to communicate appropriately in a wide range of business situations"],
      ["J2", "420–529", "Able to communicate appropriately in a limited range of business situations"],
      ["J3", "320–419", "Some degree of communication in a limited range of business situations"],
      ["J4", "200–319", "Minimal communication in a limited range of business situations"],
      ["J5", "0–199", "Virtually no ability to communicate in Japanese in business situations"]
    ],
  
    studyPath: [
      ["Any level", "Greetings, set phrases and self-introduction. Memorise them as fixed expressions first."],
      ["Around N4–N3", "Keigo verb forms, email openings/closings, phone phrases and cushion words."],
      ["Around N3–N2", "Meetings, polite disagreement, reporting (hō-ren-sō) and writing full emails."],
      ["N2 and above", "Negotiation, reading business documents and natural, flexible keigo in live conversation."]
    ],
  
    registers: [
      ["丁寧語", "ていねいご", "Polite language", "Basic です・ます forms. Neutral politeness for anyone you are not close to.", "資料はこちらです。", "The materials are here."],
      ["尊敬語", "そんけいご", "Respectful language", "Raises the other person's actions. Use for clients, customers and superiors — never for your own actions.", "部長はもうお帰りになりました。", "The department manager has already gone home."],
      ["謙譲語", "けんじょうご", "Humble language", "Lowers your own (or your company's) actions toward the listener.", "明日、御社に伺います。", "I will visit your company tomorrow."]
    ],
  
    verbs: [
      ["いる", "いらっしゃる", "おる", "be; be present"],
      ["行く", "いらっしゃる", "伺う・参る", "go"],
      ["来る", "いらっしゃる・お越しになる・お見えになる", "参る", "come"],
      ["言う", "おっしゃる", "申す・申し上げる", "say"],
      ["見る", "ご覧になる", "拝見する", "see; look at"],
      ["食べる・飲む", "召し上がる", "いただく", "eat; drink"],
      ["する", "なさる", "いたす", "do"],
      ["知っている", "ご存じだ", "存じている・存じ上げている", "know"],
      ["聞く", "お聞きになる", "伺う・拝聴する", "hear; ask"],
      ["会う", "お会いになる", "お目にかかる", "meet"],
      ["もらう", "お受け取りになる", "いただく・頂戴する", "receive"],
      ["くれる / あげる", "くださる", "差し上げる", "give (to me / to them)"],
      ["読む", "お読みになる", "拝読する", "read"],
      ["思う", "お思いになる", "存じる", "think"],
      ["分かる", "お分かりになる", "承知する・かしこまる", "understand"]
    ],
  
    keigoPatterns: [
      ["お / ご + ます-stem + になる", "Respectful (their action)", "お待ちになる・ご利用になる", "課長はもうお読みになりましたか。", "Has the section manager already read it?"],
      ["お / ご + ます-stem + する・いたす", "Humble (my action for them)", "お送りする・ご案内いたします", "資料は後ほどお送りいたします。", "I will send the materials later."],
      ["V（ら）れる", "Lighter respectful form", "行かれる・書かれる", "社長は何時に戻られますか。", "What time will the president return?"],
      ["〜ていただけますか / 〜ていただけないでしょうか", "Polite request (the second is softer)", "ご確認いただけますか", "こちらにご記入いただけないでしょうか。", "Could you please fill this in?"],
      ["〜させていただく", "Do something with the listener's permission", "説明させていただきます", "それでは、始めさせていただきます。", "Well then, let me begin."]
    ],
  
    companyWords: [
      ["弊社", "へいしゃ", "our company", "Humble; emails and formal speech to outsiders"],
      ["当社", "とうしゃ", "our company", "Neutral; internal documents or factual statements"],
      ["御社", "おんしゃ", "your company", "Spoken (meetings, calls, interviews)"],
      ["貴社", "きしゃ", "your company", "Written (emails, letters, application documents)"]
    ],
  
    uchiSoto: [
      ["To someone at your company", "田中部長はいらっしゃいますか。", "Is Manager Tanaka in?"],
      ["To an outside caller", "部長の田中は、ただいま外出しております。", "Our manager, Tanaka, is out at the moment."]
    ],
  
    mistakes: [
      ["おっしゃられました", "おっしゃいました", "Double keigo (二重敬語): おっしゃる is already respectful; adding られる is redundant."],
      ["拝見させていただきます", "拝見します", "Also redundant. 拝見する is already humble."],
      ["ご苦労さまです (to a superior)", "お疲れさまです", "ご苦労さま is traditionally said by superiors to subordinates."],
      ["了解しました (to a client)", "承知しました・かしこまりました", "了解 is fine among colleagues but many people consider it too casual for clients and superiors."],
      ["田中部長はいらっしゃいません (to an outside caller)", "田中はただいま席を外しております", "Do not use respectful language or titles for your own colleagues when speaking to outsiders."],
      ["山田部長様", "部長 山田様 / 山田部長", "Job titles already show respect; adding 様 doubles the honorific."]
    ],
  
    greetings: [
      ["おはようございます", "Good morning", "Arriving at work. Some industries also use it when starting a later shift."],
      ["お疲れさまです", "Thanks for your hard work (greeting)", "Passing colleagues, starting internal emails, chats and calls."],
      ["お世話になっております", "Thank you for your continued support", "The standard opening to clients and partners in calls and emails."],
      ["はじめまして。〇〇株式会社の△△と申します。", "Nice to meet you. I'm △△ from 〇〇 Co.", "First meeting with someone from outside."],
      ["どうぞよろしくお願いいたします", "I look forward to working with you", "Closing an introduction, request or email."],
      ["失礼いたします", "Excuse me (entering / leaving)", "Knocking on a meeting-room door, entering, leaving and ending a call."],
      ["お先に失礼します", "Excuse me for leaving first", "Leaving while colleagues are still working. Reply: お疲れさまでした。"],
      ["行ってまいります", "I'm heading out", "Leaving the office for a visit. Reply: 行ってらっしゃい。"],
      ["ただいま戻りました", "I'm back", "Returning to the office. Reply: お帰りなさい。"],
      ["申し訳ございません", "I am very sorry", "Formal apology to clients or superiors; すみません is lighter."],
      ["かしこまりました / 承知いたしました", "Certainly / Understood", "Accepting an instruction or request from a client or superior."]
    ],
  
    selfIntro: {
      japanese: "はじめまして。本日から営業部に配属されました、リー・ミンと申します。前職では、IT業界で三年間営業を担当しておりました。至らない点もあるかと思いますが、一日も早くお役に立てるよう努めてまいります。どうぞよろしくお願いいたします。",
      english: "Nice to meet you. My name is Lee Min, and I have joined the Sales Department from today. In my previous job, I worked in sales in the IT industry for three years. I may have shortcomings, but I will do my best to contribute as soon as possible. I look forward to working with you.",
      notes: ["Name → department → brief background → humble commitment → よろしくお願いいたします.", "Keep it to about 30 seconds. Use 申します (humble) for your own name, not です or 言います."]
    },
  
    businessCards: [
      "Prepare cards in a card case (名刺入れ). Stand up for the exchange.",
      "Visitors and junior people usually offer first. Hold the card with both hands, text facing the receiver, and say your company and name.",
      "Receive with both hands and say 頂戴いたします. Hold it above waist level.",
      "During a meeting, place received cards on your card case on the table, in seating order. Do not write on them or put them in a pocket in front of the giver.",
      "Practices vary between companies and industries; follow what colleagues do."
    ],
  
    emailStructure: [
      ["件名", "Subject", "Specific and scannable: 【ご確認のお願い】見積書の件"],
      ["宛名", "Recipient", "Company → department → name + 様: 株式会社サクラ商事 営業部 山田様"],
      ["挨拶", "Opening", "External: いつもお世話になっております。 Internal: お疲れさまです。"],
      ["名乗り", "Identify yourself", "株式会社ミドリ技研の鈴木です。"],
      ["本文", "Body", "Conclusion or request first, then details. Use short paragraphs."],
      ["結び", "Closing", "何卒よろしくお願いいたします。"],
      ["署名", "Signature", "Name, company, department, phone and email address."]
    ],
  
    emails: [
      {
        title: "Requesting a review",
        japanese: "件名：【ご確認のお願い】新製品資料の件\n\n株式会社サクラ商事\n営業部 山田様\n\nいつもお世話になっております。\n株式会社ミドリ技研の鈴木です。\n\n先日お打ち合わせいたしました新製品の資料を添付いたしました。\nお手数をおかけしますが、今週金曜日までにご確認いただけますでしょうか。\n\nご不明な点がございましたら、お気軽にお問い合わせください。\n何卒よろしくお願いいたします。",
        english: "Subject: [Request for review] New product materials\n\nSakura Trading Co., Ltd.\nSales Department, Ms./Mr. Yamada\n\nThank you for your continued support.\nThis is Suzuki from Midori Giken.\n\nI have attached the new product materials we discussed at our recent meeting.\nSorry to trouble you, but could you review them by this Friday?\n\nIf you have any questions, please feel free to contact me.\nThank you very much."
      },
      {
        title: "Proposing meeting times",
        japanese: "件名：次回お打ち合わせ日程のご相談\n\n株式会社サクラ商事\n営業部 山田様\n\nいつもお世話になっております。\n株式会社ミドリ技研の鈴木です。\n\n次回のお打ち合わせについて、以下の日程でご都合はいかがでしょうか。\n\n・11月5日（木）14:00〜16:00\n・11月6日（金）10:00〜12:00\n・11月9日（月）終日\n\nご都合のよい日時をお知らせいただけますと幸いです。\n上記以外をご希望の場合も、お気軽にお申し付けください。\nよろしくお願いいたします。",
        english: "Subject: Scheduling our next meeting\n\nThank you for your continued support. This is Suzuki from Midori Giken.\n\nWould any of the following times suit you for our next meeting?\n\n• Thu 5 Nov, 14:00–16:00\n• Fri 6 Nov, 10:00–12:00\n• Mon 9 Nov, any time\n\nI would be grateful if you could let me know a convenient time.\nIf you would prefer another time, please let me know.\nThank you."
      },
      {
        title: "Thanks after a meeting",
        japanese: "件名：本日のお打ち合わせのお礼\n\n株式会社サクラ商事\n営業部 山田様\n\nいつもお世話になっております。\n株式会社ミドリ技研の鈴木です。\n\n本日はお忙しいところ、お時間をいただき誠にありがとうございました。\nご提案いただいた内容につきましては、社内で検討のうえ、改めてご連絡いたします。\n\n今後ともよろしくお願いいたします。",
        english: "Subject: Thank you for today's meeting\n\nThank you for your continued support. This is Suzuki from Midori Giken.\n\nThank you very much for taking the time to meet with us today despite your busy schedule.\nWe will discuss your proposal internally and contact you again.\n\nWe look forward to continuing to work with you."
      },
      {
        title: "Apologising for a delay",
        japanese: "件名：納品遅延のお詫び\n\n株式会社サクラ商事\n購買部 田村様\n\nいつもお世話になっております。\n株式会社ミドリ技研の鈴木です。\n\nこのたびは、ご注文いただいた商品の納品が遅れており、誠に申し訳ございません。\n現在、11月10日（火）までにお届けできるよう手配しております。\n\nご迷惑をおかけしましたことを、深くお詫び申し上げます。\n今後このようなことがないよう、確認体制を見直してまいります。\n何卒よろしくお願い申し上げます。",
        english: "Subject: Apology for the delivery delay\n\nThank you for your continued support. This is Suzuki from Midori Giken.\n\nWe sincerely apologise that delivery of the products you ordered has been delayed.\nWe are currently arranging delivery by Tuesday 10 November.\n\nWe deeply apologise for the inconvenience caused.\nWe will review our checking process to prevent this from happening again.\nThank you for your understanding."
      },
      {
        title: "Polite follow-up",
        japanese: "件名：お見積もりの件（再送）\n\n株式会社サクラ商事\n営業部 山田様\n\nいつもお世話になっております。\n株式会社ミドリ技研の鈴木です。\n\n先日お送りしたお見積もりの件について、その後いかがでしょうか。\n行き違いでご連絡をいただいておりましたら、申し訳ございません。\n\nお忙しいところ恐縮ですが、ご検討状況をお知らせいただけますと幸いです。\nよろしくお願いいたします。",
        english: "Subject: Quotation (resent)\n\nThank you for your continued support. This is Suzuki from Midori Giken.\n\nI am following up on the quotation I sent recently.\nIf our messages have crossed and you have already replied, please excuse this email.\n\nI'm sorry to trouble you when you are busy, but I would be grateful if you could let me know the status of your review.\nThank you."
      }
    ],
  
    emailPhrases: [
      ["〜の件でご連絡いたしました。", "I am contacting you regarding ~.", "States the purpose early."],
      ["添付ファイルをご確認ください。", "Please check the attached file.", "Neutral attachment phrase."],
      ["ご査収ください。", "Please review and accept (the attached).", "Formal; for documents such as quotations and invoices."],
      ["お手数をおかけしますが、", "Sorry to trouble you, but", "Before a request that takes effort."],
      ["お忙しいところ恐縮ですが、", "I'm sorry to bother you when you're busy, but", "Very polite request opener."],
      ["〜いただけますと幸いです。", "I would be grateful if you could ~.", "Soft request ending."],
      ["ご確認のほど、よろしくお願いいたします。", "Thank you in advance for checking.", "Common request closing."],
      ["取り急ぎ、ご連絡まで。", "Just a quick note for now.", "Brief; some readers find it abrupt for clients or superiors."],
      ["引き続きよろしくお願いいたします。", "Thank you for your continued cooperation.", "Ongoing projects."],
      ["何卒よろしくお願い申し上げます。", "Thank you very much (most formal closing).", "Apologies and important requests."]
    ],
  
    phonePhrases: [
      ["はい、株式会社ミドリ技研でございます。", "Hello, Midori Giken speaking.", "Answering. Within three rings is a common expectation; otherwise add お待たせいたしました."],
      ["私、サクラ商事の山田と申しますが、", "This is Yamada from Sakura Trading.", "Introducing yourself when calling."],
      ["営業部の鈴木様はいらっしゃいますか。", "Is Mr./Ms. Suzuki of the Sales Department available?", "Asking for someone at another company."],
      ["少々お待ちください。", "One moment, please.", "Before transferring or checking."],
      ["あいにく鈴木は席を外しております。", "Unfortunately, Suzuki is away from their desk.", "No title or さん for your own colleague."],
      ["鈴木はただいま会議中でございます。", "Suzuki is in a meeting at the moment.", "Explaining unavailability."],
      ["戻りましたら、折り返しお電話いたしましょうか。", "Shall I have them call you back when they return?", "Offering a callback."],
      ["よろしければ、ご伝言を承りましょうか。", "If you like, shall I take a message?", "Offering to take a message."],
      ["恐れ入りますが、もう一度お名前を伺えますか。", "Excuse me, could I have your name again?", "When you did not catch the name."],
      ["お電話が少々遠いようなのですが。", "I'm having trouble hearing you.", "Polite way to say the line is unclear."],
      ["失礼いたします。", "Goodbye.", "Ending. The caller usually hangs up first."]
    ],
  
    phoneDialogue: {
      context: "Sato (receptionist at Midori Giken) answers a call from Yamada (Sakura Trading) for Suzuki, who is out.",
      lines: [
        ["佐", "はい、株式会社ミドリ技研でございます。", "Hello, Midori Giken speaking."],
        ["山", "いつもお世話になっております。サクラ商事の山田と申します。営業部の鈴木様はいらっしゃいますか。", "Thank you for your continued support. This is Yamada from Sakura Trading. Is Suzuki of the Sales Department available?"],
        ["佐", "いつもお世話になっております。申し訳ございません。あいにく鈴木はただいま外出しておりまして、15時ごろ戻る予定です。", "Thank you for your support. I'm very sorry, but Suzuki is out at the moment and is expected back around 3 p.m."],
        ["山", "では、お戻りになりましたら、お電話をいただけますでしょうか。", "Then could you ask them to call me when they return?"],
        ["佐", "かしこまりました。念のため、お電話番号を伺えますでしょうか。", "Certainly. Just in case, may I have your phone number?"],
        ["山", "03-1234-5678です。", "It's 03-1234-5678."],
        ["佐", "03-1234-5678、サクラ商事の山田様ですね。鈴木が戻りましたら申し伝えます。私、佐藤が承りました。", "03-1234-5678, Yamada from Sakura Trading. I will pass this on when Suzuki returns. This is Sato speaking."],
        ["山", "よろしくお願いいたします。失礼いたします。", "Thank you. Goodbye."],
        ["佐", "失礼いたします。", "Goodbye."]
      ]
    },
  
    messageMemo: ["宛先 (for whom)", "日時 (date and time)", "相手 (caller's company and name)", "用件 (purpose)", "折り返し 要・不要 (call back needed?) and phone number", "受けた人 (who took the message)"],
  
    meetingPhrases: [
      ["本日はお忙しいところ、お時間をいただきありがとうございます。", "Thank you for your time today despite your busy schedule.", "Opening with outside participants."],
      ["それでは、始めさせていただきます。", "Well then, let's begin.", "Chair opening the meeting."],
      ["本日の議題は三点です。", "We have three items on today's agenda.", "Introducing the agenda."],
      ["〜についてご説明いたします。", "I will explain ~.", "Starting a presentation."],
      ["私としては、〜と考えております。", "Personally, I think ~.", "Giving an opinion modestly."],
      ["〜という理解でよろしいでしょうか。", "Am I right in understanding that ~?", "Confirming understanding."],
      ["一点、確認させていただいてもよろしいでしょうか。", "May I confirm one point?", "Asking a question."],
      ["おっしゃることはよく分かります。ただ、〜", "I understand your point. However, ~", "Polite disagreement."],
      ["〜という見方もできるかと思います。", "One could also see it as ~.", "Offering an alternative softly."],
      ["申し訳ございません。もう一度ご説明いただけますか。", "I'm sorry, could you explain that again?", "Asking for repetition."],
      ["一度持ち帰って、社内で検討いたします。", "We'll take this back and consider it internally.", "Non-committal: it is not a yes, and is sometimes a polite way to avoid deciding."],
      ["次回までに〜を準備いたします。", "I will prepare ~ by the next meeting.", "Committing to an action item."],
      ["本日の内容は、議事録にまとめて共有いたします。", "I will summarise today's discussion in minutes and share them.", "Closing."]
    ],
  
    meetingDialogue: {
      context: "An internal meeting. Tanaka chairs; Suzuki and Yamamoto discuss the launch date of a new service.",
      lines: [
        ["田", "それでは、定刻になりましたので始めます。本日の議題は、新サービスの発売時期についてです。", "It's time, so let's begin. Today's agenda is the launch timing of the new service."],
        ["鈴", "私としては、準備期間を考えると、四月の発売が妥当だと考えております。", "Considering the preparation period, I think an April launch is appropriate."],
        ["山", "おっしゃることはよく分かります。ただ、競合他社の動きを考えると、もう少し早めたほうがよいという見方もできるかと思います。", "I understand your point. However, given competitors' moves, one could argue it would be better to launch a little earlier."],
        ["田", "では、三月に発売する場合のリスクを、次回までに整理していただけますか。", "Then could you outline the risks of a March launch by the next meeting?"],
        ["鈴", "承知しました。来週の会議までにまとめて共有いたします。", "Understood. I'll summarise them and share them before next week's meeting."]
      ]
    },
  
    horenso: [
      ["報告", "ほうこく", "Report", "Report progress and results to the person who gave the task — bad news especially early.", "部長、A社の件でご報告があります。先方から契約更新のご連絡をいただきました。", "Manager, I have a report about Company A. They contacted us about renewing the contract."],
      ["連絡", "れんらく", "Inform", "Share facts and changes (schedules, absences) with everyone affected, without adding opinions.", "明日は通院のため、10時に出社いたします。", "I will come in at 10 tomorrow because of a medical appointment."],
      ["相談", "そうだん", "Consult", "Ask for advice before deciding, especially when unsure or a problem appears.", "納期に間に合わない可能性があるのですが、少しご相談してもよろしいでしょうか。", "We may miss the deadline. May I consult you briefly?"]
    ],
  
    cushions: [
      ["恐れ入りますが", "Excuse me, but", "Making a request or asking a question"],
      ["お手数ですが", "Sorry to trouble you, but", "A request that takes the other person's effort"],
      ["申し訳ございませんが", "I'm sorry, but", "Refusing or making a difficult request"],
      ["あいにく", "Unfortunately", "Something or someone is unavailable"],
      ["差し支えなければ", "If you don't mind", "Asking for information they might not want to give"],
      ["よろしければ", "If it's all right with you", "Offering or suggesting"],
      ["せっかくですが", "It's kind of you, but", "Declining an offer or invitation"],
      ["失礼ですが", "Excuse me, but", "Asking someone's name or affiliation"]
    ],
  
    situations: [
      ["Asking for paid leave", "来月3日に有給休暇をいただきたいのですが、よろしいでしょうか。", "I would like to take paid leave on the 3rd of next month. Would that be all right?"],
      ["Reporting you will be late", "申し訳ございません。電車の遅延により、20分ほど遅れます。", "I'm very sorry. Because of a train delay, I will be about 20 minutes late."],
      ["Calling in sick", "体調不良のため、本日はお休みをいただけないでしょうか。", "Because I'm unwell, could I take today off?"],
      ["Declining an invitation", "せっかくお誘いいただいたのですが、あいにく先約がございまして。", "Thank you for inviting me, but unfortunately I have a prior engagement."],
      ["Asking a colleague for help", "お忙しいところすみません。今、少しお時間よろしいでしょうか。", "Sorry to bother you when you're busy. Do you have a moment now?"],
      ["Out-of-office reply", "誠に勝手ながら、11月2日から6日まで不在にしております。11月9日以降に順次ご返信いたします。", "I am away from 2 to 6 November. I will reply in order from 9 November."]
    ],
  
    vocabulary: [
      ["Job titles", [
        ["社長", "しゃちょう", "company president"], ["部長", "ぶちょう", "department manager"], ["課長", "かちょう", "section manager"],
        ["係長", "かかりちょう", "team leader; supervisor"], ["上司", "じょうし", "boss; superior"], ["部下", "ぶか", "subordinate"],
        ["同僚", "どうりょう", "colleague"], ["先輩", "せんぱい", "senior colleague"], ["担当者", "たんとうしゃ", "person in charge"]
      ]],
      ["Departments", [
        ["営業部", "えいぎょうぶ", "sales department"], ["人事部", "じんじぶ", "human resources"], ["経理部", "けいりぶ", "accounting department"],
        ["総務部", "そうむぶ", "general affairs"], ["広報部", "こうほうぶ", "public relations"], ["開発部", "かいはつぶ", "development department"]
      ]],
      ["Clients & companies", [
        ["取引先", "とりひきさき", "business partner; client company"], ["顧客", "こきゃく", "customer"], ["先方", "せんぽう", "the other party"],
        ["弊社", "へいしゃ", "our company (humble)"], ["御社", "おんしゃ", "your company (spoken)"], ["貴社", "きしゃ", "your company (written)"]
      ]],
      ["Meetings & documents", [
        ["会議", "かいぎ", "meeting; conference"], ["打ち合わせ", "うちあわせ", "working meeting; briefing"], ["議題", "ぎだい", "agenda item"],
        ["議事録", "ぎじろく", "minutes"], ["資料", "しりょう", "materials; documents"], ["見積書", "みつもりしょ", "quotation"],
        ["請求書", "せいきゅうしょ", "invoice"], ["契約書", "けいやくしょ", "contract"], ["稟議", "りんぎ", "internal approval request"],
        ["決裁", "けっさい", "approval by an authorised person"], ["承認", "しょうにん", "approval"]
      ]],
      ["Schedules & money", [
        ["納期", "のうき", "delivery date"], ["締め切り", "しめきり", "deadline"], ["予算", "よさん", "budget"],
        ["売上", "うりあげ", "sales; revenue"], ["経費", "けいひ", "expenses"], ["出張", "しゅっちょう", "business trip"]
      ]],
      ["Working day", [
        ["出社", "しゅっしゃ", "coming to the office"], ["外出", "がいしゅつ", "out of the office"], ["直帰", "ちょっき", "going straight home from an outside visit"],
        ["在宅勤務", "ざいたくきんむ", "working from home"], ["残業", "ざんぎょう", "overtime"], ["有給休暇", "ゆうきゅうきゅうか", "paid leave"],
        ["名刺", "めいし", "business card"], ["内線", "ないせん", "extension line"], ["折り返し", "おりかえし", "calling back"],
        ["異動", "いどう", "internal transfer"], ["昇進", "しょうしん", "promotion"], ["退職", "たいしょく", "leaving a company; retirement"]
      ]]
    ],
  
    quiz: [
      { prompt: "An outside caller asks for your manager Tanaka, who is out. What do you say?", options: ["田中部長はいらっしゃいません。", "田中はただいま外出しております。", "田中さんは今いないです。", "田中部長はお出かけになっています。"], answer: 1, explanation: "To outsiders, refer to your own colleagues without titles or さん, and use humble おる." },
      { prompt: "Respectful (尊敬語) form of 見る:", options: ["ご覧になる", "拝見する", "見させる", "見ておる"], answer: 0, explanation: "ご覧になる raises the other person's action. 拝見する is humble, for your own action." },
      { prompt: "You will visit a client's office tomorrow. Which is correct?", options: ["明日、御社にいらっしゃいます。", "明日、御社に伺います。", "明日、御社にお行きになります。", "明日、御社に行かれます。"], answer: 1, explanation: "伺う is the humble form of 行く/訪ねる for your own visit." },
      { prompt: "Standard opening line of an email to a client:", options: ["いつもお世話になっております。", "お疲れさまです。", "ご苦労さまです。", "どうも。"], answer: 0, explanation: "お疲れさまです is for internal emails; ご苦労さま is for superiors to subordinates." },
      { prompt: "Which is double keigo (二重敬語)?", options: ["おっしゃいました", "おっしゃられました", "申しました", "申し上げました"], answer: 1, explanation: "おっしゃる is already respectful; adding られる doubles it." },
      { prompt: "A client gives you an instruction. The best reply is:", options: ["了解です。", "承知いたしました。", "オッケーです。", "分かった。"], answer: 1, explanation: "承知いたしました or かしこまりました is safest with clients and superiors." },
      { prompt: "In a written email, \"your company\" is:", options: ["貴社", "御社", "弊社", "当社"], answer: 0, explanation: "貴社 is written; 御社 is spoken; 弊社 and 当社 mean your own company." },
      { prompt: "A partner says 「一度持ち帰って検討いたします」. This means:", options: ["They have agreed.", "They will consider it internally; it is not a commitment.", "They have firmly refused.", "They will take the documents home tonight."], answer: 1, explanation: "It postpones the decision. Do not treat it as agreement; follow up later." },
      { prompt: "Which cushion word fits declining an invitation?", options: ["せっかくですが", "恐れ入りますが", "差し支えなければ", "お手数ですが"], answer: 0, explanation: "せっかくですが acknowledges the kindness before declining." },
      { prompt: "In 報連相, 相談 means:", options: ["Consulting before deciding", "Reporting results", "Sharing schedule changes", "Apologising"], answer: 0, explanation: "報告 = report, 連絡 = inform, 相談 = consult." },
      { prompt: "Formal phrase asking someone to check an attached quotation:", options: ["ご査収ください。", "ご覧になれ。", "拝見してください。", "いただいてください。"], answer: 0, explanation: "ご査収ください is used for documents such as quotations and invoices. 拝見 is humble and wrong for their action." },
      { prompt: "Leaving the office while colleagues are still working, you say:", options: ["お先に失礼します。", "ただいま戻りました。", "行ってらっしゃい。", "お帰りなさい。"], answer: 0, explanation: "Colleagues usually reply お疲れさまでした。" },
      { prompt: "Receiving a business card, you say:", options: ["頂戴いたします。", "ありがとう。", "どうも。", "拝見させて。"], answer: 0, explanation: "頂戴いたします is the humble \"I humbly receive it\"; receive with both hands." },
      { prompt: "Correct way to address an email to manager Yamada:", options: ["山田部長様", "営業部 部長 山田様", "山田さん部長", "部長山田さん様"], answer: 1, explanation: "A title already shows respect; avoid combining it with 様 after the name." },
      { prompt: "A caller's voice is hard to hear. What do you say?", options: ["聞こえません。", "お電話が少々遠いようなのですが。", "もっと大きい声で話して。", "何ですか。"], answer: 1, explanation: "Blaming the line rather than the speaker is the polite convention." }
    ]
  };