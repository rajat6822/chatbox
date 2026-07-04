import mongoose from "mongoose"
import bcrypt from "bcryptjs"

const userSchema = new mongoose.Schema({
    userName: {
        type: String, 
        required: true,
        unique: true,
        index: true
    }, 
    email: {
        type: String,
        required: true,
        unique: true,
        index: true,
        trim: true
    },
    password: {
        type: String,
        required: true
    }
},{
    timestamps: true
})

userSchema.pre('save',async function() {
    if(this.isModified('password')) {
        const salt = await bcrypt.genSalt(10)
        this.password = await bcrypt.hash(this.password, salt)
    }
})

const userModel = mongoose.model('User', userSchema)

export default userModel