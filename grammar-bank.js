// Original explanations and examples. Level assignments are teaching estimates.
const grammarStudyTargets = { N5: 50, N4: 100, N3: 200, N2: 250, N1: 350 };
const grammarCategories = {
  foundations: "Sentence structure & forms",
  particles: "Particles & relationships",
  time: "Time, sequence & duration",
  conditions: "Conditions & concessions",
  reasons: "Reasons, results & purpose",
  stance: "Inference, judgment & emphasis",
  degree: "Degree, limits & comparison",
  actions: "Actions, change & aspect",
  social: "Requests, obligation & interaction",
  register: "Register & formal expressions"
};

function parseGrammarBank(text) {
  return text.trim().split("\n").map((line) => {
    const fields = line.trim().split("|");
    if (fields.length !== 7 || fields.some((value) => !value.trim()) || !grammarCategories[fields[0]]) {
      throw new Error(`Invalid authored grammar entry: ${line}`);
    }
    const [category, pattern, meaning, formation, explanation, example, translation] = fields;
    return { category, item: [pattern, meaning, `${formation}. ${explanation}`, example, translation] };
  });
}

const grammarBank = {
  N5: parseGrammarBank(`
particles|N と N|A and B (complete list)|Noun + と + noun|Use と to list the named items, unlike や which leaves the list open.|机といすがあります。|There are a desk and a chair.
particles|N や N|A, B and other things|Noun + や + noun|Give representative examples without claiming an exhaustive list.|店でパンや牛乳を買います。|I buy things such as bread and milk at the shop.
particles|N と V|Do with someone|Person + と + action|と marks a companion; it does not identify the location of the action.|姉と映画を見ます。|I watch a film with my older sister.
particles|N で（手段）|By; using|Means or tool + で + verb|Distinguish the instrument or transport from the place-of-action use of で.|バスで駅へ行きます。|I go to the station by bus.
particles|N へ|Toward; to|Destination + へ + movement verb|The particle へ is pronounced e; it emphasizes direction.|来月、大阪へ行きます。|I am going to Osaka next month.
particles|N から N まで|From … to …|Starting point + から; endpoint + まで|The endpoints can be places or times; まで itself does not mean a deadline.|九時から五時まで働きます。|I work from nine until five.
particles|N だけ|Only|Noun + だけ|Limit the statement to the named thing without adding an emotional judgment.|水だけ飲みます。|I drink only water.
particles|N ぐらい|About; approximately|Amount or duration + ぐらい|Use for an approximate quantity, not a precise clock time.|三十分ぐらい歩きます。|I walk for about thirty minutes.
foundations|N はどうですか|How is … ?|Topic + はどうですか|Ask for an impression; context can also make this a suggestion.|新しい学校はどうですか。|How is your new school?
foundations|N はどこですか|Where is … ?|Thing or place + はどこですか|Use this to locate something; it does not ask where an action occurs.|入口はどこですか。|Where is the entrance?
foundations|N は N でした|A was B|Noun or な-adjective + でした|Use でした for a polite past nominal predicate, not after an い-adjective.|昨日は休みでした。|Yesterday was a day off.
foundations|N は N ではありませんでした|A was not B|Noun or な-adjective + ではありませんでした|This is the polite past negative of a nominal predicate.|昨日は雨ではありませんでした。|It was not rainy yesterday.
foundations|い-adjective くなかったです|Was not …|Replace final い with くなかったです|The irregular adjective いい uses よくなかったです.|昨日は暑くなかったです。|It was not hot yesterday.
foundations|な-adjective で|And; adjective connection|な-adjective stem + で + next description|で joins nominal or な-adjective descriptions; it is not the location particle here.|この町は静かで、きれいです。|This town is quiet and beautiful.
foundations|い-adjective くて|And; adjective connection|Replace final い with くて|Join descriptions with a shared topic; いい becomes よくて.|この部屋は広くて、明るいです。|This room is spacious and bright.
actions|V た-form|Plain past or completed action|Ichidan: stem + た; godan follows て-form changes with た or だ|Irregular forms include した, 来た and 行った; plain past can also modify nouns.|昨日、新しい本を買った。|I bought a new book yesterday.
social|V ないでください|Please do not|ない-form + でください|Ask someone not to act; unlike てはいけない, this is framed as a request.|ここで走らないでください。|Please do not run here.
social|N をください|Please give me|Noun + をください|Request an item; for an action use the verb's て-form instead.|水をください。|Water, please.
actions|V に行く|Go to do|ます-stem + に + movement verb|に marks the purpose of going; a verbal noun such as 買い物 also works.|図書館へ本を借りに行きます。|I go to the library to borrow books.
time|V 前に|Before doing|Dictionary form + 前に; noun + の前に|The verb before 前 is dictionary form even when the main event is past.|寝る前に、歯を磨きます。|I brush my teeth before going to bed.
time|V た後で|After doing|た-form + 後で; noun + の後で|The prior event is completed before the next action.|夕飯を食べた後で、散歩します。|I take a walk after eating dinner.
time|Time ごろ|Around a time|Clock time + ごろ|Use ごろ for an approximate point in time, not the length of an activity.|七時ごろ帰ります。|I return home around seven.
degree|N より|Than|Comparison standard + より + adjective|より marks the standard against which another thing is compared.|電車はバスより速いです。|The train is faster than the bus.
degree|N のほうが|The more … one|Comparison noun + のほうが + adjective|Name the preferred or more strongly described side of a comparison.|私は紅茶のほうが好きです。|I prefer tea.
degree|N がいちばん|The most …|Group + で; selected item + がいちばん|Use a stated or understood group as the comparison range.|果物では、りんごがいちばん好きです。|Among fruits, I like apples best.
`),
  N4: parseGrammarBank(`
foundations|V 可能形|Can do|Godan: e-row + る; ichidan: stem + られる|する becomes できる and 来る becomes 来られる; the object may take が.|私は漢字が読めます。|I can read kanji.
foundations|V 受身形|Be acted upon|Godan: a-row + れる (う becomes われる); ichidan: stem + られる|する becomes される and 来る becomes 来られる; に often marks the agent.|この本は多くの人に読まれています。|This book is read by many people.
foundations|V 使役形|Make or let someone do|Godan: a-row + せる (う becomes わせる); ichidan: stem + させる|する becomes させる and 来る becomes 来させる; permission or compulsion depends on context.|母は子どもを公園で遊ばせました。|The mother let the child play in the park.
foundations|V 意向形|Let's; I shall|Godan: o-row + う; ichidan: stem + よう|する becomes しよう and 来る becomes 来よう; use this in plain suggestions.|少し休もう。|Let's take a short break.
foundations|V 命令形|Do it!|Godan: e-row ending; ichidan: stem + ろ|する becomes しろ and 来る becomes 来い; direct imperatives can sound harsh.|危ない、止まれ。|Danger—stop!
social|V な（禁止）|Don't do|Dictionary form + な|This strong prohibition is not the soft sentence-final な used in reflection.|ここに入るな。|Do not enter here.
foundations|V ば|If|Godan: e-row + ば; ichidan: stem + れば|Use for a condition; with action verbs, restrictions apply to requests in the result.|春になれば、暖かくなります。|When spring comes, it gets warmer.
conditions|〜なら|If it is …; as for|Plain form + なら; noun or な-adjective stem + なら|Take a fact or suggestion as the premise for advice.|京都へ行くなら、この寺がいいですよ。|If you are going to Kyoto, this temple is a good choice.
conditions|V と（条件）|Whenever; naturally when|Dictionary or ない-form + と|A regular result follows; do not use the result clause for a new request or intention.|このボタンを押すと、ドアが開きます。|Pressing this button opens the door.
conditions|〜ても（形容詞・名詞）|Even if it is …|い-adjective: くても; noun or な-adjective: でも|State that the result holds regardless of the described condition.|寒くても、窓を開けます。|I open the window even if it is cold.
social|V なくてもいい|Do not have to|Replace ない with なくてもいい|Remove an obligation rather than prohibit the action.|明日は来なくてもいいです。|You do not have to come tomorrow.
social|V ないといけない|Have to|ない-form + といけない|An everyday expression of necessity; do not confuse it with a prohibition.|もう帰らないといけません。|I have to go home now.
social|V なければいけない|Must do|Replace ない with なければいけない|Express an obligation; the negative condition literally says not doing is unacceptable.|薬を飲まなければいけません。|I must take the medicine.
social|V たほうがいい|Had better do|た-form + ほうがいい|Give advice; it may sound intrusive when directed to a superior.|今日は早く寝たほうがいいです。|You should go to bed early today.
social|V ないほうがいい|Had better not|ない-form + ほうがいい|Recommend avoiding an action, rather than describing a binding rule.|無理をしないほうがいいです。|You should not push yourself too hard.
actions|V てある|Has been done in preparation|Transitive て-form + ある|Focus on the result of someone's deliberate preparation, often with the affected thing marked が.|机に資料が置いてあります。|The materials have been placed on the desk.
actions|V てしまう（完了）|Finish completely|て-form + しまう|The completion use need not express regret; context supplies the attitude.|宿題は全部やってしまいました。|I have finished all my homework.
actions|V ちゃう・じゃう|Contracted てしまう|てしまう becomes ちゃう; でしまう becomes じゃう|Use in casual speech; retain the completion or regret meaning.|財布を忘れちゃった。|I went and forgot my wallet.
actions|V とく・どく|Contracted ておく|ておく becomes とく; でおく becomes どく|This spoken contraction keeps the preparation or maintained-state meaning.|切符は買っとくね。|I'll buy the tickets in advance.
actions|V ていく|Go on doing; change away from now|て-form + いく|It can describe movement away or development continuing from the present.|これからも勉強していきます。|I will keep studying from now on.
actions|V てくる|Come to; change toward now|て-form + くる|It can describe movement toward the speaker or a change reaching the present.|少し寒くなってきました。|It has started to get a little cold.
actions|V 始める|Start doing|ます-stem + 始める|Focus on the beginning of an activity, whether planned or observed.|弟はピアノを習い始めました。|My younger brother started learning piano.
actions|V 終わる|Finish doing|ます-stem + 終わる|Focus on completing an action rather than simply stopping it partway.|本を読み終わりました。|I finished reading the book.
actions|V 続ける|Continue doing|ます-stem + 続ける|Use when an action persists or is repeated over time.|毎日、日記を書き続けています。|I continue to write a diary every day.
actions|V 出す|Suddenly start doing|ます-stem + 出す|Often mark an abrupt or unplanned beginning; not every verb combines naturally.|急に雨が降り出しました。|It suddenly started raining.
actions|V すぎる|Do too much|ます-stem + すぎる; adjective stem + すぎる|Use for excess relative to a suitable amount.|昨日は食べすぎました。|I ate too much yesterday.
actions|い-adjective くなる|Become …|Replace final い with くなる|A change of state; いい uses よくなる.|天気がよくなりました。|The weather improved.
actions|N・な-adjective になる|Become …|Noun or な-adjective stem + になる|State the result of a change, not an action chosen to affect another object.|妹は先生になりました。|My younger sister became a teacher.
actions|い-adjective くする|Make …|Replace final い with くする|Describe intentionally changing a thing's quality.|音を小さくしてください。|Please turn the sound down.
actions|N・な-adjective にする|Make; choose|Noun or な-adjective stem + にする|The example expresses a choice; context can instead describe causing a state.|昼ご飯はうどんにします。|I will have udon for lunch.
social|V てあげる|Do a favor for someone|て-form + あげる|Describe an action benefiting someone else; avoid presenting unsolicited favors as superior generosity.|友だちに道を教えてあげました。|I helped my friend by giving directions.
social|V てくれる|Someone does for me or my group|て-form + くれる|Take the receiving side's perspective; the giver is the subject.|友だちが駅まで迎えに来てくれました。|My friend came to meet me at the station.
social|V てもらう|Receive someone's help|て-form + もらう|The receiver is the subject, and に can mark the person doing the favor.|先生に作文を見てもらいました。|I had my teacher look at my composition.
social|N にあげる|Give an item|Receiver + に; item + をあげる|Use あげる for giving away from the speaker's side.|妹に本をあげました。|I gave my younger sister a book.
social|N をくれる|Give an item to me|Giver + が; item + をくれる|The gift comes toward the speaker or the speaker's group.|姉が時計をくれました。|My older sister gave me a watch.
social|N にもらう|Receive an item|Giver + に or から; item + をもらう|The receiver is the subject; から is useful for an organization as giver.|友だちから手紙をもらいました。|I received a letter from a friend.
social|V ていただけませんか|Could you do … for me?|て-form + いただけませんか|An indirect, humble-perspective request; choose it when politeness is appropriate.|もう一度説明していただけませんか。|Could you explain it once more?
social|お V ください|Please do (respectful)|お + ます-stem + ください|Use with compatible verbs; irregular respectful requests include ご覧ください.|こちらでお待ちください。|Please wait here.
register|お V になる|Respectful action|お + ます-stem + になる|Raise the subject's status, not your own; some verbs have dedicated respectful forms.|先生はもうお帰りになりました。|The teacher has already gone home.
register|お V する|Humble action|お + ます-stem + する|Lower your own action when it concerns someone to whom you show respect.|駅までお送りします。|I will accompany you to the station.
register|いらっしゃる|Respectful go, come or be|Person + がいらっしゃる|The respectful ます-form is いらっしゃいます, not いらっしゃります.|先生は教室にいらっしゃいます。|The teacher is in the classroom.
register|召し上がる|Respectful eat or drink|Food or drink + を召し上がる|Use for a respected person's action, not your own.|何を召し上がりますか。|What would you like to eat or drink?
register|ご覧になる|Respectful see or watch|Object + をご覧になる|A dedicated respectful expression; avoid adding お before ご覧.|この写真をご覧になりましたか。|Have you seen this photograph?
register|伺う|Humbly visit or ask|Place + に伺う; question + を伺う|Context distinguishes visiting from asking or hearing.|明日、事務所に伺います。|I will visit your office tomorrow.
register|申す|Humbly say or be called|Name + と申す|A conventional self-introduction; do not use it to raise another person's name.|田中と申します。|My name is Tanaka.
foundations|普通形 と言う|Say that|Plain quotation + と言う|と marks quoted content; the quote may be direct speech or an indirect report.|彼は明日来ると言いました。|He said that he would come tomorrow.
stance|普通形 と思う|Think that|Plain predicate + と思う|Keep だ after nouns and な-adjectives inside the quoted thought.|あの店は便利だと思います。|I think that shop is convenient.
foundations|〜かどうか|Whether or not|Plain predicate + かどうか; omit nominal だ|Embed a yes/no question as part of a larger sentence.|行けるかどうか、まだ分かりません。|I still do not know whether I can go.
foundations|疑問詞 〜か|Embedded wh-question|Question word + plain predicate + か|Place a question inside a statement without using polite ですか in the embedded clause.|駅がどこにあるか知っていますか。|Do you know where the station is?
foundations|V ことができる|Can; be able to|Dictionary form + ことができる|Nominalize the action with こと; this can describe permission or practical possibility.|ここで切符を買うことができます。|You can buy tickets here.
foundations|V のが好きだ|Like doing|Dictionary form + のが好きだ|の turns the action into the thing liked; distinguish it from liking an ordinary noun.|私は料理を作るのが好きです。|I like cooking.
foundations|V のが上手だ|Be good at doing|Dictionary form + のが上手だ|Use a nominalized action to describe skill; avoid boasting about yourself with 上手.|彼女は絵を描くのが上手です。|She is good at drawing.
foundations|V のは〜だ|Doing … is …|Dictionary form + のは + description|Use の to make the action the topic of an evaluation.|毎日歩くのは体にいいです。|Walking every day is good for your health.
reasons|V ために（目的）|In order to|Dictionary form + ために; noun + のために|Usually use a controllable action and the same actor for purpose and main action.|留学するために、お金をためています。|I am saving money to study abroad.
reasons|V ように（目的）|So that|Dictionary or ない-form + ように|Often use potential or non-volitional predicates for the desired outcome.|忘れないように、紙に書きます。|I write it down so that I do not forget.
reasons|V のに使う|Use for doing|Dictionary form + のに + purpose-related predicate|Here のに marks a use, not a contrary expectation.|このはさみは紙を切るのに使います。|I use these scissors to cut paper.
time|V とき|When doing|Plain adnominal form + とき; noun + のとき|Dictionary versus た-form indicates the action's relation to the time described.|道を渡るとき、左右を見ます。|I look both ways when crossing the road.
social|V たらどうですか|Why don't you do … ?|た-form + らどうですか|Suggest a possible action; tone matters because unsolicited advice can sound critical.|少し休んだらどうですか。|Why don't you take a short break?
time|N の間|Throughout a period|Noun + の間; ongoing predicate + 間|Describe a state or action continuing across the period.|夏休みの間、祖母の家にいました。|I stayed at my grandmother's during the summer vacation.
time|N の間に|At some point during|Noun + の間に; ongoing predicate + 間に|A bounded event happens within the period, not necessarily throughout it.|休みの間に、この本を読みます。|I will read this book during the break.
time|V てから|After doing|て-form + から|Use for an ordered sequence where the first action is completed before the next.|手を洗ってから、ご飯を食べます。|I wash my hands before eating.
time|N までに|By a deadline|Time expression + までに|The action finishes no later than the deadline; contrast continuous まで.|金曜日までに、返してください。|Please return it by Friday.
conditions|〜のに（意外）|Although; unexpectedly|Plain form + のに; nominal predicates use なのに|Express a result that conflicts with an expectation, often with surprise or complaint.|日曜日なのに、仕事があります。|Although it is Sunday, I have work.
conditions|〜てもかまわない|It does not matter if|て-form + もかまわない|Give permission by saying there is no objection.|ここに座ってもかまいません。|You may sit here.
degree|N しか〜ない|Nothing but; only|Noun + しか + negative predicate|Always keep a negative predicate; the meaning limits the available options.|百円しかありません。|I have only one hundred yen.
degree|〜ほど（程度）|To the extent that|Predicate or noun + ほど|Indicate degree; the example is an approximate extent of feeling, not a comparison.|歩けないほど疲れました。|I am so tired that I cannot walk.
degree|N ほど〜ない|Not as … as|Standard noun + ほど + negative description|Use a negative predicate for a lower degree than the standard.|この町は東京ほど大きくありません。|This town is not as large as Tokyo.
degree|〜すぎて|So excessively … that|ます-stem or adjective stem + すぎて|Join an excess to its consequence, often an undesirable one.|荷物が重すぎて、持てません。|The luggage is too heavy for me to carry.
stance|〜んです|Explanatory background|Plain form + んです; nominal predicates use なんです|Explain circumstances or seek an explanation; not every statement needs this ending.|明日は試験なんです。|The thing is, I have an exam tomorrow.
stance|〜でしょう|Probably; right?|Plain predicate + でしょう; omit nominal だ|Use context and intonation to distinguish a prediction from seeking agreement.|明日は晴れるでしょう。|It will probably be sunny tomorrow.
stance|〜たかもしれない|May have done|Past plain predicate + かもしれない|Put past tense in the embedded predicate when the uncertainty concerns an earlier action.|彼はもう帰ったかもしれません。|He may already have gone home.
stance|〜そうに見える|Look as if|Appearance そう + に見える|Use a verb or adjective stem suited to appearance そう; this is not hearsay そうだ.|彼は眠そうに見えます。|He looks sleepy.
stance|〜ように見える|Appear to be|Adnominal predicate + ように見える|Use noun + の and な-adjective + な before よう; infer from visual evidence.|この家は誰も住んでいないように見えます。|This house looks unoccupied.
actions|〜がる（感情・希望）|Show signs of feeling or wanting|たい-form stem or compatible emotion adjective stem + がる|Describe another person's observable feelings; 欲しい becomes 欲しがる rather than directly asserting private desire.|子どもがおもちゃを欲しがっています。|The child is showing that they want a toy.
social|V てほしい|Want someone to do|Person + に; て-form + ほしい|Express your wish about another person's action; it is not automatically a polite request.|先生にもう一度説明してほしいです。|I want the teacher to explain it again.
social|V させてください|Please let me do|Causative て-form + ください|Ask permission for your own action; this is not a request to force someone else.|私にも手伝わせてください。|Please let me help too.
social|V ましょうか|Shall I … ?|ます-stem + ましょうか|Offer your help; context differs from inviting someone with ませんか.|荷物を持ちましょうか。|Shall I carry your luggage?
particles|N についての N|Noun about something|Topic noun + についての + noun|Use の to make the topic expression modify a following noun.|日本についての本を読みました。|I read a book about Japan.
particles|N という N|A … called …|Name or quoted label + という + noun|Introduce an unfamiliar name or label, rather than state that two nouns are identical.|春という名前の店です。|It is a shop called Haru.
particles|N でも（提案）|Something like; for example|Noun + でも + suggestion|Offer a representative option casually; this is not the concessive meaning even if.|お茶でも飲みませんか。|Would you like some tea or something?
`),
  N3: parseGrammarBank(`
time|V 最中に|In the middle of|ている最中に; noun + の最中に|An event interrupts an ongoing activity; often the interruption is unwelcome.|会議の最中に、電話が鳴りました。|The phone rang in the middle of the meeting.
time|V かける|Half-do; be about to|ます-stem + かける|Mark an incomplete or incipient action; the resulting noun often takes かけの.|読みかけの本を机に置いた。|I put the half-read book on the desk.
time|V たとたんに|Just as; the instant|た-form + とたんに|The next event occurs immediately and is often unexpected; avoid using it for a planned request.|外に出たとたんに、雨が降り始めた。|The instant I went outside, it started to rain.
time|V て以来|Ever since|て-form + 以来|The later state continues from the starting event to the reference time.|この町に来て以来、自転車で通勤している。|Ever since I came to this town, I have cycled to work.
time|V てからでないと|Not unless first|て-form + からでないと + negative result|Make the earlier event a necessary prerequisite.|予約してからでないと、入れません。|You cannot enter without making a reservation first.
time|V ているところだ|Be in the process of|ている + ところだ|Locate the action at the moment it is underway, rather than merely describe a habit.|今、資料を調べているところです。|I am in the middle of looking into the materials now.
time|N のうちに|While still; within|Noun + のうちに; adjective adnominal form + うちに|Act before the opportunity or state ends.|学生のうちに、いろいろな経験をしたい。|I want to have varied experiences while I am still a student.
time|V ないうちに|Before something happens|ない-form + うちに|The negative state is still true; act before the unwanted event occurs.|雨が降らないうちに帰ろう。|Let's go home before it rains.
time|V たばかりなのに|Although only just done|た-form + ばかりなのに|Contrast a recently completed event with an unexpected subsequent situation.|買ったばかりなのに、もう壊れた。|Although I only just bought it, it has already broken.
time|N おきに|At intervals of|Duration or distance + おきに|State regular spacing; interpret date intervals carefully instead of assuming every case means the next day.|バスは十分おきに来ます。|A bus comes every ten minutes.
conditions|〜さえ〜ば|If only; as long as|Noun + さえ + conditional predicate|Present one condition as sufficient, usually leaving other factors aside.|住所さえ分かれば、手紙を送れます。|As long as I know the address, I can send a letter.
conditions|〜たとしても|Even if hypothetically|た-form + としても|Grant a hypothetical event without accepting its expected consequence.|今出発したとしても、間に合わない。|Even if we left now, we would not make it.
conditions|〜ても始まらない|It is no use doing|て-form + も始まらない|An action will not improve matters; often encourage a constructive alternative.|心配しても始まらないので、調べてみよう。|Worrying gets us nowhere, so let's investigate.
conditions|〜としたら|If we suppose|Plain predicate + としたら; nominal predicates retain だ|Introduce a hypothetical premise rather than report an established fact.|一週間休めるとしたら、どこへ行きたいですか。|If you could take a week off, where would you want to go?
conditions|〜ば〜ほど|The more … the more|Conditional verb + dictionary form + ほど|Describe linked changes; adjectives have corresponding repeated forms.|練習すればするほど、上手になる。|The more you practise, the better you get.
conditions|〜としても（譲歩）|Even assuming|Plain predicate + としても; nouns use だとしても|A concession grants a premise while rejecting an inference or expectation.|忙しいとしても、連絡はできるはずだ。|Even if they are busy, they should be able to get in touch.
conditions|〜くせに|Even though; despite|Adnominal predicate + くせに; noun + の|Express blame or criticism, so avoid it in neutral or respectful descriptions.|知っているくせに、教えてくれない。|They know but will not tell me.
conditions|〜わりに|Considering; for|Adnominal predicate + わりに; noun + の|The result differs from what the stated standard would suggest.|この店は安いわりに、おいしい。|This restaurant is good considering how inexpensive it is.
conditions|〜にしては|For; considering it is|Plain form + にしては; nouns attach directly|Judge against a particular standard and find the result unusual.|初めてにしては、よくできています。|It is very well done for a first attempt.
conditions|たとえ〜ても|Even if|たとえ + concessive ても predicate|Emphasize that the result will not change under a hypothetical condition.|たとえ失敗しても、また挑戦します。|Even if I fail, I will try again.
reasons|〜ために（原因）|Because of; owing to|Adnominal predicate + ために; noun + の|The causal use often occurs in formal reports and need not express anyone's intention.|事故のために、道が混んでいる。|The road is congested because of an accident.
reasons|〜によると|According to a source|Information source + によると|Often pair with a reporting ending such as そうだ; the source is not the cause.|予報によると、明日は雪だそうです。|According to the forecast, it will snow tomorrow.
reasons|〜による N|A noun caused or produced by|Noun + による + noun|This adnominal form can mark a cause, means or creator; context selects the meaning.|台風による被害を調べています。|We are investigating damage caused by the typhoon.
reasons|〜ことから|From the fact that|Adnominal predicate + ことから|Give evidence for a conclusion or explain the origin of a name.|形が星に似ていることから、この名がついた。|It got this name because its shape resembles a star.
reasons|〜ものだから|Because; the thing is|Adnominal predicate + ものだから; nominal forms use な|Offer an explanatory reason, often for an unexpected action or excuse.|道が混んでいたものだから、遅れました。|I was late because the road was congested.
reasons|〜おかげか|Perhaps thanks to|Adnominal predicate + おかげか; noun + の|Suggest rather than assert a beneficial cause.|薬のおかげか、少し楽になった。|Perhaps thanks to the medicine, I feel a little better.
reasons|〜せいか|Perhaps because of|Adnominal predicate + せいか; noun + の|Suggest an undesirable cause without claiming certainty.|寝不足のせいか、集中できない。|Perhaps because of insufficient sleep, I cannot concentrate.
reasons|〜ようにする（調整）|Make sure that|Dictionary or ない-form + ようにする|Arrange conditions to obtain an outcome, not just describe a personal habit.|誰でも読めるように、字を大きくしました。|I made the text larger so that anyone could read it.
reasons|〜ための N|A noun for a purpose|Dictionary form or noun + の + ための + noun|Make the purpose phrase modify a thing rather than a whole action.|これは漢字を覚えるためのカードです。|These are cards for memorizing kanji.
reasons|〜に役立つ|Be useful for|Dictionary form + のに役立つ; noun + に役立つ|Connect a resource to its practical use.|この辞書は論文を読むのに役立ちます。|This dictionary is useful for reading papers.
stance|〜わけだ|That explains it; naturally|Adnominal predicate + わけだ; noun + な|Draw a reasonable conclusion from known facts rather than state an unrelated guess.|五年住んでいたのですね。詳しいわけです。|So you lived there for five years. That explains why you know it well.
stance|〜わけがない|There is no way|Adnominal predicate + わけがない; noun + な|Express strong denial based on the speaker's judgment.|こんな量を一人で食べられるわけがない。|There is no way one person could eat this much.
stance|〜はずがない|Cannot be expected; surely not|Adnominal predicate + はずがない; noun + の|Deny a possibility based on reasons or expectations.|今日は休館日だから、開いているはずがない。|It is a closing day, so it cannot be open.
stance|〜はずだった|Was supposed to|Adnominal predicate + はずだった|A past expectation may be contradicted by what actually happened.|九時に着くはずだったが、電車が遅れた。|I was supposed to arrive at nine, but the train was delayed.
stance|〜に決まっている|Must be; obviously|Plain predicate + に決まっている; omit nominal だ|A strong subjective assertion, often more emotional than an evidence-based inference.|そんなに急いだら、危ないに決まっている。|Of course it is dangerous if you rush like that.
stance|〜とは限らない|Not necessarily|Plain predicate + とは限らない|Reject a universal claim without asserting that its opposite is always true.|高い物がよいとは限りません。|Expensive things are not necessarily good.
stance|〜ということだ（伝聞）|I hear that; it is reported|Plain predicate + ということだ|Report information; context distinguishes hearsay from explaining a conclusion.|連絡によると、会議は中止だということです。|According to the message, the meeting has been cancelled.
stance|〜ということだ（結論）|That means|Plain predicate + ということだ|Rephrase what facts imply, rather than cite a source.|三人で三千円なら、一人千円ということです。|If it is three thousand yen for three people, that means one thousand each.
stance|〜みたいだ|Seems; like (conversational)|Plain form or noun + みたいだ; omit nominal だ|A colloquial inference or resemblance; avoid using it as formal written style.|あの雲は魚みたいです。|That cloud looks like a fish.
stance|〜らしい（典型）|Characteristic of|Noun + らしい|Describe a quality expected of a type; distinguish this from reported-information らしい.|今日は春らしい暖かい日です。|Today is a warm, spring-like day.
degree|N ばかり|Nothing but; always|Noun + ばかり; て-form + ばかりいる|Often express dissatisfaction about an overly narrow or repeated activity.|弟はゲームばかりしています。|My younger brother does nothing but play games.
degree|〜だけでなく|Not only|Plain predicate or noun + だけでなく|Add a second fact, often using も in the added clause.|この店は安いだけでなく、おいしい。|This restaurant is not only inexpensive but also good.
degree|〜ばかりでなく|Not only … but also|Adnominal predicate or noun + ばかりでなく|Extend the statement; do not confuse it with recently completed たばかり.|彼は英語ばかりでなく、中国語も話す。|He speaks not only English but also Chinese.
degree|N さえ|Even|Noun + さえ; another particle may precede さえ|Select an extreme example to imply a broader statement.|忙しくて、昼ご飯を食べる時間さえない。|I am so busy I do not even have time for lunch.
degree|N こそ|Precisely; it is … that|Noun + こそ|Emphasize the focal item; it is not normally a negative-polarity expression.|今こそ、始める時です。|Now is precisely the time to begin.
degree|N くらい（最低限）|At least; something as small as|Noun + くらい|Minimize the significance or difficulty of an example; tone can sound dismissive.|名前くらいは覚えてください。|Please at least remember the name.
degree|〜ほど（比喩）|So … that|Adnominal predicate + ほど|Use an exaggerated or imagined state to convey degree, without asserting it literally happened.|声が出ないほど驚いた。|I was so surprised I could not speak.
degree|〜一方だ|Keep increasingly …|Dictionary form + 一方だ|Describe a one-directional change, often undesirable; not a contrasting connector here.|修理費は増える一方です。|Repair costs keep increasing.
degree|〜につれて|As; along with a change|Dictionary form or change noun + につれて|Both sides normally describe a gradual, linked change.|年を取るにつれて、好みが変わった。|My preferences changed as I grew older.
degree|N に比べて|Compared with|Comparison standard + に比べて|Explicitly introduce a comparison; no negative predicate is required.|去年に比べて、雨が多い。|There is more rain than last year.
actions|V 切る|Do completely|ます-stem + 切る|Express full completion or reaching an extreme, not merely stopping an action.|長い小説を読み切った。|I read the long novel all the way through.
actions|V 切れない|Cannot finish completely|ます-stem + 切れない|The potential negative describes incomplete ability to finish the action.|料理が多くて、食べ切れない。|There is so much food that I cannot finish it.
actions|V 込む|Into; thoroughly|ます-stem + 込む|A lexical compound whose meaning depends on the verb; the example means entering deeply or suddenly.|猫が箱に飛び込んだ。|The cat jumped into the box.
actions|V 合う|Do mutually|ます-stem + 合う|The participants perform reciprocal actions; not every action verb combines naturally.|困った時は助け合おう。|Let's help each other when things are difficult.
actions|V 直す|Do again to correct|ます-stem + 直す|Repeat an action to fix or improve it.|名前を間違えたので、書き直した。|I wrote it again because I had got the name wrong.
actions|V っぱなし|Leave done; keep doing|ます-stem + っぱなし|Often describe neglecting a follow-up action, with a negative evaluation.|電気をつけっぱなしにしないで。|Do not leave the lights on.
actions|V まま|While remaining in a state|た-form + まま; noun + のまま|A state remains unchanged during another action.|靴を履いたまま、部屋に入らないで。|Do not enter the room with your shoes on.
actions|V ずに|Without doing|Replace ない with ずに; する becomes せずに|Express an omitted action; often interchangeable with ないで in this use.|朝ご飯を食べずに出かけた。|I went out without eating breakfast.
actions|V ないで（付帯）|Without doing|ない-form + で + main action|The main action occurs without the first action; distinguish a negative request ending.|傘を持たないで出かけた。|I went out without taking an umbrella.
actions|V てばかりいる|Keep doing nothing but|て-form + ばかりいる|Repeated or continuous behavior is often judged negatively.|休んでばかりいないで、少し歩こう。|Let's walk a little instead of doing nothing but resting.
social|V ようとする|Try to; be about to|Volitional form + とする|Describe an attempt or incipient action, which may be interrupted.|出かけようとした時、電話が鳴った。|The phone rang just as I was about to go out.
social|V ようとしない|Make no attempt to|Volitional form + としない|Describe unwillingness or lack of an attempt, not inability.|彼は理由を説明しようとしない。|He makes no attempt to explain the reason.
social|V ことはない|There is no need to|Dictionary form + ことはない|Reassure someone that the action is unnecessary; not the experience pattern たことがない.|そんなに急ぐことはありません。|There is no need to hurry so much.
social|V べきだ|Should; ought to|Dictionary form + べきだ; する may become すべきだ|A normative judgment stronger than a gentle suggestion; not every personal wish is an obligation.|約束は守るべきです。|You should keep promises.
social|V べきではない|Should not|Dictionary form + べきではない|Advise against an action as inappropriate; it is not formed with ないべき.|人の話をすぐ否定するべきではない。|You should not immediately reject what others say.
social|V ことになった|It was decided that|Dictionary or ない-form + ことになった|Present an arrangement without emphasizing the speaker's personal decision.|来月、転勤することになりました。|It has been decided that I will transfer next month.
social|V ように言う|Tell someone to|Dictionary or ない-form + ように言う|Report instructions indirectly; the person instructed is commonly marked に.|先生は学生に早く来るように言った。|The teacher told the students to come early.
social|V させてもらう|Be allowed to do|Causative て-form + もらう|Present permission as a benefit received, rather than simply make a causative statement.|今日は早く帰らせてもらいました。|I was allowed to go home early today.
social|V てもらいたい|Would like someone to do|Person + に; て-form + もらいたい|Express a desire to receive an action as help; the request may still sound direct.|詳しい人に説明してもらいたいです。|I would like someone knowledgeable to explain it.
social|V てくれないか|Would you do … ?|て-form + くれないか|A familiar request, not a respectful form for strangers or superiors.|少し手伝ってくれないか。|Could you help me a little?
particles|N として|As; in the capacity of|Role noun + として|Identify a role or standpoint, rather than transform the subject into that role.|彼は医者として働いている。|He works as a doctor.
particles|N にとって|For; from the standpoint of|Person or group + にとって|Introduce whose evaluation or interest is relevant.|私にとって、この写真は宝物です。|For me, this photograph is a treasure.
particles|N に関して|Concerning|Topic noun + に関して|A more formal topic marker than について; use に関する before a noun.|料金に関して質問があります。|I have a question concerning the fee.
particles|N を中心に|Centered on|Center or focus noun + を中心に|Describe the focus around which something is organized or distributed.|駅を中心に店が増えている。|Shops are increasing around the station.
particles|N をはじめ|Starting with; including|Representative noun + をはじめ|Introduce a representative example of a larger group.|校長をはじめ、先生方が参加した。|The teachers, including the principal, participated.
particles|N において|In; at (formal)|Place, time or field + において|A written or formal setting marker; use における before a noun.|式は大ホールにおいて行われます。|The ceremony will be held in the main hall.
particles|N からいうと|From the standpoint of|Criterion noun + からいうと|Frame a judgment by an explicit perspective or standard.|値段からいうと、この店がいい。|In terms of price, this shop is good.
particles|N の代わりに|Instead of; in exchange for|Noun + の代わりに; adnominal predicate + 代わりに|The example uses substitution; context can also show compensation.|車の代わりに、自転車を使います。|I use a bicycle instead of a car.
particles|N 向け|Intended for|Audience noun + 向け; 向けの before a noun|Describe an intended target audience rather than mere suitability.|これは子ども向けの本です。|This is a book intended for children.
particles|N 向き|Suitable for|Audience or purpose noun + 向き|Suitability is a judgment and does not necessarily show the maker's intended audience.|この靴は山歩き向きです。|These shoes are suitable for hiking.
reasons|〜上に|In addition to|Adnominal predicate + 上に; noun + の or である|Add a fact of the same positive or negative orientation, not an ordered event.|この部屋は広い上に、駅にも近い。|This room is spacious and also close to the station.
particles|N に加えて|In addition to|Noun + に加えて|Add a further element to an existing set or condition.|雨に加えて、風も強くなった。|In addition to the rain, the wind grew stronger.
particles|N とともに|Together with|Noun + とともに|The example describes joint action; the expression can also connect related changes.|家族とともに、新しい町へ移った。|I moved to a new town with my family.
particles|N に反して|Contrary to|Expectation or rule noun + に反して|A fact opposes what was expected or prescribed.|予想に反して、試験は易しかった。|Contrary to expectations, the exam was easy.
stance|〜っけ|Was it … ?; remind me|Plain or selected polite predicate + っけ|A conversational request to recall information once known; not a new factual question in formal writing.|会議は明日だっけ。|Was the meeting tomorrow?
stance|〜っぽい（様子）|Have a … quality|Noun or selected adjective stem + っぽい|A conversational impression; not a completely productive adjective-forming rule.|この服は子どもっぽい。|These clothes look childish.
degree|い-adjective さ|Nominal degree of a quality|Replace final い with さ; な-adjective stem + さ|A noun names the degree or quality; distinguish experience-based み.|この山の高さを調べた。|I looked up the height of this mountain.
degree|い-adjective み|Felt or perceived quality|Selected adjective stem + み|A restricted noun-forming suffix, common in 痛み, 深み and 温かみ.|この文章には温かみがある。|This piece of writing has warmth.
actions|V たて|Freshly done|ます-stem + たて; たての before a noun|Use with compatible newly completed changes such as cooking or arrival.|焼きたてのパンを買った。|I bought freshly baked bread.
actions|V たがる|Show a wish to do|ます-stem + たがる|Describe observable desire in another person; avoid treating it as direct access to private thought.|弟は新しい自転車に乗りたがっている。|My younger brother is showing that he wants to ride the new bicycle.
actions|V たらいい|Would be good if|た-form + らいい|Depending on context, express advice, a wish or ask what action is appropriate.|どこで切符を買ったらいいですか。|Where should I buy tickets?
actions|V ばいい|All one needs to do|Conditional form + いい|Present a sufficient action or ask for guidance; tone may be dismissive without context.|分からなければ、受付で聞けばいいです。|If you do not know, you can ask at reception.
social|V なくちゃ|Gotta; have to|Replace ない with なくちゃ|A spoken shortened obligation, commonly with the rest of いけない omitted.|もう行かなくちゃ。|I have to go now.
social|V なきゃ|Have to (casual)|Replace ない with なきゃ|A contraction of なければ, typically implying いけない or ならない.|明日は早く起きなきゃ。|I have to get up early tomorrow.
social|V てごらん|Try doing (familiar advice)|て-form + ごらん|A familiar suggestion usually addressed to children or someone junior; not respectful permission.|この問題を解いてごらん。|Try solving this problem.
social|V てちょうだい|Please do (familiar)|て-form + ちょうだい|A familiar request, often from an adult to a child; not an all-purpose polite request.|帰ったら、連絡してちょうだい。|Please get in touch when you get home.
social|V なさい|Do (instruction)|ます-stem + なさい|A directive often from a teacher or parent; not the respectful request お〜ください.|答えをここに書きなさい。|Write the answer here.
conditions|〜ところが|However; unexpectedly|Completed statement + ところが + contrary fact|A sentence connector reporting an actual surprising outcome, not a hypothetical condition.|早く出た。ところが、道が混んでいた。|I left early. However, the road was congested.
reasons|〜そこで|So; taking action in response|Situation statement + そこで + action|The following clause is typically a deliberate response to the situation.|雨が強くなった。そこで、店で待つことにした。|The rain grew heavy, so I decided to wait in a shop.
conditions|〜それでも|Even so|Concessive situation + それでも + conclusion|The second statement persists despite the first situation.|難しい仕事だ。それでも、挑戦したい。|It is a difficult job. Even so, I want to try.
`),
  N2: parseGrammarBank(`
time|V 次第|As soon as ready|ます-stem + 次第|A planned follow-up occurs promptly after the first action; not an account of a past coincidence.|準備ができ次第、出発します。|We will depart as soon as preparations are complete.
time|V た末に|After much; in the end|た-form + 末に; noun + の末に|A result follows a long or difficult process, not an ordinary brief sequence.|何度も話し合った末に、合意した。|After repeated discussions, we reached agreement.
time|V あげく|After all that, unfortunately|た-form + あげく; noun + のあげく|Typically end a troublesome process with an undesirable result.|長く待ったあげく、診察は中止になった。|After a long wait, the consultation was cancelled.
time|V たかと思うと|Just when; no sooner|た-form + かと思うと|Describe a rapid surprising change, generally not your own intentional sequence.|晴れたかと思うと、また雨になった。|Just when it cleared up, it started raining again.
time|V たかと思ったら|Just after; then suddenly|た-form + かと思ったら|The speaker perceives a quick transition, often unexpected.|子どもは寝たかと思ったら、すぐ起きた。|Just when I thought the child had fallen asleep, they woke up.
time|V か〜ないかのうちに|Almost before; just as|Dictionary form + か + ない-form + かのうちに|Show two events so close that the first may not have fully finished.|席に着くか着かないかのうちに、名前を呼ばれた。|Almost before I had sat down, my name was called.
time|V て初めて|Only after doing|て-form + 初めて|The first event makes a realization or experience possible for the first time.|一人で暮らして初めて、家事の大変さが分かった。|Only after living alone did I understand how hard housework is.
time|V 上で（場面）|In doing; in the process of|Dictionary form + 上で|State a relevant consideration in an activity; contrast past た上で, after doing.|研究を進める上で、記録は重要です。|Records are important when carrying out research.
time|V に先立って|Prior to|Noun or dictionary form + に先立って|Formal introduction of preparation before an important event.|開会に先立って、注意事項を説明します。|Before opening, we will explain the precautions.
time|N を契機に|Taking as an opportunity|Event noun + を契機に|An event triggers the start of a wider change or new course.|引っ越しを契機に、生活を見直した。|Moving prompted me to reconsider my lifestyle.
time|N をきっかけに|Prompted by|Event noun + をきっかけに|A relatively accessible expression for the initial trigger of an activity.|旅行をきっかけに、日本語を学び始めた。|A trip prompted me to start learning Japanese.
time|N を機に|On the occasion of|Event noun + を機に|An event is used as the chance to make a deliberate change.|退職を機に、故郷へ戻った。|I returned to my hometown on retiring.
time|N 以来|Since an event|Time or event noun + 以来|A state or pattern continues from that point to the reference time.|卒業以来、毎年先生に会っている。|Since graduation, I have met my teacher every year.
time|V つつある|Be in the process of changing|ます-stem + つつある|A formal description of an ongoing change, not every ordinary ongoing action.|町の人口は減りつつあります。|The town's population is declining.
time|V つつ|While doing|ます-stem + つつ|A written simultaneous-action connector; the main clause carries the focal action.|地図を見つつ、道を確かめた。|I checked the route while looking at the map.
conditions|〜からといって|Just because|Plain form + からといって|Reject an overgeneralized conclusion; often follow with a negative or limiting claim.|安いからといって、必要のない物は買わない。|I do not buy unnecessary things just because they are cheap.
conditions|〜からには|Now that; since|Plain predicate + からには; nouns often use である|Accept a premise and infer a commitment or expectation.|引き受けたからには、最後までやります。|Now that I have accepted, I will see it through.
conditions|〜以上は|Since; now that|Plain adnominal predicate + 以上は; nouns often use である|A stated premise entails responsibility or a logical consequence.|参加する以上は、規則を守ってください。|If you participate, you must follow the rules.
conditions|〜上は|Now that; since|Dictionary or た-form + 上は|A formal premise followed by resolve or an obligation.|決めた上は、迷わず進もう。|Now that we have decided, let's move forward without hesitation.
conditions|〜ないことには|Unless first|ない-form + ことには + negative result|Make a condition essential to knowing or achieving the result.|実物を見ないことには、判断できません。|I cannot judge without seeing the real thing.
conditions|〜ものなら（可能）|If it were possible|Potential dictionary form + ものなら|Introduce a difficult or unlikely wish; distinguish volitional + ものなら warnings.|戻れるものなら、あの日に戻りたい。|If I could, I would like to return to that day.
conditions|〜にせよ|Even if; whether|Plain form or noun + にせよ|A formal concession leaves the main conclusion unchanged.|冗談にせよ、その言い方はよくない。|Even if it is a joke, that way of saying it is inappropriate.
conditions|〜にしろ|Even if; whatever the case|Plain form or noun + にしろ|Concede a situation while asserting a requirement or judgment.|忙しいにしろ、一言連絡してほしい。|Even if you are busy, I want you to send a brief message.
conditions|〜にしても|Even allowing for|Plain form or noun + にしても|Grant a premise but judge something excessive or otherwise surprising.|初めてにしても、準備が足りない。|Even allowing for it being the first time, the preparation is insufficient.
conditions|〜にもかかわらず（名詞）|Despite a noun condition|Noun + にもかかわらず|The concessive relation contradicts an expectation and suits formal reports.|悪天候にもかかわらず、大会は開催された。|Despite bad weather, the event was held.
conditions|〜とはいうものの|Although it is said|Plain predicate or noun + とはいうものの|Acknowledge a description and then qualify it with a contrary consideration.|春とはいうものの、朝は冷えます。|Although it is spring, mornings are cold.
conditions|〜ながらも|Although; while admitting|ます-stem, adjective or noun + ながらも|A written concession, not simultaneous ながら; common with states of knowledge or emotion.|小さいながらも、使いやすい家です。|Although small, it is an easy-to-use home.
conditions|〜つつも|Although doing or knowing|ます-stem + つつも|Acknowledge an awareness or intention that conflicts with actual behavior.|悪いと知りつつも、約束を破ってしまった。|Although I knew it was wrong, I broke the promise.
conditions|〜たところで|Even if one did|た-form + ところで|Usually predict an insufficient or futile result; this is not a completed-time marker.|今から急いだところで、終電には間に合わない。|Even if I hurried now, I would not catch the last train.
conditions|〜としては|For; in the role of|Noun + としては|Frame an evaluation by a role or standard; unlike にとって, it may assess performance in that role.|初心者としては、よくできています。|It is well done for a beginner.
reasons|N に基づいて|Based on|Evidence or standard noun + に基づいて|Show the basis followed when forming a judgment or plan.|資料に基づいて、報告書を書いた。|I wrote the report based on the materials.
reasons|N に従って|Following; in accordance with|Noun or dictionary form + に従って|The example follows instructions; the construction can also express linked change.|説明書に従って、組み立ててください。|Please assemble it according to the instructions.
reasons|N に沿って|In line with; along|Noun + に沿って|Follow a route or framework; it does not imply reacting to changing demand.|計画に沿って、作業を進めます。|We will proceed with the work in line with the plan.
reasons|N のもとで|Under a condition or authority|Noun + のもとで|Identify the supervision or conditions within which an action occurs.|専門家の指導のもとで、訓練した。|I trained under expert supervision.
reasons|N のもとに|Under; in the name of|Noun + のもとに|Often express an organizing principle, slogan or authority.|平等の名のもとに、制度を見直した。|The system was reviewed in the name of equality.
reasons|N を通して|Through; throughout|Noun + を通して|Indicate a medium or a whole span; context selects which.|活動を通して、多くの友人ができた。|Through the activity, I made many friends.
reasons|N をめぐって|Over; concerning a disputed focus|Noun + をめぐって|Often introduce discussion, competition or dispute, not a neutral topic alone.|新制度をめぐって、議論が続いている。|Debate continues over the new system.
reasons|N につき（理由）|Due to (notice)|Noun + につき|A concise formal reason, common on signs; distinguish per-unit につき.|工事中につき、通行できません。|Passage is not permitted due to construction.
reasons|〜ばかりに|Simply because; unfortunately|Adnominal predicate + ばかりに|Attribute an undesirable result to one action or condition, often with regret.|一度うそをついたばかりに、信用を失った。|Simply because I lied once, I lost their trust.
reasons|〜だけに|Precisely because|Adnominal predicate or noun + だけに|A strong reason makes the result particularly understandable or disappointing.|期待していただけに、残念でした。|Precisely because I had high expectations, I was disappointed.
reasons|〜だけのことはある|Be worth; as expected|Adnominal predicate or noun + だけのことはある|Evaluate a result as consistent with effort, price or reputation.|高いだけのことはあって、丈夫です。|It is sturdy, as one would expect from the price.
reasons|〜ことだし|Since, among other reasons|Plain predicate + ことだし; nouns use な or である|Offer one reason as enough to support a suggestion or decision.|雨もやんだことだし、出かけよう。|Since the rain has stopped, let's go out.
reasons|〜ところから|From the fact that|Adnominal predicate + ところから|Explain the basis of a conclusion or origin of a name.|形が船に似ているところから、この名がついた。|It got this name from its resemblance to a boat.
reasons|〜に応えて|In response to|Request, expectation or support noun + に応えて|Respond to someone else's hopes or demands with action.|声援に応えて、選手は手を振った。|Responding to the cheers, the athlete waved.
reasons|N をもとに|Using as source material|Noun + をもとに|Create something from a source rather than strictly obey a rule.|実話をもとに、映画を作った。|They made a film based on a true story.
stance|〜に相違ない|There is no doubt|Plain predicate + に相違ない; omit nominal だ|A formal strong inference, not the neutral noun meaning a difference.|これは本物に相違ありません。|There is no doubt that this is genuine.
stance|〜ものだ（本来）|It is generally the case|Adnominal predicate + ものだ|State a perceived general tendency or principle; it is not a literal physical thing.|人は失敗から学ぶものです。|People learn from failure.
stance|〜ものではない|One should not|Dictionary form + ものではない|Express a general moral or social judgment, not a single prohibition by an authority.|人を見た目で判断するものではない。|One should not judge people by appearance.
stance|〜というものだ|That is what … is|Plain predicate or noun + というものだ|Present an evaluation as an appropriate characterization.|それは無責任というものです。|That is what I would call irresponsible.
stance|〜というものではない|It is not simply that|Plain predicate or noun + というものではない|Reject an overly simple criterion or general rule.|多ければよいというものではない。|More is not necessarily better.
stance|〜ないことはない|It is not impossible|ない-form + ことはない|A qualified affirmative often implies reluctance or limitations.|食べられないことはないが、好きではない。|It is not that I cannot eat it, but I do not like it.
stance|〜ないではない|Not entirely untrue|Negative predicate + ではない|A written, reserved affirmative rather than an enthusiastic endorsement.|その気持ちが分からないではない。|It is not that I cannot understand that feeling.
stance|〜にほかならない|Be nothing other than|Noun + にほかならない|Strongly identify the true nature or cause of something.|成功は皆の努力の結果にほかなりません。|Success is nothing other than the result of everyone's efforts.
stance|〜にすれば|From someone's position|Person noun + にすれば|Imagine the evaluation from that person's standpoint.|子どもにすれば、長い一時間だろう。|From a child's perspective, it must be a long hour.
stance|〜から見ると|Judging from|Evidence or standpoint noun + から見ると|Introduce an inferential viewpoint, not literal visual direction alone.|この記録から見ると、利用者は増えている。|Judging from these records, the number of users is increasing.
stance|〜からして|Even from; judging by|Noun + からして|Use an initial clue or extreme starting example to form an evaluation.|彼の態度からして、賛成ではなさそうだ。|Judging even from his attitude, he does not seem in favor.
stance|〜ことに（感情）|To my …|Emotion adjective or た-form + ことに|Front an emotional evaluation of the following fact.|驚いたことに、全員が合格した。|To my surprise, everyone passed.
stance|〜ことか|How very … !|Adnominal predicate + ことか; often with どんなに|Exclaim over degree or effort, rather than ask a factual question.|どんなに心配したことか。|How worried I was!
stance|〜ものか|Absolutely not|Plain predicate + ものか; nouns use な|A rhetorical question expresses a strong refusal or denial; colloquial forms can be forceful.|そんな話を信じるものか。|There is no way I will believe that story.
stance|〜わけではないが|It is not that … but|Adnominal predicate + わけではないが|Qualify a stance before adding a limitation or concern.|反対するわけではないが、説明が必要だ。|It is not that I object, but an explanation is needed.
degree|〜に限り|Only; restricted to|Noun + に限り|A formal restriction, common in notices and special offers.|会員に限り、無料で利用できます。|Only members may use it free of charge.
degree|〜限りでは|As far as …|Dictionary or た-form + 限りでは|Limit a claim to the evidence or information available.|私が調べた限りでは、問題はありません。|As far as I have investigated, there is no problem.
degree|〜限り（条件）|As long as|Adnominal predicate + 限り; nouns often use である|The result remains true while the state or condition holds.|元気である限り、働きたい。|As long as I am healthy, I want to work.
degree|〜ない限り|Unless; as long as not|ない-form + 限り|The negative condition is necessary for the result; equivalent direction matters.|雨が降らない限り、試合を行います。|We will hold the match unless it rains.
degree|〜限りの N|All the … possible|Dictionary form + 限りの + noun|Express the fullest available extent, not a logical condition.|できる限りの準備をしました。|I made every preparation I could.
degree|N にわたって|Over an entire span|Duration or range noun + にわたって|Emphasize coverage across a broad span.|工事は三年にわたって続いた。|Construction continued over three years.
degree|N にわたり|Throughout (written)|Range noun + にわたり|A written connective variant useful in formal reporting.|被害は広い地域にわたり、調査が必要だ。|The damage extends over a wide area, requiring investigation.
degree|N を問わず|Regardless of|Category noun + を問わず|Say that variation in the named category does not affect eligibility or outcome.|経験を問わず、応募できます。|You can apply regardless of experience.
degree|N にかかわらず|Regardless of|Noun or paired alternatives + にかかわらず|The named condition has no effect; distinguish concessive にもかかわらず.|天候にかかわらず、式を行います。|The ceremony will take place regardless of the weather.
degree|N はもとより|Not only; needless to say|Noun + はもとより|Treat the first item as obvious and add a broader or less expected one.|国内はもとより、海外でも知られている。|It is known not only domestically but also overseas.
degree|N はもちろん|Not only; of course|Noun + はもちろん|Add another item after acknowledging the first as expected.|味はもちろん、見た目も大切です。|Taste is important, of course, but so is appearance.
degree|〜どころか|Far from; not only|Plain form or noun + どころか|The actual situation is very different, sometimes the opposite of the premise.|涼しいどころか、寒いくらいだ。|Far from cool, it is almost cold.
degree|〜どころではない|Not in a position to|Dictionary form or noun + どころではない|Circumstances prevent attention to the stated activity.|忙しくて、旅行どころではない。|I am so busy that travel is out of the question.
degree|〜どころではなく|Unable even to consider|Dictionary form or noun + どころではなく|Connect the lack of opportunity to a further explanation or result.|仕事どころではなく、すぐ病院へ向かった。|I could not think about work and headed straight to the hospital.
degree|〜というより|Rather than say|Plain predicate or noun + というより|Replace an initial description with a more fitting one.|彼は先生というより、友人のようだ。|He is more like a friend than a teacher.
actions|V 抜く|Do through to the end|ます-stem + 抜く|Emphasize sustained effort through difficulty.|最後まで走り抜いた。|I ran all the way to the end.
actions|V 得る|Can possibly|ます-stem + 得る|Usually about objective possibility; 得る can be read うる or える in dictionary form.|誰にでも起こり得る問題です。|It is a problem that could happen to anyone.
actions|V 得ない|Cannot possibly|ます-stem + 得ない|Read えない; this is not normally a claim about a learned skill.|そんな説明では納得し得ない。|I cannot possibly accept that explanation.
actions|V かけの N|A partially done thing|ます-stem + かけの + noun|Describe an object in an incomplete process, rather than an ordinary completed result.|書きかけの手紙をしまった。|I put away the half-written letter.
actions|V がちだ|Tend to; often lapse into|ます-stem or noun + がちだ|Often describe an unwanted tendency rather than a neutral frequency.|忙しいと、食事を忘れがちです。|When busy, I tend to forget meals.
actions|V 気味|A touch; somewhat|ます-stem or noun + 気味|Indicate a mild tendency or condition, often undesirable.|最近、疲れ気味です。|I have been feeling a little tired recently.
actions|N っぽい|Somewhat like; prone to|Noun, adjective stem or compatible ます-stem + っぽい|A productive but not unrestricted suffix; the example describes easy forgetting.|最近、忘れっぽくなった。|I have become forgetful recently.
actions|V つつあった|Was gradually changing|ます-stem + つつあった|Place an ongoing change in a past narrative, without claiming it is still ongoing now.|当時、町は変わりつつあった。|At that time, the town was changing.
actions|V まい|Will not; probably not|Usually dictionary form + まい|For する, するまい or すまい is possible; context separates negative intention from inference.|同じ失敗は繰り返すまい。|I will not repeat the same mistake.
actions|V ようではないか|Let us|Volitional form + ではないか|An emphatic collective appeal often suited to speeches.|もう一度、話し合おうではありませんか。|Let us discuss it once again.
actions|V ようものなら|If one were to, disastrously|Volitional form + ものなら|Warn of a severe consequence of a hypothetical action.|ここで失敗しようものなら、計画は終わりだ。|If we were to fail here, the plan would be finished.
actions|V ずじまい|End without doing|Replace ない with ずじまい; する becomes せずじまい|An intended or expected action never gets done, often with regret.|忙しくて、電話せずじまいだった。|I was busy and ended up not calling.
actions|V ないまま|While not having done|ない-form + まま|An omitted action remains undone as another event proceeds.|理由が分からないまま、会議が終わった。|The meeting ended without my understanding the reason.
actions|V たきり|Ever since, without further action|た-form + きり|A state continues after an action, often with no expected follow-up.|彼は出かけたきり、戻っていない。|He went out and has not returned.
actions|N きり|Only; all by oneself|Quantity or person expression + きり|Restrict a group or amount; the example emphasizes two people alone.|今日は二人きりで話したい。|I want to talk just between the two of us today.
social|V ことだ（助言）|Should; the thing to do is|Dictionary or ない-form + ことだ|Give practical advice; it can sound authoritative and is not a neutral fact marker.|上達したいなら、毎日練習することです。|If you want to improve, you should practise every day.
social|V ことなく|Without doing (written)|Dictionary form + ことなく|A formal alternative to ないで or ずに, often for continuity despite difficulty.|彼女は諦めることなく、研究を続けた。|She continued her research without giving up.
social|V ないではいられない|Cannot help doing|ない-form + ではいられない|An emotion or impulse makes restraint difficult; not an external obligation.|その知らせを聞いて、泣かないではいられなかった。|Hearing the news, I could not help crying.
social|V ずにはすまない|Cannot get away without|Replace ない with ずにはすまない; する becomes せずにはすまない|Circumstances require a response such as an apology or compensation.|迷惑をかけたので、謝らずにはすまない。|Because I caused trouble, I cannot avoid apologizing.
social|V てならない|Cannot help feeling|て-form of a feeling or state + ならない|Express a strong spontaneous feeling, not an action you are forbidden to do.|家族のことが心配でならない。|I cannot stop worrying about my family.
social|V てたまらない|Extremely; unbearably|て-form or adjective connective + たまらない|A strong subjective feeling or physical sensation; use with appropriate experiencers.|喉が渇いてたまらない。|I am unbearably thirsty.
social|V てしょうがない|Cannot help; extremely|て-form or adjective connective + しょうがない|Conversational expression for a hard-to-control feeling; 仕方がない is a related form.|結果が気になってしょうがない。|I cannot stop thinking about the result.
social|V てはならない|Must not (formal)|て-form + はならない|A formal prohibition or moral injunction, stronger than a casual request.|個人情報を漏らしてはならない。|Personal information must not be disclosed.
social|V べきだった|Should have done|Dictionary form + べきだった|Regret or criticize an action not taken; past reference does not guarantee the action happened.|先に確認するべきだった。|I should have checked first.
social|V べきではなかった|Should not have done|Dictionary form + べきではなかった|Evaluate a past action as inappropriate.|あんなことを言うべきではなかった。|I should not have said something like that.
particles|N に際して|On the occasion of|Noun or dictionary form + に際して|A formal occasion marker, usually for a significant event.|出発に際して、注意事項を確認した。|At departure, we checked the precautions.
particles|N にあたって|When undertaking|Noun or dictionary form + にあたって|Focus on preparing for a significant new undertaking.|開店にあたって、近所に挨拶した。|When opening the shop, we greeted the neighbors.
particles|N に応じた N|A noun adapted to|Condition noun + に応じた + noun|The adnominal form describes something matched to a condition or need.|年齢に応じた運動を選びます。|We choose exercise suited to age.
particles|N に伴う N|A noun accompanying|Change noun + に伴う + noun|Make the linked-change expression modify a following noun.|移転に伴う費用を計算した。|I calculated the costs associated with relocation.
particles|N に反する|Run counter to|Standard or expectation noun + に反する|Use as a predicate or before a noun; contrasts with a merely different preference.|それは規則に反する行為です。|That is an action contrary to the rules.
particles|N にかけては|When it comes to a strength|Field noun + にかけては|Often introduce someone's outstanding ability, not a neutral topic.|料理にかけては、彼にかなわない。|When it comes to cooking, I cannot match him.
particles|N にこたえる|Meet an expectation|Expectation or demand noun + にこたえる|Often written 応える for meeting a hope, distinct from 答える answering a question.|期待にこたえる結果を出したい。|I want to produce results that meet expectations.
particles|N から N にかけて|From … through …|Starting place or time + から; endpoint + にかけて|Describe an approximate span or area rather than sharply bounded endpoints.|夕方から夜にかけて、雨が降る。|It will rain from evening into the night.
particles|N に代わって|In place of; on behalf of|Person or replaced thing noun + に代わって|Take a role or substitute for someone, not merely exchange two objects.|部長に代わって、私が説明します。|I will explain on behalf of the department head.
degree|〜はともかくとして|Setting aside for now|Noun + はともかくとして|Suspend evaluation of one matter while considering another.|費用はともかくとして、安全性を確認したい。|Setting costs aside for now, I want to check safety.
degree|〜抜きで|Without; leaving out|Noun + 抜きで|Omit an ingredient, person or procedure; context determines whether omission is acceptable.|冗談抜きで、相談したい。|I want to consult you seriously, without joking.
degree|〜抜きには|Without … cannot|Noun + 抜きには + negative result|Make the omitted element necessary, unlike neutral 抜きで.|本人の同意抜きには、進められない。|We cannot proceed without the person's consent.
degree|〜にすぎなかった|Was no more than|Noun or plain predicate + にすぎなかった|A past evaluative variant limits the importance of an earlier state.|当時は小さな試みにすぎなかった。|At the time, it was no more than a small experiment.
stance|〜ものである|It is generally so (written)|Adnominal predicate + ものである|A written generalization or reflective judgment; not the concrete noun 物.|文化は変化するものである。|Culture is something that changes.
stance|〜ものだ（回想）|Used to|た-form + ものだ|Recall a repeated past habit with reflection, rather than report a single past event.|子どもの頃、この川で泳いだものだ。|As a child, I used to swim in this river.
stance|〜ものだ（感嘆）|How … !|Adnominal predicate + ものだ|Express a reflective emotional response to an observed fact.|時間がたつのは早いものだ。|How quickly time passes!
stance|〜というわけだ|So that means|Plain predicate + というわけだ|Explicitly restate a conclusion derived from preceding facts.|半額なら、千円で買えるというわけです。|If it is half price, that means I can buy it for a thousand yen.
social|〜ていただきたい|Would like someone to do (formal)|て-form + いただきたい|A formal request from the receiver's humble perspective; still a request, not a guarantee of consent.|事前に連絡していただきたいです。|I would like you to contact us in advance.
social|〜ていただけると幸いです|I would appreciate it if|て-form + いただけると幸いです|An indirect written request; be clear what action is requested.|明日までに返信していただけると幸いです。|I would appreciate a reply by tomorrow.
social|〜させていただく|Humbly be allowed to do|Causative て-form + いただく|Most appropriate when permission and a benefit to the speaker are relevant; avoid automatic overuse.|許可をいただき、撮影させていただきました。|With permission, I was allowed to take photographs.
`),
  N1: parseGrammarBank(`
time|V が早いか|No sooner … than|Dictionary or た-form + が早いか|An immediate event follows in a past narrative; do not use it for a request or intention.|ベルが鳴るが早いか、学生は教室を出た。|No sooner had the bell rung than the students left the classroom.
time|V や否や|As soon as|Dictionary form + や否や|A formal narrative connector for an immediate following event, generally not a future command.|扉が開くや否や、猫が飛び出した。|As soon as the door opened, the cat dashed out.
time|V や|The moment that|Dictionary form + や + following event|A literary immediate-sequence connector; distinguish it from noun-listing や.|姿を見るや、子どもは駆け寄った。|The moment the child saw the figure, they ran over.
time|V てからというもの|Ever since, markedly|て-form + からというもの|Emphasize a major lasting change after an event.|犬を飼ってからというもの、毎朝散歩している。|Ever since getting a dog, I take a walk every morning.
time|N を皮切りに|Starting with|Initial event noun + を皮切りに|The starting event is followed by a series of similar events or expansion.|東京公演を皮切りに、全国を巡った。|Starting with a Tokyo performance, they toured the country.
time|N を限りに|As of; ending with|Time or final occasion noun + を限りに|Set a final boundary after which an activity ceases.|今月を限りに、この店は閉店します。|This shop will close at the end of this month.
time|N を最後に|After the last …|Final event noun + を最後に|No further instance follows the referenced event.|あの手紙を最後に、連絡は途絶えた。|After that last letter, contact ceased.
time|N を境に|With … as the turning point|Boundary event noun + を境に|A state or trend differs on either side of the event.|就職を境に、生活が大きく変わった。|My life changed greatly when I started work.
time|N に至って|Only at the stage of|Noun or dictionary form + に至って|Often mark a late development or realization rather than a routine arrival.|問題が表面化するに至って、対策が始まった。|Only when the problem surfaced did countermeasures begin.
time|N に至っても|Even at this stage|Noun or dictionary form + に至っても|An expected change still has not happened at an advanced stage.|最終段階に至っても、詳細は決まっていなかった。|Even at the final stage, the details had not been decided.
time|N に至る|Reach the point of|Noun or dictionary form + に至る|A formal expression for reaching a state, stage or result.|長い交渉の末、合意に至った。|After lengthy negotiations, we reached agreement.
time|N に至るまでの N|A span extending as far as|Noun + に至るまでの + noun|Make an inclusive extent expression modify a following noun.|完成に至るまでの過程を記録した。|I recorded the process leading all the way to completion.
time|N を経て|After going through|Process or place noun + を経て|A formal route or process precedes the outcome.|審査を経て、採用が決まります。|Acceptance is decided after a review.
time|〜ところを|At a time when; despite the situation|Adnominal predicate or noun + の + ところを|An action affects someone at a particular moment; often used in apologies or thanks.|お休みのところを、お電話して失礼しました。|I apologize for calling while you were resting.
time|N を控えて|With … approaching|Upcoming event noun + を控えて|Describe preparation or circumstances shortly before an important occasion.|試験を控えて、図書館は混んでいる。|With exams approaching, the library is crowded.
time|N と同時に|At the same time as|Noun or dictionary form + と同時に|In advanced prose, connect simultaneous developments or complementary roles.|開業と同時に、予約が殺到した。|Reservations poured in as soon as the business opened.
time|V がてら|While on the way to|ます-stem or action noun + がてら|A single outing serves an additional purpose; not two long-term careers.|散歩がてら、図書館に寄った。|While out for a walk, I stopped at the library.
time|N かたがた|While also; to take the occasion|Action noun + かたがた|A formal expression used particularly with visits and greetings that serve two purposes.|お礼かたがた、ご挨拶に伺いました。|I have come to greet you and also express my thanks.
time|V かたわら|Alongside one's main activity|Dictionary form or noun + の + かたわら|Two activities coexist over an extended period, unlike a one-off errand.|会社で働くかたわら、小説を書いている。|Alongside working at a company, I write novels.
time|V ながらに|While remaining; without leaving|ます-stem or selected noun + ながらに|A fixed-style expression for an unchanged state accompanying an action.|家にいながらにして、授業を受けられる。|You can attend lessons without leaving home.
conditions|V たが最後|Once … inevitably|た-form + が最後|A trigger leads to an unavoidable, often undesirable consequence.|彼に話したが最後、皆に知られてしまう。|Once you tell him, everyone will find out.
conditions|V たら最後|If … that is the end|た-form + ら最後|A colloquial counterpart of たが最後; do not treat it as a neutral condition.|この道で迷ったら最後、一人では戻れない。|If you get lost on this path, you will not get back alone.
conditions|〜ともなると|When it comes to that stage|Noun or dictionary form + ともなると|A notable stage naturally brings different expectations or conditions.|冬ともなると、この道は雪で閉ざされる。|When winter comes, this road is blocked by snow.
conditions|〜ともなれば|Once reaching that status|Noun or dictionary form + ともなれば|Hypothesize an advanced stage and its expected consequences.|責任者ともなれば、判断を任される。|Once you become the person in charge, decisions are entrusted to you.
conditions|〜とあれば|If it is for; if the case is|Noun or plain predicate + とあれば|A special condition motivates willingness to make an effort.|家族のためとあれば、協力は惜しまない。|If it is for my family, I will spare no effort to help.
conditions|〜とあって|Given that; because of the special situation|Noun or plain predicate + とあって|Explain a noteworthy actual circumstance; unlike とあれば it is not merely hypothetical.|連休とあって、駅は混雑している。|Because it is a holiday period, the station is crowded.
conditions|〜とあっては|If things have come to this|Noun or plain predicate + とあっては|A grave or decisive premise makes a reaction unavoidable.|命に関わるとあっては、放置できない。|If lives are at stake, we cannot leave it unattended.
conditions|〜ようが|Even if one …|Volitional form + が|Forcefully state that a hypothetical condition will not alter the conclusion.|誰が反対しようが、計画は変えない。|Whoever objects, I will not change the plan.
conditions|〜ようと|Even if; no matter|Volitional form + と|A formal concessive condition, distinct from volitional + とする.|何を言われようと、自分で決める。|Whatever anyone says to me, I will decide for myself.
conditions|V ようが V まいが|Whether or not|Volitional + が + dictionary form + まいが|Present opposite possibilities as irrelevant to the result.|雨が降ろうが降るまいが、予定は変わらない。|Whether it rains or not, the schedule will not change.
conditions|V ようと V まいと|Whether one does or not|Volitional + と + dictionary form + まいと|A formal alternative to ようが〜まいが with the same indifference to alternatives.|参加しようとするまいと、会費は同じです。|Whether you participate or not, the membership fee is the same.
conditions|N であれ|Even if it is|Noun + であれ|A formal concession often used in general principles.|誰であれ、規則を守る必要がある。|Whoever it is, they need to follow the rules.
conditions|N であれ N であれ|Whether … or …|Alternative noun + であれ, repeated|Treat the named alternatives as making no difference.|平日であれ休日であれ、連絡は受け付けます。|We accept messages whether it is a weekday or a holiday.
conditions|〜たとえ〜であれ|Even supposing it is|たとえ + noun + であれ|An emphatic formal concession does not retract the main judgment.|たとえ冗談であれ、許されない言葉だ。|Even if it is a joke, those words are unacceptable.
conditions|〜とはいっても|Although one says|Plain predicate or noun + とはいっても|Qualify the scope or accuracy of an initial description.|完成したとはいっても、修正は必要だ。|Although it is finished, revisions are still necessary.
conditions|〜といったところで|Even if one says|Quoted phrase + といったところで|Limit the effectiveness or significance of an assertion or action.|今さら反対といったところで、決定は変わらない。|Even if I say I object now, the decision will not change.
conditions|〜にしたところで|Even from; even for|Noun or plain predicate + にしたところで|Concede the role or hypothetical position while limiting its ability or effect.|専門家にしたところで、全ては予測できない。|Even an expert cannot predict everything.
conditions|〜にしたって|Even if; even for (spoken)|Noun or plain predicate + にしたって|A conversational concessive variant; avoid formal report writing.|忙しいにしたって、一言は言えるだろう。|Even if you are busy, surely you can say a word.
conditions|〜としたところで|Even supposing|Plain predicate + としたところで; nominal predicates retain だ|Usually show that a hypothetical action would be ineffective or insufficient.|値段を下げたとしたところで、売れる保証はない。|Even if we lowered the price, there is no guarantee it would sell.
conditions|〜なくしては|Without … cannot|Noun + なくしては + negative result|A formal statement that something is indispensable.|信頼なくしては、協力は成り立たない。|Cooperation cannot exist without trust.
reasons|N ゆえに|Because of; owing to|Noun + ゆえに; predicate + がゆえに|A literary or formal reason, unsuitable for casual everyday conversation.|経験不足ゆえに、判断を誤った。|Because of inexperience, I made the wrong judgment.
reasons|〜がゆえに|Precisely because|Adnominal predicate + がゆえに|Stress a cause in written reasoning; nouns often use であるがゆえに.|正直であるがゆえに、損をすることもある。|Precisely because one is honest, one sometimes loses out.
reasons|N とあいまって|Combined with|Factor noun + とあいまって|Two factors jointly produce an amplified result; this is the kana spelling of と相まって.|景色の美しさとあいまって、料理も印象に残った。|Combined with the beautiful scenery, the food also left an impression.
reasons|N にかこつけて|Using as a pretext|Noun + にかこつけて|A stated reason conceals another aim and is usually criticized.|出張にかこつけて、観光を楽しんだ。|Using the business trip as a pretext, I enjoyed sightseeing.
reasons|N にかまけて|Be absorbed in, neglecting something|Noun + にかまけて|Attention to one thing leads to neglect of another, often with regret.|仕事にかまけて、家族への連絡を怠った。|Absorbed in work, I neglected to contact my family.
reasons|N ともあろうものが|For someone of that standing to …|Status noun + ともあろうものが|Criticize behavior as incompatible with an expected role; use with care.|教師ともあろうものが、事実を隠すべきではない。|Someone who is a teacher should not hide the facts.
reasons|N ともあろう人が|Someone of such standing|Status noun + ともあろう人が|A role-based criticism; unlike として, it carries an evaluative reproach.|責任者ともあろう人が、確認を忘れた。|The very person in charge forgot to check.
reasons|〜ばこそ|Precisely because|Conditional predicate + こそ|An emphatic or literary explanation, often for a seemingly surprising action.|信頼していればこそ、厳しく言うのです。|It is precisely because I trust you that I speak strictly.
reasons|〜からこそ|Precisely because|Plain predicate + からこそ|Emphasize a reason as particularly significant.|大切だからこそ、丁寧に扱う。|Precisely because it matters, I handle it carefully.
reasons|〜ばそれまでだ|If … that is the end of it|Conditional predicate + それまでだ|An event would make further effort or discussion pointless.|諦めればそれまでだ。|If you give up, that is the end of it.
reasons|〜と言えばそれまでだが|One could simply say … but|Quoted plain predicate + と言えばそれまでだが|Concede a simple explanation while inviting a more nuanced account.|偶然と言えばそれまでだが、縁を感じる。|One could call it coincidence, but I feel a connection.
reasons|〜てこそ|Only by; only when|て-form + こそ|Present an action as indispensable to a worthwhile outcome.|実際に使ってこそ、価値が分かる。|Only by actually using it can you understand its value.
reasons|N あっての N|B exists thanks to A|Prerequisite noun + あっての + dependent noun|Emphasize that the second thing depends on the first.|健康あっての仕事です。|Work is possible only with good health.
reasons|N を踏み台にして|Using as a stepping stone|Noun + を踏み台にして|The metaphor can criticize using others merely for advancement.|経験を踏み台にして、次の課題に挑む。|Using that experience as a stepping stone, I tackle the next challenge.
reasons|N を受けて|In response to; following|Event or communication noun + を受けて|Describe a response triggered by information or an event.|要望を受けて、利用時間を延長した。|In response to requests, the opening hours were extended.
reasons|N に照らして|In light of; against|Standard or evidence noun + に照らして|Evaluate something by an established standard.|規則に照らして、判断する必要がある。|We need to judge it against the rules.
reasons|N に則って|In accordance with|Rule or tradition noun + に則って|Act according to a formal rule or established procedure.|法に則って、手続きを進めます。|We will proceed according to the law.
reasons|N を顧みず|Regardless of the risk or cost|Noun + を顧みず|Disregard a concern, often one's own safety; can be admiring or critical.|危険を顧みず、救助に向かった。|Disregarding the danger, they went to help.
reasons|N を省みず|Without reflecting on|Past action or self-related noun + を省みず|省みる concerns reflection on oneself or the past, unlike 顧みる looking back or considering.|自分の行動を省みず、人を責めた。|Without reflecting on my own actions, I blamed others.
reasons|N いかんにかかわらず|Regardless of|Noun + のいかんにかかわらず|A formal administrative expression; state that a condition does not alter the result.|理由のいかんにかかわらず、再提出が必要です。|Regardless of the reason, resubmission is required.
stance|〜とばかりに|As if to say|Quoted phrase + とばかりに|An action conveys an unspoken message; do not imply the words were actually spoken.|待っていたとばかりに、質問が相次いだ。|Questions came one after another, as if to say they had been waiting.
stance|〜と言わんばかりに|As if saying|Quoted phrase + と言わんばかりに|Describe an attitude or gesture that nearly states a message.|早く行けと言わんばかりに、彼は手を振った。|He waved as if to say, 'Go quickly.'
stance|V んばかりだ|Be on the verge of|ない-form stem + んばかりだ; する becomes せんばかりだ|A figurative extreme often describes appearance rather than literal completion.|彼は泣かんばかりの顔をしていた。|He looked as though he were about to cry.
stance|〜としか言いようがない|Can only describe as|Quoted description + としか言いようがない|Emphasize that no other expression captures the evaluation.|あの演奏は見事としか言いようがない。|That performance can only be described as splendid.
stance|V と見える|It appears that|Plain predicate + と見える|A written inference from observed evidence, not ordinary physical visibility.|疲れていると見えて、返事が短い。|They seem tired, judging from the brief replies.
stance|V と見せかけて|Pretending that|Plain predicate + と見せかけて|The apparent action or state deliberately conceals the real situation.|帰ると見せかけて、隣の部屋に隠れた。|Pretending to leave, I hid in the next room.
stance|〜かと思いきや|Contrary to what I thought|Plain predicate + かと思いきや|A literary reversal of an expectation, usually based on an actual event.|失敗かと思いきや、結果は成功だった。|Contrary to my expectation of failure, it succeeded.
stance|〜とは|To think that; the fact that|Plain predicate or noun + とは|A marked emotional or evaluative response; not always a definition marker.|ここで会うとは、驚きました。|I was surprised to meet you here.
stance|〜というところだ|One could say; approximately|Plain predicate or amount noun + というところだ|Give an approximate assessment rather than a precise measurement.|準備は半分終わったというところです。|You could say the preparations are about half finished.
stance|〜といったところだ|About; at most|Amount or assessment + といったところだ|Often limit an estimate to a modest range.|参加者は二十人といったところだ。|There are about twenty participants.
stance|〜と言っても過言ではない|It is no exaggeration|Plain predicate + と言っても過言ではない|Endorse a strong evaluation in formal argument.|この発見が研究を変えたと言っても過言ではない。|It is no exaggeration to say this discovery changed the research.
stance|〜と言っても言い過ぎではない|It is not overstating it|Plain predicate + と言っても言い過ぎではない|A more transparent paraphrase of the no-exaggeration formula.|全員の努力の成果だと言っても言い過ぎではない。|It is not overstating it to call this the result of everyone's effort.
stance|〜までもなく|Without even needing to|Dictionary form + までもなく|State that an action is unnecessary because the conclusion is already clear.|調べるまでもなく、答えは明らかだ。|The answer is clear without even needing to investigate.
stance|〜べくもない|There is no possibility of|Dictionary form + べくもない; する may become すべくもない|A literary expression of impossibility or lack of grounds for expectation.|今となっては、確かめるべくもない。|At this point there is no way to verify it.
stance|〜はおろか|Let alone|Noun or nominalized phrase + はおろか|Deny an easier or more basic item after introducing a stronger one; often use も or さえ.|走ることはおろか、歩くことさえ難しい。|It is difficult even to walk, let alone run.
stance|〜は言うに及ばず|Not to mention|Noun + は言うに及ばず|Treat the first case as obvious and extend the statement to another.|国内は言うに及ばず、海外でも評価された。|It was acclaimed overseas, not to mention domestically.
stance|〜に違いなく|Undoubtedly, and …|Plain predicate + に違いなく|A connective variant lets a strong inference support the following assessment.|重要な資料に違いなく、保存が必要だ。|It is undoubtedly important material, and it needs preserving.
stance|〜ともなく|Without a definite intention|Dictionary form + ともなく|Often accompany perception verbs to describe unfocused or unintentional attention.|聞くともなく聞いていた話が、気になった。|A conversation I was half-listening to caught my attention.
stance|〜ともなしに|Unintentionally; vaguely|Dictionary form + ともなしに|A variant of ともなく for an unplanned action or perception.|窓を見るともなしに見ていた。|I was gazing vaguely out of the window.
stance|疑問詞 ともなく|Without knowing exactly|Question word + ともなく|Express an indefinite source, place or person, not a volitional lack of intention.|どこからともなく、音楽が聞こえた。|Music could be heard from somewhere.
degree|N すら|Even; not even|Noun, optionally with another particle, + すら|A literary emphasis marker; unlike さえ, it does not form a sufficient-condition pattern with ば.|名前すら知らなかった。|I did not even know the name.
degree|N だに|Even; merely|Selected noun or dictionary form + だに|A literary construction, common in fixed expressions such as 想像するだに.|想像するだに恐ろしい。|It is frightening even to imagine.
degree|N たりとも|Not even one|Minimal quantity noun + たりとも + negative|Emphasize that not even a single minimal unit is permitted or excluded.|一秒たりとも無駄にはできない。|We cannot waste even a second.
degree|N として〜ない|Not a single|Minimal count noun + として + negative predicate|Deny every instance; do not confuse it with the capacity marker として.|一人として反対しなかった。|Not a single person objected.
degree|N なりとも|Even a little; at least|Small quantity or indefinite noun + なりとも|An old-fashioned modest minimum, often in an offer or request.|少しなりとも、お役に立てれば幸いです。|I would be glad if I could be of even a little help.
degree|N なり|Something like; at least|Noun + なり + suggestion|Offer one possible choice, often leaving alternatives implicit.|困ったら、私になり相談してください。|If you are in difficulty, consult someone such as me.
degree|N なり N なり|Either … or …|Alternative noun + なり, repeated|Give representative alternatives; it does not exhaust all possible choices.|電話なりメールなりで知らせてください。|Please let me know by phone or email, for example.
degree|N でなくてなんだろう|What else could it be but|Noun + でなくてなんだろう|A rhetorical assertion strongly identifies the nature of something.|これが友情でなくてなんだろう。|What else could this be but friendship?
degree|N の極み|The height of|Evaluative noun + の極み|A formal or literary expression for an extreme feeling or state.|ご一緒できて、光栄の極みです。|It is the greatest honor to be able to join you.
degree|N の至り|Utmost; extreme|Selected evaluative noun + の至り|Conventional formal expressions include 光栄の至り and 若気の至り.|お褒めいただき、光栄の至りです。|I am deeply honored by your praise.
degree|〜極まる|Be extremely|Selected な-adjective stem + 極まる|A formal evaluation, often negative; the combinations are not unrestricted.|危険極まる行為は避けるべきだ。|One should avoid extremely dangerous behavior.
degree|〜極まりない|Extremely; beyond measure|Selected な-adjective stem + 極まりない|A written intensifier, commonly with negative evaluations.|失礼極まりない態度だった。|It was an extremely rude attitude.
degree|〜限りだ（感情）|Feel deeply|Adnominal emotion adjective + 限りだ|Strongly express the speaker's emotion, not a conditional boundary.|皆さんに会えて、うれしい限りです。|I am deeply happy to see everyone.
degree|〜限りを尽くす|Do everything possible|Noun + の限りを尽くす|Exhaust the available extent of effort or means; a formal collocation.|力の限りを尽くした。|I did everything in my power.
degree|N ずくめ|Nothing but; entirely|Selected noun + ずくめ|Common collocations include 黒, 規則 and いいこと; it need not describe dirt or unwanted coverage.|今年はいいことずくめだった。|This year was full of nothing but good things.
degree|N まみれ|Covered with|Dirt, liquid or similar substance noun + まみれ|Usually physical, unwanted coverage; not a general positive abundance suffix.|泥まみれの靴を洗った。|I washed the mud-covered shoes.
degree|N だらけ|Full of unwanted things|Noun + だらけ|Describe many undesirable instances or marks, not any positive collection.|この原稿は間違いだらけだ。|This draft is full of mistakes.
degree|N ぐるみ|Including the whole|Group or unit noun + ぐるみ|The whole unit participates, such as a household or organization.|家族ぐるみで付き合っている。|Our families are friends as whole households.
degree|N づくし|An assortment entirely of|Related-item noun + づくし|Often describe an enjoyable themed selection; contrast evaluative ずくめ.|夕食は魚づくしだった。|Dinner was an assortment of fish dishes.
degree|N ばり|In the style of|Model person or genre noun + ばり|Compare a style or performance to a recognizable model, often admiringly.|プロばりの演奏に驚いた。|I was surprised by the professional-style performance.
actions|V べく|In order to; intending to|Dictionary form + べく; する may become すべく|A written purpose expression, usually with a deliberate main action by the same actor.|原因を調べるべく、現地へ向かった。|I headed to the site to investigate the cause.
actions|V べくして|As could be expected|Dictionary form + べくして + same verb|Present an outcome as natural or inevitable under the circumstances.|事故は起こるべくして起こった。|The accident happened because the conditions made it inevitable.
actions|V べからず|Must not|Dictionary form + べからず; する may become すべからず|An old-fashioned prohibition used on signs or in maxims.|ここに入るべからず。|Do not enter here.
actions|V べからざる N|An impermissible or indispensable noun relation|Dictionary form + べからざる + noun|A literary negative adnominal form; meaning depends on the verb, as in 欠くべからざる.|彼は欠くべからざる存在だ。|He is an indispensable presence.
actions|V んがために|For the purpose of|ない-form stem + んがために; する becomes せんがために|A literary emphatic purpose construction, not ordinary conversational style.|夢を実現せんがために、努力を重ねた。|I kept working hard in order to realize my dream.
actions|V んがための N|A noun for the purpose of|ない-form stem + んがための + noun|The purpose phrase modifies a noun in formal or literary writing.|勝たんがための作戦を練った。|We devised a strategy aimed at winning.
actions|V ずにはおくまい|Will surely cause; will not refrain|ない-form stem + ずにはおくまい; する uses せず|A negative-volitional counterpart expressing strong prediction or resolve.|この発見は議論を呼ばずにはおくまい。|This discovery will surely provoke discussion.
actions|V ないではおかない|Will inevitably do or cause|ない-form + ではおかない|A powerful effect or determination makes the action inevitable.|あの物語は読む人を感動させないではおかない。|That story is sure to move its readers.
actions|V ずにはすまされない|Cannot be left without doing|Replace ない with ずにはすまされない; する uses せず|An external or social expectation makes doing the action unavoidable.|誤りが分かった以上、訂正せずにはすまされない。|Now that the error is known, we cannot avoid correcting it.
actions|V ないではすまない|Cannot get away without|ない-form + ではすまない|The circumstances demand an action, not just a strong internal urge.|壊してしまったので、弁償しないではすまない。|Since I broke it, I cannot avoid paying compensation.
actions|N を余儀なくさせる|Force someone to|Action noun + を余儀なくさせる|Present the external cause as subject, unlike the passive victim perspective.|台風が計画の変更を余儀なくさせた。|The typhoon forced a change of plan.
actions|N・V にかたくない|Not hard to imagine|Selected action noun or dictionary form + にかたくない|Common with 想像 and 察する; a formal expression, not arbitrary physical ease.|彼の苦労は想像にかたくない。|It is not hard to imagine his hardships.
actions|V に忍びない|Cannot bear to|Dictionary form + に忍びない|An emotional reluctance, often with seeing, hearing or discarding something.|思い出の品は捨てるに忍びない。|I cannot bear to throw away these mementos.
actions|N・V に堪える|Be worth; withstand|Selected action noun or dictionary form + に堪える|An evaluative expression; contrast the negative emotional formula 感謝に堪えない.|再検討に堪える提案だ。|It is a proposal worthy of reconsideration.
actions|V に堪えない（評価）|Unbearable; not worth|Dictionary form + に堪えない|With seeing or hearing, describe something intolerable; with emotion nouns, a different strong-feeling use applies.|その映像は見るに堪えない。|Those images are unbearable to watch.
actions|V に足りない|Not worth; insufficient for|Dictionary form or noun + に足りない|A formal negative evaluation; avoid confusing it with ordinary numerical shortage alone.|その噂は信じるに足りない。|That rumor is not worthy of belief.
actions|V に足る N|A noun worthy of doing|Dictionary form + に足る + noun|The evaluative phrase modifies a noun, unlike a sentence-final judgment.|信頼するに足る資料を探している。|I am looking for material worthy of trust.
actions|V きらいがある|Have an undesirable tendency|Dictionary form or noun + の + きらいがある|A written criticism of a tendency, not the adjective 嫌い meaning dislike.|彼は結論を急ぐきらいがある。|He has a tendency to rush to conclusions.
actions|V たが最後（公開後の結果）|Once made public, irreversibly|た-form + が最後 + consequence|Apply the irreversible-consequence construction to published information; this is a contextual use, not another independent construction.|一度公開したが最後、完全には消せない。|Once published, it cannot be completely erased.
actions|V っぱなしにする|Leave in a state deliberately or negligently|ます-stem + っぱなしにする|Focus on leaving an action's result unattended; often an instruction criticizes neglect.|水を出しっぱなしにしないでください。|Please do not leave the water running.
social|N をよそに|Ignoring; unaffected by|Others' concern or surrounding situation + をよそに|Describe someone acting without regard to the surrounding concern or expectation.|周囲の心配をよそに、彼は旅に出た。|Ignoring everyone's worries, he set off on a trip.
social|N を押して|Despite; against|Difficulty or objection noun + を押して|Act despite a substantial obstacle; not ordinary physical pushing here.|反対を押して、改革を進めた。|They pushed ahead with reform despite opposition.
social|N を押し切って|Overcoming opposition|Opposition noun + を押し切って|Stress proceeding despite resistance, often stronger than merely noting an obstacle.|家族の反対を押し切って、留学した。|I went abroad to study despite my family's opposition.
social|N も顧みず|Without considering even|Concern noun + も顧みず|も adds emphasis to disregarding a risk or obligation.|自分の安全も顧みず、助けに向かった。|Without even considering personal safety, they went to help.
social|N をものともせずに|Undeterred by (adverbial)|Obstacle noun + をものともせずに|A formal, often admiring description of overcoming difficulty.|強風をものともせずに、選手は走った。|Undeterred by the strong wind, the athlete ran.
social|N にもまして|Even more than|Comparison noun + にもまして|Emphasize that the degree exceeds an already relevant standard.|今年は去年にもまして、参加者が多い。|This year there are even more participants than last year.
social|N に引き換え|In contrast to|Noun or nominalized clause + に引き換え|Often contrast two people or situations with an evaluative tone.|兄に引き換え、弟は慎重だ。|In contrast to his older brother, the younger brother is cautious.
social|N にひきかえたら|Compared unfavorably with|Noun + にひきかえたら|A conversational expansion of the comparison frame, often emotionally evaluative.|去年にひきかえたら、今年はずっと楽だ。|Compared with last year, this year is much easier.
social|N にひとしい|Be equivalent to|Noun + にひとしい|Make a strong evaluative equivalence, not merely describe numerical similarity.|それは拒否にひとしい返事だった。|That answer was tantamount to a refusal.
social|N にもほどがある|There is a limit to|Noun, adjective or dictionary form + にもほどがある|Rebuke an excessive action or attitude; unsuitable as neutral praise.|冗談にもほどがある。|There is a limit to joking.
social|〜ではあるまいし|It is not as if|Noun or plain predicate + ではあるまいし|Dismiss a premise as inapplicable before giving criticism or advice.|子どもではあるまいし、自分で決めなさい。|You are not a child; decide for yourself.
social|〜でもあるまいし|It is not as though|Noun or plain predicate + でもあるまいし|A related rhetorical dismissal, not a literal uncertain prediction.|初めてでもあるまいし、落ち着いて。|It is not your first time; calm down.
social|〜ものを|If only; although|Adnominal predicate + ものを|Express regret that an expected or preferable result was not realized.|相談してくれれば、助けられたものを。|If only you had consulted me, I could have helped.
social|〜ものなら（非難）|If one were to dare|Volitional form + ものなら|A grave warning about a hypothetical action; distinguish potential + ものなら wishes.|約束を破ろうものなら、信用を失う。|If you were to break the promise, you would lose their trust.
social|〜なくもない|Not entirely impossible|ない-form stem + なくもない|A reserved affirmative, often allowing reluctance or conditions.|その案に賛成できなくもない。|It is not that I could not agree to that proposal.
social|〜ないものでもない|It might be possible|ない-form + ものでもない|A cautious qualified affirmative, not an unconditional promise.|条件によっては、協力できないものでもない。|Depending on the conditions, cooperation might be possible.
social|〜ないではすまされない|Cannot be excused without doing|ない-form + ではすまされない|An external standard makes inaction unacceptable.|原因を説明しないではすまされない。|We cannot be excused from explaining the cause.
social|〜に越したことはない|Nothing better than|Dictionary form, ない-form or noun + に越したことはない|State the preferable option without always insisting it is mandatory.|準備は早いに越したことはない。|The earlier the preparation, the better.
social|〜に如かず|Nothing compares with|Noun or dictionary form + に如かず|A classical preference formula that appears in maxims, not normal casual speech.|百聞は一見に如かず。|Hearing a hundred times is not as good as seeing once.
social|〜てやまない|Never cease to; sincerely|て-form + やまない|A formal sustained feeling, common with wish, love or hope verbs.|皆様のご活躍を願ってやみません。|I sincerely wish everyone continued success.
register|N をおいて〜ない|No one or nothing but|Noun + をおいて + negative alternative|Present a uniquely suitable candidate; not the preparation verb ておく.|彼をおいて、この役を任せられる人はいない。|There is no one but him to entrust with this role.
register|N ならいざしらず|It might be so for A, but|Noun or plain predicate + ならいざしらず|Concede an exceptional case before rejecting the current one.|昔ならいざしらず、今は通用しない。|Perhaps in the past, but it does not work now.
register|N はさておき|Leaving aside|Noun + はさておき|Temporarily set aside a topic, without denying its importance.|費用はさておき、まず目的を確認しよう。|Leaving costs aside, let's first clarify the purpose.
register|N はともかく|Leaving aside; regardless of|Noun + はともかく|Postpone judgment of one aspect while assessing another.|結果はともかく、努力は認めたい。|Regardless of the result, I want to acknowledge the effort.
register|N もさることながら|Not only … but more importantly|Noun + もさることながら|Acknowledge the first aspect and put greater focus on the following one.|技術もさることながら、人柄が評価された。|Not only the skill but also, importantly, the character was appreciated.
register|N たるもの|One who is|Status noun + たるもの|A literary moral expectation tied to a role, often followed by a duty.|指導者たるもの、責任を負うべきだ。|A person who is a leader should take responsibility.
register|N たる N|A noun that is|Status noun + たる + noun|An old-fashioned adnominal counterpart of である, used in formal rhetoric.|代表たる人物に意見を求めた。|We sought an opinion from the person serving as representative.
register|N たりとも（禁止）|Not even … permitted|Minimal quantity + たりとも + negative permission|An explicit application to a prohibition, rather than merely a factual absence.|一枚たりとも持ち出してはならない。|Not even one sheet may be taken out.
register|N なりに|In one's own way|Noun or plain predicate + なりに|Evaluate something relative to its own capacity or circumstances.|子どもなりに、理由を考えている。|The child is thinking of reasons in their own way.
register|N なりの N|A noun suited to one's own way|Noun or plain predicate + なりの + noun|Use the adnominal form before a result, reason or effort.|彼なりの考えがあるのだろう。|He presumably has his own way of thinking.
register|N というものは|As for the very nature of|Noun + というものは|Introduce a general reflection about a concept rather than a single named object.|信頼というものは、一日では生まれない。|Trust is not something that is created in a day.
register|N ときたら|As for … !|Noun + ときたら|An expressive complaint or exclamation, not a neutral topic introduction.|うちの猫ときたら、机で寝てばかりだ。|As for our cat, it does nothing but sleep on the desk!
register|N ときている|And on top of that|Noun or plain predicate + ときている|Add a marked trait or circumstance, often with a complaint.|道は遠いし、坂も多いときている。|The road is long, and on top of that there are many hills.
register|N でもって|With; by means of (spoken)|Noun + でもって|A colloquial emphatic means marker; avoid presenting it as formal で.|この道具でもって、穴を開ける。|We make a hole with this tool.
register|N をもってすれば|With … one could|Means or ability noun + をもってすれば|A formal conditional emphasizing sufficient means or ability.|今の技術をもってすれば、実現可能だ。|With today's technology, it is achievable.
register|N をもってしても|Even with …|Means or ability noun + をもってしても|A strong concession, often followed by inability.|最新の機器をもってしても、測定は難しい。|Even with the latest equipment, measurement is difficult.
register|N にあって|In; under these circumstances|Place, period or situation noun + にあって|A literary or formal setting marker emphasizing special circumstances.|困難な状況にあっても、希望を失わなかった。|Even in difficult circumstances, they did not lose hope.
register|N にあっては|In the case or circumstances of|Noun + にあっては|A formal topical setting, common in administrative language.|緊急時にあっては、指示に従ってください。|In an emergency, please follow instructions.
register|N に即した N|A noun grounded in|Basis noun + に即した + noun|The adnominal form modifies a response or measure grounded in facts.|実情に即した対応が求められる。|A response grounded in actual circumstances is required.
register|N にかかわる|Concern; affect fundamentally|Noun + にかかわる|Often concern an important matter such as life, reputation or the continued existence of an organization.|これは会社の信用にかかわる問題です。|This is a matter affecting the company's credibility.
register|N に至っては|As for the extreme case of|Noun + に至っては|Single out a striking or extreme example, often negatively evaluated.|弟に至っては、出発時刻さえ知らなかった。|As for my younger brother, he did not even know the departure time.
register|何はともあれ|Whatever else; first of all|Fixed connector 何はともあれ + priority|Set aside other considerations to state an immediate priority.|何はともあれ、無事でよかった。|Whatever else, I am glad you are safe.
register|N はどうあれ|Whatever … may be|Noun + はどうあれ|Leave a matter undecided because it does not alter the main conclusion.|理由はどうあれ、説明は必要だ。|Whatever the reason, an explanation is necessary.
register|N とて|Even; though|Noun + とて|A literary concession, often meaning even someone in that category is no exception.|私とて、同じ気持ちです。|Even I feel the same way.
register|N たるや|Speaking of … !|Noun + たるや|An emphatic literary topic introduction, often followed by an exceptional degree.|その景色の美しさたるや、言葉にできない。|As for the beauty of that scenery, it is beyond words.
register|N といい N といい|Both A and B|Noun + といい, repeated|Choose two representative aspects that support an overall evaluation.|味といい香りといい、申し分ない。|Both the taste and the aroma are faultless.
register|N といわず N といわず|Everywhere or all, including A and B|Noun + といわず, repeated|The named items represent comprehensive coverage rather than just two separate examples.|机といわず床といわず、紙が散らばっている。|Papers are scattered everywhere, on desks and on the floor alike.
register|N だの N だの|Things like A and B|Noun or plain predicate + だの, repeated|A colloquial list, often with irritation or dissatisfaction.|寒いだの眠いだのと、文句ばかり言う。|They do nothing but complain that they are cold or sleepy.
register|〜のなんの|So very; you wouldn't believe|Adjective or verb plain form + のなんの|A colloquial emphatic comment about a remarkable degree.|昨日の道は混んでいたのなんのって。|You wouldn't believe how congested the road was yesterday.
register|〜かなんか|Or something|Noun or quoted phrase + かなんか|A casual approximate example, not an appropriate formal label.|お茶かなんか、飲みませんか。|Would you like tea or something?
actions|N めく|Show signs of|Selected noun + めく|A restricted suffix for developing the quality or appearance, as in 春めく.|日差しが春めいてきた。|The sunlight has begun to feel spring-like.
actions|N ぶる|Put on the appearance of|Selected noun or adjective stem + ぶる|Often criticize pretence; do not use with every noun indiscriminately.|彼は専門家ぶって話した。|He spoke as if he were an expert.
actions|〜びる|Take on a quality|Selected stems such as 大人 + びる|A lexicalized suffix rather than a freely productive conjugation rule.|娘は急に大人びてきた。|My daughter has suddenly begun to seem grown-up.
actions|〜てからでは|If only after doing|て-form + からでは + unsuitable result|Warn that waiting for an event would make action too late or ineffective.|壊れてからでは、遅すぎる。|Once it is broken, it will be too late.
actions|〜てはじめて分かる|Understand only through experience|て-form + 初めて分かる|Apply the prerequisite-realization construction to a discovery; this is a contextual use.|育てて初めて分かる苦労がある。|There are hardships you understand only after raising someone.
degree|〜にもほどがある（動詞）|Doing so excessively is unacceptable|Dictionary form + にもほどがある|Apply the rebuke construction to an action rather than a noun; not neutral measurement.|人を待たせるにもほどがある。|There is a limit to how long you can keep someone waiting.
degree|〜も同然だ|Be as good as|Noun or た-form + も同然だ|Treat two states as practically equivalent even if not literally identical.|準備が済めば、成功したも同然だ。|Once preparations are complete, it is as good as a success.
degree|〜ないまでも|Even if not to that extent|ない-form + までも|Concede that the ideal is unattainable while requiring a lesser action.|毎日とは言わないまでも、週に一度は連絡してほしい。|Even if not every day, I would like you to contact me at least once a week.
conditions|〜とばかりは言えない|Cannot simply say|Quoted judgment + とばかりは言えない|Reject an exclusively one-sided characterization without denying it entirely.|全て無駄だったとばかりは言えない。|We cannot simply say that it was all wasted.
conditions|私としたことが|Of all people, I …|Person referring to self + としたことが|Regret a lapse uncharacteristic of oneself; not a neutral third-person description.|私としたことが、約束を忘れてしまった。|Of all people, I went and forgot the appointment.
`)
};

