export const errorHandler = (error, req, res, next) => {
  console.error(error);
  const message = String(error?.message || "");
  if (message.includes("429") || message.toLowerCase().includes("quota")) {
    return res.status(429).json({
      message: "Gemini quota exceeded. Please wait a bit and try again."
    });
  }
  const status = error.status || 500;
  res.status(status).json({
    message: error.message || "Internal server error"
  });
};
