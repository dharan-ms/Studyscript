import mongoose from "../../../db/mongoose.js";

export const connectDB = async () => {
  const mongoUri = process.env.MONGO_URI;
  if (!mongoUri || mongoUri.includes("your_mongodb_connection_string_here")) {
    throw new Error("Invalid MONGO_URI in backend/.env. Add your real mongodb+srv://... URI");
  }
  if (!mongoUri.startsWith("mongodb://") && !mongoUri.startsWith("mongodb+srv://")) {
    throw new Error("MONGO_URI must start with mongodb:// or mongodb+srv://");
  }
  await mongoose.connect(mongoUri);
  console.log("MongoDB connected");
};
