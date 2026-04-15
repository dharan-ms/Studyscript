import mongoose from "../../../db/mongoose.js";
import { MongoMemoryServer } from "mongodb-memory-server";

let memoryServer;

const isDevelopment = process.env.NODE_ENV !== "production";

const isPlaceholderMongoUri = (mongoUri) =>
  !mongoUri || mongoUri.includes("your_mongodb_connection_string_here");

export const connectDB = async () => {
  const mongoUri = process.env.MONGO_URI;
  if (isPlaceholderMongoUri(mongoUri)) {
    if (!isDevelopment) {
      throw new Error("Invalid MONGO_URI in backend/.env. Add your real mongodb+srv://... URI");
    }
    memoryServer = await MongoMemoryServer.create();
    await mongoose.connect(memoryServer.getUri());
    console.warn("MONGO_URI not set. Connected to in-memory MongoDB for development.");
    return;
  }
  if (!mongoUri.startsWith("mongodb://") && !mongoUri.startsWith("mongodb+srv://")) {
    throw new Error("MONGO_URI must start with mongodb:// or mongodb+srv://");
  }

  try {
    await mongoose.connect(mongoUri);
    console.log("MongoDB connected");
  } catch (error) {
    const isLocalMongoConnectionRefused =
      isDevelopment &&
      mongoUri.includes("127.0.0.1:27017") &&
      (error?.message || "").includes("ECONNREFUSED");

    if (!isLocalMongoConnectionRefused) {
      throw error;
    }

    memoryServer = await MongoMemoryServer.create();
    await mongoose.connect(memoryServer.getUri());
    console.warn("Local MongoDB unavailable. Connected to in-memory MongoDB for development.");
  }
};
