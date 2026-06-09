import type { QA } from "@/types/qa";

const fallbackAnswer = "I'm not sure about that, but I'd be happy to help with any questions about our services or products";

function normalizeText(value: string) {
  return value
    .trim()
    .toLowerCase()
    .replace(/[?.!,]/g, "")
    .replace(/\s+/g, " ");
}

export function findAnswer(question: string, qaList: QA[]) {
  const normalizedInput = normalizeText(question);
  if (!normalizedInput) return fallbackAnswer;

  const inputWords = normalizedInput.split(" ");

  let bestMatch: QA | null = null;
  let highestScore = 0;

  for (const item of qaList) {
    const normalizedTarget = normalizeText(item.question);
    let score = 0;

    // 1. Exact match gets highest priority
    if (normalizedInput === normalizedTarget) {
      score += 200;
    }

    // 2. Substring match
    if (normalizedTarget.includes(normalizedInput) || normalizedInput.includes(normalizedTarget)) {
      score += 100;
    }

    // 3. Keyword / Intent overlap matching
    if (item.keywords) {
      // Check if any of the keywords defined on the QA item appear in the user input
      for (const keyword of item.keywords) {
        if (inputWords.includes(keyword) || normalizedInput.includes(keyword)) {
          score += 40;
        }
      }
    }

    // 4. Token overlap (excluding tiny stop words)
    const targetWords = normalizedTarget.split(" ");
    const stopWords = ["is", "are", "the", "a", "an", "do", "you", "your", "to", "for", "in", "at", "of", "with", "about", "on"];
    
    for (const word of inputWords) {
      if (word && !stopWords.includes(word) && targetWords.includes(word)) {
        score += 20;
      }
    }

    if (score > highestScore) {
      highestScore = score;
      bestMatch = item;
    }
  }

  // Minimum threshold score to ensure we don't match completely unrelated phrases
  const THRESHOLD = 30;

  if (bestMatch && highestScore >= THRESHOLD) {
    return bestMatch.answer;
  }

  return fallbackAnswer;
}