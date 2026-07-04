import mongoose from "mongoose";
import config from "./config.js";

async function connectDB() {
    try {
        await mongoose.connect(config.MONGO_URI)
        console.log('DB connected succesfully')
    } catch (error) {
        console.error('Error in connecting DB', error)
    }
}

export default connectDB