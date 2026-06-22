import mongoose from "mongoose";

export const DataBase = async () => {
  if (mongoose.connections[0].readyState) return;

  await mongoose.connect(process.env.DB_URL as string);
  console.log("MongoDB connected");
};