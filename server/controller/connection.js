import mongoose from 'mongoose';
const connectDB = async () => {
  try {
    // process.env.MONGO_URI pulls the string from your .env file
    const conn = await mongoose.connect("mongodb+srv://irfanshahzad1491_db_user:h8UBBJfuwquIxPy6@irfan1491.bih7mes.mongodb.net/?appName=Irfan1491");
    
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1); // Stop the app if connection fails
  }
};
export default connectDB;