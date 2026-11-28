const examData = {
    N5: { pass: 80, sections: [["Vocabulary", 20], ["Grammar & reading", 40], ["Listening", 30]] },
    N4: { pass: 90, sections: [["Vocabulary", 25], ["Grammar & reading", 55], ["Listening", 35]] },
    N3: { pass: 95, sections: [["Vocabulary", 30], ["Grammar & reading", 70], ["Listening", 40]] },
    N2: { pass: 90, sections: [["Vocabulary, grammar & reading", 105], ["Listening", 50]] },
    N1: { pass: 100, sections: [["Vocabulary, grammar & reading", 110], ["Listening", 55]] }
  };
  
  function renderExamInfo(level) {
    const exam = examData[level];
    const beginner = level === "N5" || level === "N4";
    document.querySelector("#exam-info").innerHTML = `
      <h2>${level} exam: sections, timing &amp; passing scores</h2>
      <div class="exam-grid">
        <div><h3>Timed test sections</h3><ul>${exam.sections.map(([name, minutes]) =>
          `<li>${name}: <strong>${minutes} minutes</strong></li>`).join("")}</ul>
          <p><strong>${exam.sections.reduce((sum, [, minutes]) => sum + minutes, 0)} minutes of test time</strong>, excluding breaks and instructions. Listening time can vary slightly with the recording; follow your local test notice.</p></div>
        <div><h3>How to pass</h3><p><strong>Total: at least ${exam.pass} / 180 points</strong>, AND every scoring-section minimum below:</p>
          <ul>${beginner
            ? "<li>Vocabulary, grammar &amp; reading combined: <strong>38 / 120</strong></li><li>Listening: <strong>19 / 60</strong></li>"
            : "<li>Vocabulary &amp; grammar: <strong>19 / 60</strong></li><li>Reading: <strong>19 / 60</strong></li><li>Listening: <strong>19 / 60</strong></li>"}</ul>
          <p>Timed sections and scoring sections are different. You must take every required test section. A high total cannot compensate for a scoring section below its minimum.</p></div>
      </div>
      <p>JLPT uses scaled scores, not a simple percentage of questions answered correctly. There is no speaking or writing-production test.</p>
      <p class="exam-sources">Official sources, checked 23 October 2026:
        <a href="https://www.jlpt.jp/e/guideline/testsections.html" target="_blank" rel="noopener noreferrer">sections &amp; times</a> ·
        <a href="https://www.jlpt.jp/e/guideline/results.html" target="_blank" rel="noopener noreferrer">scores &amp; passing rules</a>. Check these pages for changes.</p>`;
  }
  