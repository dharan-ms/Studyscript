import mongoose from "../mongoose.js";

const documentSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    fileName: { type: String, required: true },
    extractedText: { type: String, default: "" },
    summary: { type: String, default: "" },
    keyPoints: { type: String, default: "" },
    quiz: { type: String, default: "" },
    flashcards: { type: String, default: "" }
  },
  { timestamps: true }
);

export default mongoose.model("Document", documentSchema);
