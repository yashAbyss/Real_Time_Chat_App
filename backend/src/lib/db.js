// import mongoose from "mongoose";

// export const connectDB=async()=>{
//     try {
//         const mongoUri = process.env.MONGODB_URI || process.env.MONGO_URI;
//         if (!mongoUri) {
//             throw new Error('Missing MongoDB URI: set MONGODB_URI or MONGO_URI in .env');
//         }
//         const conn = await mongoose.connect(mongoUri);
//         console.log(`MongoDB Connected: ${conn.connection.host}`);
//     } catch (error) {
//         console.log("MongoDB connection error:", error);
//     }
// };


import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI);
    console.log(`MongoDB connected: ${conn.connection.host}`);
  } catch (error) {
    console.log("MongoDB connection error:", error);
  }
};