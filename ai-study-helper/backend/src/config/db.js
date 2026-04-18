import mongoose from "mongoose";

const isDevelopment = process.env.NODE_ENV !== "production";

export const connectDB = async () => {
  const mongoUri = process.env.MONGO_URI;
  
  if (!mongoUri || mongoUri.includes("your_mongodb_connection_string_here")) {
    if (!isDevelopment) {
      throw new Error("MONGO_URI is required in production");
    }
    const { MongoMemoryServer } = await import("mongodb-memory-server");
    const memoryServer = await MongoMemoryServer.create();
    await mongoose.connect(memoryServer.getUri());
    console.log("Connected to in-memory MongoDB for development");
    return;
  }

  await mongoose.connect(mongoUri);
  console.log("MongoDB connected");
};
