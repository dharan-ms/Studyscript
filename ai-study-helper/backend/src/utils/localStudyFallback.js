const toSentences = (text) =>
  text
    .replace(/\s+/g, " ")
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter(Boolean);

const clip = (value, max = 220) => (value.length > max ? `${value.slice(0, max)}...` : value);

const firstWords = (text, count = 10) => text.split(/\s+/).slice(0, count).join(" ");
const normalize = (text) => text.replace(/\s+/g, " ").trim();

const buildMcqBlock = (index, sentence, sentences) => {
  const cleanedSentence = normalize(sentence);
  const subject = clip(firstWords(cleanedSentence, 8), 70);
  const correct = clip(firstWords(cleanedSentence, 16), 120);

  const distractorPool = sentences
    .filter((s) => s !== sentence)
    .map((s) => clip(firstWords(normalize(s), 16), 120))
    .filter(Boolean);

  while (distractorPool.length < 3) {
    distractorPool.push(`An unrelated claim not supported by these notes (${distractorPool.length + 1})`);
  }

  const answerIndex = index % 4;
  const options = [];
  let d = 0;
  for (let pos = 0; pos < 4; pos += 1) {
    if (pos === answerIndex) {
      options.push(correct);
    } else {
      options.push(distractorPool[d]);
      d += 1;
    }
  }

  const labels = ["A", "B", "C", "D"];
  return `${index + 1}. According to the notes, which statement is most accurate about "${subject}"?\n${
    labels[0]
  }) ${options[0]}\n${labels[1]}) ${options[1]}\n${labels[2]}) ${options[2]}\n${labels[3]}) ${
    options[3]
  }\nAnswer: ${labels[answerIndex]}`;
};

export const buildLocalStudyPack = (notes) => {
  const sentences = toSentences(notes).slice(0, 20);
  const summaryLines = sentences.slice(0, 8).map((line) => `- ${clip(line)}`);
  const keyPointLines = sentences.slice(0, 6).map((line, idx) => `${idx + 1}. ${clip(line)}`);

  const quizLines = Array.from({ length: 5 }, (_, i) => {
    const base = sentences[i] || "This topic is covered in your notes.";
    return buildMcqBlock(i, base, sentences.length ? sentences : [base]);
  });

  const flashcardLines = Array.from({ length: 5 }, (_, i) => {
    const base = sentences[i] || "This topic is covered in your notes.";
    return `Q: What should you remember about "${clip(base, 80)}"?\nA: ${clip(base, 180)}`;
  });

  return {
    summary:
      summaryLines.join("\n") ||
      "- Local fallback summary generated. Gemini quota/rate limit was reached.",
    keyPoints:
      keyPointLines.join("\n") ||
      "1. Local fallback key points generated because Gemini is currently unavailable.",
    quiz: quizLines.join("\n\n"),
    flashcards: flashcardLines.join("\n\n")
  };
};

export const buildLocalChatReply = (notes, userQuestion) => {
  const questionWords = userQuestion
    .toLowerCase()
    .split(/\W+/)
    .filter((w) => w.length > 3);
  const sentences = toSentences(notes);
  const matched = sentences.find((s) =>
    questionWords.some((word) => s.toLowerCase().includes(word))
  );

  if (matched) {
    return `Local fallback answer (Gemini unavailable right now): ${clip(matched, 280)}`;
  }
  return "I could not find this in your notes. (Local fallback mode while Gemini is rate-limited.)";
};
