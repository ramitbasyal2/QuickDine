import mongoose from "mongoose";

const connectDB = async () => {
      try {
          mongoose.connection.on('connected', ()=> console.log("MongoDb Connected"));
          await mongoose.connect(process.env.MONGODB_URL!);
           
      } catch (error) {
        console.log("database error")
      }
}


export default connectDB;