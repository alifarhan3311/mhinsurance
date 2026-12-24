import mongoose from 'mongoose';

// Kept on `global` so a warm serverless instance reuses its connection.
const cached = (global._mongoose ??= { conn: null, promise: null });

export async function connectDB() {
  if (cached.conn) return cached.conn;
  cached.promise ??= mongoose.connect(process.env.MONGODB_URI, {
    dbName: 'mh_insurance',
    maxPoolSize: 10,
    serverSelectionTimeoutMS: 8000,
    bufferCommands: false,
  });
  try {
    cached.conn = await cached.promise;
  } catch (error) {
    // Forget the failed attempt so the next request can try again.
    cached.promise = null;
    throw error;
  }
  return cached.conn;
}
