import pdfParse from "pdf-parse";
import Tesseract from "tesseract.js";

export const extractTextFromFile = async (file) => {
  if (!file) {
    throw new Error("No file uploaded");
  }

  const mimeType = file.mimetype;

  if (mimeType === "application/pdf") {
    const parsed = await pdfParse(file.buffer);
    return parsed.text || "";
  }

  if (mimeType.startsWith("image/")) {
    const result = await Tesseract.recognize(file.buffer, "eng");
    return result.data.text || "";
  }

  if (mimeType.startsWith("text/")) {
    return file.buffer.toString("utf-8");
  }

  throw new Error("Unsupported file type. Upload PDF, image, or text.");
};
