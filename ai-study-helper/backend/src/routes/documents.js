import express from "express";
import multer from "multer";
import { Document } from "../../../db/index.js";
import { authMiddleware } from "../middleware/auth.js";
import { extractTextFromFile } from "../utils/extractText.js";
import { generateText } from "../services/gemini.js";
import { buildLocalStudyPack } from "../utils/localStudyFallback.js";

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() });

router.post("/upload", authMiddleware, upload.single("file"), async (req, res, next) => {
  try {
    const extractedText = await extractTextFromFile(req.file);
    const fileName = req.file?.originalname || "text-input.txt";
    const doc = await Document.create({
      userId: req.user.id,
      fileName,
      extractedText
    });

    res.status(201).json(doc);
  } catch (error) {
    next(error);
  }
});

router.post("/process", authMiddleware, async (req, res, next) => {
  try {
    const { documentId } = req.body;
    const doc = await Document.findOne({ _id: documentId, userId: req.user.id });
    if (!doc) {
      return res.status(404).json({ message: "Document not found" });
    }

    if (!doc.extractedText || doc.extractedText.trim().length < 20) {
      return res.status(400).json({ message: "Extracted text is too short to process" });
    }

    const notes = doc.extractedText.slice(0, 10000);
    const combinedPrompt = `You are an AI study helper.
Using ONLY the notes below, return a valid JSON object with keys:
"summary", "keyPoints", "quiz", "flashcards".

Requirements:
- "summary": 5-10 bullet points in simple language (single string with newlines)
- "keyPoints": important bullets (single string with newlines)
- "quiz": exactly 5 MCQs with answers (single string with newlines)
- "flashcards": Q&A flashcards (single string with newlines)
- Return ONLY JSON, no markdown fences.

Notes:
${notes}`;

    const combined = await generateText(combinedPrompt);
    let parsed;
    try {
      parsed = JSON.parse(combined);
    } catch {
      // Fallback: if model returns wrapped text, keep raw response in all fields.
      parsed = {
        summary: combined,
        keyPoints: combined,
        quiz: combined,
        flashcards: combined
      };
    }

    const summary = parsed.summary || "";
    const keyPoints = parsed.keyPoints || "";
    const quiz = parsed.quiz || "";
    const flashcards = parsed.flashcards || "";

    doc.summary = summary;
    doc.keyPoints = keyPoints;
    doc.quiz = quiz;
    doc.flashcards = flashcards;
    await doc.save();

    res.json(doc);
  } catch (error) {
    const message = String(error?.message || "");
    const lowerMessage = message.toLowerCase();
    const shouldUseFallback =
      message.includes("429") ||
      lowerMessage.includes("quota") ||
      lowerMessage.includes("api key not valid") ||
      lowerMessage.includes("api_key_invalid") ||
      lowerMessage.includes("gemini_api_key is not configured");

    if (shouldUseFallback) {
      const doc = await Document.findOne({ _id: req.body.documentId, userId: req.user.id });
      if (!doc) {
        return res.status(404).json({ message: "Document not found" });
      }
      const fallback = buildLocalStudyPack(doc.extractedText || "");
      doc.summary = fallback.summary;
      doc.keyPoints = fallback.keyPoints;
      doc.quiz = fallback.quiz;
      doc.flashcards = fallback.flashcards;
      await doc.save();
      return res.json({
        ...doc.toObject(),
        usedFallback: true,
        message: "Gemini is rate-limited. Generated local fallback output."
      });
    }
    next(error);
  }
});

router.get("/documents", authMiddleware, async (req, res, next) => {
  try {
    const docs = await Document.find({ userId: req.user.id }).sort({ createdAt: -1 });
    res.json(docs);
  } catch (error) {
    next(error);
  }
});

router.get("/documents/:id", authMiddleware, async (req, res, next) => {
  try {
    const doc = await Document.findOne({ _id: req.params.id, userId: req.user.id });
    if (!doc) {
      return res.status(404).json({ message: "Document not found" });
    }
    res.json(doc);
  } catch (error) {
    next(error);
  }
});

export default router;
