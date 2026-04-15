import { GoogleGenerativeAI } from "@google/generative-ai";

const modelCandidates = ["gemini-1.5-flash-latest", "gemini-1.5-flash", "gemini-2.0-flash"];

export const generateText = async (prompt) => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not configured");
  }

  const genAI = new GoogleGenerativeAI(apiKey);
  let lastError;

  for (const modelName of modelCandidates) {
    try {
      const candidate = genAI.getGenerativeModel({ model: modelName });
      const result = await candidate.generateContent(prompt);
      return result.response.text();
    } catch (error) {
      lastError = error;
    }
  }
  throw lastError;
};
