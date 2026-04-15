import express from "express";
import { authMiddleware } from "../middleware/auth.js";
import { Document } from "../../../db/index.js";
import { generateText } from "../services/gemini.js";
import { buildLocalChatReply } from "../utils/localStudyFallback.js";

const router = express.Router();

router.post("/chat", authMiddleware, async (req, res, next) => {
  try {
    const { documentId, message } = req.body;
    if (!documentId || !message) {
      return res.status(400).json({ message: "documentId and message are required" });
    }

    const doc = await Document.findOne({ _id: documentId, userId: req.user.id });
    if (!doc) {
      return res.status(404).json({ message: "Document not found" });
    }

    const notes = doc.extractedText.slice(0, 12000);
    const prompt = `You are a study assistant. Answer based only on provided notes.
If the answer is not in notes, reply: "I could not find this in your notes."

Notes:
${notes}

Question:
${message}`;

    const reply = await generateText(prompt);
    res.json({ reply });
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
      const reply = buildLocalChatReply(doc.extractedText || "", req.body.message || "");
      return res.json({
        reply,
        usedFallback: true,
        message: "Gemini is rate-limited. Responded with local fallback."
      });
    }
    next(error);
  }
});

export default router;
