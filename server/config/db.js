import mongoose from "mongoose";
import { MongoMemoryServer } from "mongodb-memory-server";

let cached = global._mongooseCache;
let isMemoryServer = false;

if (!cached) {
  cached = global._mongooseCache = { conn: null, promise: null };
}

export async function connectDB() {
  if (cached.conn) return cached.conn;

  if (!cached.promise) {
    let uri = process.env.MONGO_URI;

    try {
      const testConn = await mongoose.createConnection(uri).asPromise();
      await testConn.close();
    } catch {
      console.log("MongoDB not found, starting in-memory server...");
      const mongod = await MongoMemoryServer.create();
      uri = mongod.getUri();
      isMemoryServer = true;
      global._mongoMemoryServer = mongod;
    }

    cached.promise = mongoose.connect(uri).then((m) => m);
  }

  cached.conn = await cached.promise;
  return { conn: cached.conn, isMemoryServer };
}

export { isMemoryServer };
