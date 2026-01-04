import mongoose from "mongoose";
 
const connectDB = async () => {
  try {
    // await mongoose.connect(`${process.env.MONGO_URI}`);
    await mongoose.connect(`mongodb+srv://ashu9908kumar_db_user:ESvoUrOzHrjKCLjC@cluster0.nhqegux.mongodb.net/?appName=Cluster0`);
    console.log("✅ MongoDB Connected");
  } catch (err) {
    console.error("❌ DB Error:", err.message);
    process.exit(1);
  }
};

export default connectDB;
