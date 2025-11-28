import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config({ path: './config/config.env' });

export const dbConnection = () => {
  mongoose.connect(process.env.MONGO_URI, {
    dbName: "RESTAURANT",
  })
    .then(() => {
      console.log("✅ Connected to database successfully!");
    })
    .catch((err) => {
      console.log(`❌ Error connecting to database: ${err}`);
    });
};

dbConnection();
  