const grammarEntryTypes = {
  construction: "Construction",
  use: "Distinct use / application",
  variant: "Form / register variant",
  pair: "Paired-pattern study"
};

const grammarCategoryGuidance = {
  foundations: "Check the word class and conjugation before the ending. Similar translations do not guarantee the same attachment.",
  particles: "Identify the role of each noun: topic, agent, means, standpoint or affected object. Do not swap markers based on English alone.",
  time: "Locate the two events in time. Check whether the result is immediate, ongoing, repeated or planned, and whether it actually happened.",
  conditions: "Decide whether the premise is actual or hypothetical and whether the result defies an expectation. Check restrictions on requests and intentions.",
  reasons: "Separate a cause from an intention or an evidential basis. Check whose action or judgment the reason explains.",
  stance: "Identify the evidence, the speaker's commitment and any emotional judgment. A strong assertion is not the same as an uncertain inference.",
  degree: "Identify the comparison set and what is included or excluded. Check whether a negative predicate is required.",
  actions: "Check whether the expression describes starting, finishing, changing, maintaining a state or an intention. Observe the verb-form restrictions.",
  social: "Identify the speaker, actor and beneficiary. Consider whether the force is a request, permission, obligation or emotional impulse.",
  register: "Identify the audience and the text type. A literary, colloquial or respectful expression is not automatically suitable for the same situation."
};

