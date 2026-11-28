const originalKanji = new Set(Object.values(lessonData).flatMap((lesson) =>
    lesson.kanjiTopics.flatMap((topic) => topic.items.map(([character]) => character))
  ));
  const formatKunReading = (reading) => reading.replace(/\.(.+)$/, "($1)");
  const escapeDictionaryText = (text) => text.replace(/[&<>"']/g, (character) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character]
  );
  const dictionaryByCharacter = new Map(kanjiCatalog.map((entry) => [entry.character, entry]));
  for (const level of ["N5", "N4", "N3", "N2", "N1"]) {
    const items = lessonData[level].kanjiTopics.flatMap((topic) => topic.items);
    kanjiCatalog.filter((entry) => entry.level === level && !originalKanji.has(entry.character)).forEach((entry) => {
      kanjiReadings[level][entry.character] = [
        entry.kun.map(formatKunReading).join("・") || "—",
        entry.on.join("・") || "—"
      ];
      items.push([entry.character, "", escapeDictionaryText(entry.meanings.join("; "))]);
    });
    const groups = new Map(kanjiCategories.map((category) => [category.id, {
      id: `topic-${category.id}`,
      title: category.title,
      items: []
    }]));
    items.forEach((item) => {
      const meanings = dictionaryByCharacter.get(item[0])?.meanings || [item[2]];
      groups.get(getKanjiCategory(item[0], meanings)).items.push(item);
    });
    lessonData[level].kanjiTopics = [...groups.values()].filter((group) => group.items.length);
  }
  