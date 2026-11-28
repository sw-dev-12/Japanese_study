function businessTable(headers, rows, japaneseColumns = [0]) {
    return `<div class="kanji-table-wrap"><table class="business-table"><thead><tr>${headers.map((header) => `<th scope="col">${header}</th>`).join("")}</tr></thead>
      <tbody>${rows.map((row) => `<tr>${row.map((cell, index) =>
        `<td${japaneseColumns.includes(index) ? ' lang="ja" class="business-ja"' : ""}>${cell}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
  }
  
  function businessBlock(title, caption, content) {
    return `<section class="lesson-block"><div class="lesson-block-heading"><div><h3>${title}</h3></div>${caption ? `<span class="lesson-caption">${caption}</span>` : ""}</div>${content}</section>`;
  }
  
  function businessExample(japanese, english) {
    return `<p class="grammar-example" lang="ja">${japanese}<span class="grammar-translation" lang="en">${english}</span></p>`;
  }
  
  function businessDialogue({ context, lines }) {
    return `<div class="conversation-card"><div class="conversation-context">${context}</div>${lines.map(([speaker, japanese, english]) =>
      `<div class="conversation-line"><span class="speaker" lang="ja">${speaker}</span><div><span class="conversation-japanese" lang="ja">${japanese}</span><span class="conversation-translation">${english}</span></div></div>`).join("")}</div>`;
  }
  
  function phraseCards(rows) {
    return `<div class="grammar-grid">${rows.map(([japanese, english, note]) =>
      `<article class="grammar-card"><span class="grammar-pattern" lang="ja">${japanese}</span><span class="grammar-meaning">${english}</span><p class="grammar-explanation">${note}</p></article>`).join("")}</div>`;
  }
  
  const businessRenderers = {
    start: () => businessBlock("What Business Japanese is", "Situations, not a test level", `
        <p class="study-help">Business Japanese is everyday Japanese used with the right politeness for the workplace: keigo, set phrases, email and phone conventions, and meeting language. Many phrases are fixed expressions — learn them as whole units before analysing their grammar.</p>
        ${businessTable(["When", "Focus"], businessData.studyPath, [])}
        <p class="study-help">Customs differ by company and industry. Treat these lessons as safe defaults and follow what your colleagues do.</p>`) +
      businessBlock("BJT Business Japanese Proficiency Test", "Official information", `
        <p class="study-help">The BJT is run by the Japan Kanji Aptitude Testing Foundation. It is a computer-based test with no pass/fail: results are a score from 0 to 800, calculated with item response theory, and placed in one of six levels. It has three parts: <strong>Listening comprehension</strong>, <strong>Listening &amp; reading comprehension</strong> and <strong>Reading comprehension</strong>.</p>
        ${businessTable(["Level", "Score", "Guideline"], businessData.bjtLevels, [])}
        <p class="study-help">Check fees, test centres, timings and current rules on the <a href="https://www.kanken.or.jp/bjt/english/" rel="noopener">official BJT site</a> before booking.</p>`),
  
    keigo: () => businessBlock("Three types of polite language", "敬語", `
        <div class="grammar-grid">${businessData.registers.map(([name, reading, english, use, example, translation]) =>
          `<article class="grammar-card"><span class="grammar-pattern" lang="ja">${name}</span><span class="grammar-meaning"><span lang="ja">${reading}</span> · ${english}</span><p class="grammar-explanation">${use}</p>${businessExample(example, translation)}</article>`).join("")}</div>`) +
      businessBlock("Respectful & humble verbs", "Their action ↑ / my action ↓", `
        <p class="study-help">Use the respectful form for the listener's or a third party's actions, and the humble form for your own or your company's actions toward them.</p>
        ${businessTable(["Plain", "尊敬語 (their action)", "謙譲語 (my action)", "Meaning"], businessData.verbs, [0, 1, 2])}`) +
      businessBlock("Regular keigo patterns", "For verbs without special forms", `
        <div class="grammar-grid">${businessData.keigoPatterns.map(([pattern, use, forms, example, translation]) =>
          `<article class="grammar-card"><span class="grammar-pattern" lang="ja">${pattern}</span><span class="grammar-meaning">${use}</span><p class="grammar-explanation" lang="ja">${forms}</p>${businessExample(example, translation)}</article>`).join("")}</div>
        <p class="study-help">させていただく is appropriate when you act with the listener's permission or for their benefit. Overusing it sounds unnatural; often いたします is enough.</p>`) +
      businessBlock("Inside vs outside (内と外)", "Who you are talking to matters", `
        <p class="study-help">When speaking to someone outside your company, your own colleagues — even the president — are part of your “inside” group. Drop titles and さん, and use humble verbs about them.</p>
        ${businessTable(["Talking to", "Japanese", "English"], businessData.uchiSoto, [1])}
        ${businessTable(["Word", "Reading", "Meaning", "Use"], businessData.companyWords, [0, 1])}`) +
      businessBlock("Common mistakes", "Avoid these", businessTable(["Avoid", "Use instead", "Why"], businessData.mistakes, [0, 1])),
  
    greetings: () => businessBlock("Everyday workplace greetings", "", phraseCards(businessData.greetings)) +
      businessBlock("Self-introduction template", "自己紹介", `${businessExample(businessData.selfIntro.japanese, businessData.selfIntro.english)}
        <ul class="business-list">${businessData.selfIntro.notes.map((note) => `<li>${note}</li>`).join("")}</ul>`) +
      businessBlock("Business-card exchange", "名刺交換", `<ol class="business-list">${businessData.businessCards.map((step) => `<li>${step}</li>`).join("")}</ol>`),
  
    email: () => businessBlock("Email structure", "Top to bottom", businessTable(["Part", "English", "Example / tip"], businessData.emailStructure, [0])) +
      businessBlock("Email templates", "Adapt names and dates", businessData.emails.map(({ title, japanese, english }) => `
        <details class="business-email"><summary>${title}</summary><div class="business-email-grid">
          <pre lang="ja">${japanese}</pre><pre lang="en">${english}</pre></div></details>`).join("")) +
      businessBlock("Useful email phrases", "", phraseCards(businessData.emailPhrases)),
  
    phone: () => businessBlock("Phone phrases", "電話応対", phraseCards(businessData.phonePhrases)) +
      businessBlock("Dialogue: taking a message", "", businessDialogue(businessData.phoneDialogue)) +
      businessBlock("Message memo checklist", "伝言メモ", `<ul class="business-list">${businessData.messageMemo.map((item) => `<li lang="ja">${item}</li>`).join("")}</ul>`),
  
    meetings: () => businessBlock("Meeting phrases", "会議", phraseCards(businessData.meetingPhrases)) +
      businessBlock("Dialogue: discussing a launch date", "", businessDialogue(businessData.meetingDialogue)),
  
    workplace: () => businessBlock("報連相 (hō-ren-sō)", "Report · inform · consult", `
        <div class="grammar-grid">${businessData.horenso.map(([word, reading, english, use, example, translation]) =>
          `<article class="grammar-card"><span class="grammar-pattern" lang="ja">${word}</span><span class="grammar-meaning"><span lang="ja">${reading}</span> · ${english}</span><p class="grammar-explanation">${use}</p>${businessExample(example, translation)}</article>`).join("")}</div>`) +
      businessBlock("Cushion words (クッション言葉)", "Soften requests and refusals", businessTable(["Japanese", "English", "When"], businessData.cushions, [0])) +
      businessBlock("Common situations", "", `<div class="grammar-grid">${businessData.situations.map(([situation, japanese, english]) =>
        `<article class="grammar-card"><span class="grammar-meaning">${situation}</span>${businessExample(japanese, english)}</article>`).join("")}</div>`),
  
    vocabulary: () => businessData.vocabulary.map(([title, words]) => businessBlock(title, `${words.length} words`,
      `<div class="vocabulary-grid">${words.map(([word, reading, meaning]) =>
        `<article class="vocabulary-card"><h5 lang="ja">${word}</h5><span class="word-reading" lang="ja">${reading}</span><p>${meaning}</p></article>`).join("")}</div>`)).join(""),
  
    practice: () => businessBlock("Business Japanese practice", "Original questions · not a mock BJT", `
        <p class="study-help">Choose the most appropriate answer, then check. Scores are not saved.</p>
        <form id="business-quiz" novalidate><div class="practice-grid">${businessData.quiz.map((question, index) => `
          <fieldset class="practice-question"><legend>${index + 1}. ${question.prompt}</legend>
            ${question.options.map((option, optionIndex) => `<label><input type="radio" name="question-${index}" value="${optionIndex}" /><span lang="ja">${option}</span></label>`).join("")}
            <p class="practice-feedback" hidden></p></fieldset>`).join("")}</div>
          <div class="practice-actions"><button class="study-button" type="submit">Check answers</button><button class="study-button secondary" type="reset">Try again</button><p id="business-quiz-result" role="status" aria-live="polite"></p></div>
        </form>`)
  };
  
  function connectBusinessQuiz() {
    const form = document.getElementById("business-quiz");
    if (!form) return;
    const feedback = [...form.querySelectorAll(".practice-feedback")];
    const clear = () => {
      feedback.forEach((item) => { item.hidden = true; });
      form.querySelector("#business-quiz-result").textContent = "";
    };
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      let correct = 0;
      let answered = 0;
      businessData.quiz.forEach((question, index) => {
        const selected = form.querySelector(`input[name="question-${index}"]:checked`);
        const isCorrect = selected !== null && Number(selected.value) === question.answer;
        if (selected) answered++;
        if (isCorrect) correct++;
        feedback[index].hidden = false;
        feedback[index].dataset.correct = String(isCorrect);
        feedback[index].textContent = `${selected ? isCorrect ? "Correct." : "Not quite." : "Not answered."} Answer: ${question.options[question.answer]} ${question.explanation}`;
      });
      form.querySelector("#business-quiz-result").textContent =
        `${correct} / ${businessData.quiz.length} correct; ${answered} / ${businessData.quiz.length} answered.`;
    });
    form.addEventListener("reset", clear);
    form.addEventListener("change", clear);
  }
  
  function showBusinessSection() {
    const section = businessData.sections.find(([id]) => id === location.hash.slice(1));
    document.querySelectorAll("[data-business-overview]").forEach((element) => { element.hidden = Boolean(section); });
    const content = document.getElementById("business-content");
    content.hidden = !section;
    if (!section) {
      content.innerHTML = "";
      document.title = "Business Japanese — Nihongo Kaidan";
      return;
    }
    const [id, title, description] = section;
    const index = businessData.sections.indexOf(section);
    const previous = businessData.sections[index - 1];
    const next = businessData.sections[index + 1];
    content.innerHTML = `<a class="section-back" href="#topics">← Back to Business Japanese topics</a>
      <div class="section-heading"><div><div class="eyebrow">BUSINESS JAPANESE · ${String(index + 1).padStart(2, "0")}</div>
        <h1 class="page-title" id="business-section-title" tabindex="-1">${title}<span>.</span></h1><p>${description}</p></div></div>
      ${businessRenderers[id]()}
      <nav class="business-pager" aria-label="Business topics">
        ${previous ? `<a href="#${previous[0]}">← ${previous[1]}</a>` : "<span></span>"}
        ${next ? `<a href="#${next[0]}">${next[1]} →</a>` : ""}
      </nav>`;
    connectBusinessQuiz();
    document.title = `${title} · Business Japanese — Nihongo Kaidan`;
  }
  
  document.getElementById("business-topic-cards").innerHTML = businessData.sections.map(([id, title, description], index) =>
    `<a class="study-section-card" href="#${id}"><span class="topic-number">${String(index + 1).padStart(2, "0")}</span><h3>${title}</h3><p>${description}</p><span>Open ${title} →</span></a>`).join("");
  showBusinessSection();
  window.addEventListener("hashchange", () => {
    showBusinessSection();
    window.scrollTo(0, 0);
    const heading = document.getElementById(location.hash === "#topics" ? "topics-title" : "business-section-title");
    heading?.focus({ preventScroll: true });
  });
  