const originalGrammarCategories = {
  N5: ["foundations", "foundations", "particles", "particles", "particles",
    "foundations", "foundations", "particles", "particles", "time",
    "foundations", "foundations", "foundations", "foundations", "foundations",
    "foundations", "foundations", "foundations", "social", "foundations",
    "social", "social", "actions", "foundations", "reasons"],
  N4: ["time", "time", "social", "actions", "stance",
    "actions", "social", "social", "actions", "actions", "social", "time", "stance", "reasons", "conditions",
    "conditions", "actions", "actions", "actions", "stance"],
  N3: ["actions", "social", "stance", "actions", "time",
    "stance", "stance", "stance", "time", "time", "time", "time", "reasons", "reasons", "particles",
    "particles", "particles", "social", "degree", "conditions"],
  N2: ["conditions", "stance", "conditions", "particles", "stance",
    "social", "social", "social", "degree", "conditions", "particles", "actions", "actions", "conditions", "conditions",
    "degree", "social", "time", "degree", "reasons"],
  N1: ["social", "register", "degree", "social", "reasons",
    "actions", "stance", "stance", "reasons", "time", "conditions", "degree", "conditions", "conditions", "time",
    "time", "social", "stance", "conditions", "degree"]
};

const grammarVariantPatterns = new Set([
  "V ちゃう・じゃう", "V とく・どく", "N にわたり", "V つつあった",
  "V べきだった", "V べきではなかった", "〜にすぎなかった", "〜というわけだ",
  "N に応じた N", "N に伴う N", "〜ものである", "V たら最後",
  "N とあいまって", "N ともあろう人が", "〜ともなれば", "V ようと V まいと",
  "〜にしたって", "〜と言わんばかりに", "〜と言っても言い過ぎではない",
  "〜に違いなく", "〜ともなしに", "〜極まりない", "V んがための N",
  "V ずにはおくまい", "V ないではおかない", "V ないではすまない",
  "V に足る N", "V っぱなしにする", "N をものともせずに",
  "N にひきかえたら", "〜でもあるまいし", "〜ないではすまされない",
  "N なりの N", "N にあっては", "N に即した N"
]);
const grammarUsePatterns = new Set([
  "N と V", "N で（手段）", "〜ても（形容詞・名詞）", "V てしまう（完了）",
  "〜そうだ（伝聞）", "V ながら（同時）", "〜のに（意外）", "N でも（提案）",
  "〜たかもしれない", "V たばかりなのに", "〜としても（譲歩）",
  "N のうちに", "V ないうちに", "〜ために（原因）", "〜ようにする（調整）",
  "〜ということだ（伝聞）", "〜ということだ（結論）", "〜らしい（典型）",
  "N ばかり", "N くらい（最低限）", "〜ほど（比喩）", "〜っぽい（様子）",
  "V 上で（場面）", "〜ものなら（可能）", "〜にもかかわらず（名詞）",
  "N につき（理由）", "〜ものだ（本来）", "〜ものだ（回想）", "〜ものだ（感嘆）",
  "〜限り（条件）", "V に堪えない（評価）", "V たが最後（公開後の結果）",
  "N たりとも（禁止）", "〜ものなら（非難）", "〜てはじめて分かる",
  "〜にもほどがある（動詞）"
]);

