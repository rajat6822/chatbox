import jwt from 'jsonwebtoken'
import config from '../config/config.js'

// generates a JWT access token for the given userId
export const generateAccessToken = (userId) => {
    const accessToken = jwt.sign({userId}, config.JWT_ACCESS_TOKEN_SECRET, {expiresIn: '15m'})
    return accessToken
}

// generates a JWT refresh token for the given userId
export const generateRefreshToken = (userId) => {
    const refreshToken = jwt.sign({userId}, config.JWT_REFRESH_TOKEN_SECRET, {expiresIn: '7d'})
    return refreshToken
}

// Verifies the provided JWT access token
export const verifyAccessToken = (token) => {
    try {

        const decoded = jwt.verify(token, config.JWT_ACCESS_TOKEN_SECRET)
        return decoded
        
    } catch (error) {
        throw new Error('Invalid or expired aceess token')
    }
}

// Verifies the provided JWT token
export const verifyRefreshToken = (token) => {
    try {

        const decoded = jwt.verify(token, config.JWT_REFRESH_TOKEN_SECRET)
        return decoded
        
    } catch (error) {
        throw new Error('Invalid or expired aceess token')
    }
}