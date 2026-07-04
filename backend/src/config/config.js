import { config } from "dotenv";
config()

if(!process.env.MONGO_URI) {
    throw new Error('MONGO_URI is not defined')
}

if(!process.env.JWT_ACCESS_TOKEN_SECRET) {
    throw new Error('jwt acces token is not defined')
}

if(!process.env.JWT_REFRESH_TOKEN_SECRET) {
    throw new Error('jwt refresh token is not defined')
}

const _config = {
    MONGO_URI: process.env.MONGO_URI || 'mongodb://localhost:9000/chatbox',
    JWT_ACCESS_TOKEN_SECRET: process.env.JWT_ACCESS_TOKEN_SECRET,
    JWT_REFRESH_TOKEN_SECRET: process.env.JWT_REFRESH_TOKEN_SECRET
}

export default Object.freeze(_config)