function getCoreGrammarEntries(level) {
  return level === "N5"
    ? [...lessonData[level].grammar, ...n5Study.grammarModules.flatMap((module) => module.items)]
    : [...lessonData[level].grammar, ...extraGrammar[level]];
}

const grammarCourse = Object.fromEntries(Object.keys(grammarStudyTargets).map((level) => {
  const core = getCoreGrammarEntries(level).map((item, index) => ({
    item, category: originalGrammarCategories[level][index],
    type: grammarVariantPatterns.has(item[0]) ? "variant" : grammarUsePatterns.has(item[0]) ? "use" : "construction",
    id: `${level}:grammar:${item[0]}`
  }));

  const authored = grammarBank[level].map(({ item, category }) => ({
    item, category, type: grammarVariantPatterns.has(item[0]) ? "variant" : grammarUsePatterns.has(item[0]) ? "use" : "construction",
    id: `${level}:grammar:${item[0]}`
  }));
  const lessons = [...core, ...authored];
  const target = grammarStudyTargets[level];
  const pairLimit = target - lessons.length;
  if (pairLimit < 0) throw new Error(`Grammar bank exceeds the agreed target for ${level}.`);
  // Paired lessons have two separate examples, not an invented combined sentence.
  // Freeze this order: guest completion still uses positional arrays.
  const candidates = Object.keys(grammarCategories).map((category) => {
    const entries = lessons.filter((lesson) => lesson.category === category && lesson.type !== "variant");
    const pairs = [];
    for (let distance = 1; distance < entries.length && pairs.length < pairLimit; distance++) {
      for (let i = 0; i + distance < entries.length && pairs.length < pairLimit; i++) {
        const a = entries[i];
        const b = entries[i + distance];
        if (a.item[3] === b.item[3] || a.item[0] === b.item[0]) continue;
        pairs.push({
          category, type: "pair", members: [a.id, b.id],
          id: `${level}:grammar-pair:v1:${a.item[0]}::${b.item[0]}`,
          item: [
            `${a.item[0]} ↔ ${b.item[0]}`,
            `Compare: ${a.item[1]} / ${b.item[1]}`,
            `${grammarCategoryGuidance[category]}\nA — ${a.item[0]}: ${a.item[2]}\nB — ${b.item[0]}: ${b.item[2]}\nStudy the two independent examples below. These expressions are not automatically interchangeable.`,
            `A: ${a.item[3]}\nB: ${b.item[3]}`,
            `A: ${a.item[4]}\nB: ${b.item[4]}`
          ]
        });
      }
    }
    return pairs;
  });
  let round = 0;
  while (lessons.length < target) {
    let added = false;
    for (const pairs of candidates) {
      if (lessons.length === target) break;
      if (pairs[round]) { lessons.push(pairs[round]); added = true; }
    }
    if (!added) throw new Error(`Not enough relevant paired grammar lessons for ${level}.`);
    round++;
  }
  if (new Set(lessons.map((lesson) => lesson.id)).size !== lessons.length) throw new Error(`Duplicate grammar IDs in ${level}.`);
  return [level, lessons];
}));

function getGrammarCounts(level) {
  return grammarCourse[level].reduce((counts, lesson) => {
    counts[lesson.type]++;
    return counts;
  }, { construction: 0, use: 0, variant: 0, pair: 0 });
}