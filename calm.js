(() => {
    const proverbs = [
      ["千里の道も一歩から", "せんりのみちもいっぽから", "A journey of a thousand miles begins with a single step."],
      ["継続は力なり", "けいぞくはちからなり", "Steady practice is strength."],
      ["塵も積もれば山となる", "ちりもつもればやまとなる", "Even specks of dust pile up into a mountain."],
      ["七転び八起き", "ななころびやおき", "Fall seven times, get up eight."],
      ["急がば回れ", "いそがばまわれ", "When in a hurry, take the steady path."],
      ["石の上にも三年", "いしのうえにもさんねん", "Patience brings results in time."],
      ["習うより慣れよ", "ならうよりなれよ", "Get used to it, rather than only studying it."],
      ["失敗は成功のもと", "しっぱいはせいこうのもと", "Mistakes are the seeds of success."],
      ["好きこそ物の上手なれ", "すきこそもののじょうずなれ", "You grow skilled at what you enjoy."],
      ["一歩ずつ", "いっぽずつ", "One step at a time."]
    ];
    const sidebar = document.querySelector(".sidebar");
    if (!sidebar) return;
    const today = new Date();
    const dayNumber = Math.floor((today - new Date(today.getFullYear(), 0, 0)) / 86400000);
    const [japanese, reading, english] = proverbs[dayNumber % proverbs.length];
    let note = sidebar.querySelector(".sidebar-note");
    if (!note) {
      note = document.createElement("div");
      note.className = "sidebar-note";
      const footer = sidebar.querySelector(".sidebar-footer");
      if (footer) footer.before(note);
      else sidebar.append(note);
    }
    note.innerHTML = `<span class="daily-proverb-label">TODAY'S WORDS</span>
      <span class="daily-proverb-jp" lang="ja">${japanese}</span>
      <span class="daily-proverb-reading" lang="ja">${reading}</span>
      <span class="daily-proverb-en">${english}</span>`;
  })();
  