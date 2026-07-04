import * as userDao from '../dao/user.dao.js'
import * as sessionDao from '../dao/session.dao.js'
import * as authUtils from '../utils/auth.utils.js'
import config from '../config/config.js'

// Registers a new user with the provided username, email, and password
export const registerUser = async (req, res) => {

    const { userName, email, password } = req.body

    const isUserExist = await userDao.getUserByEmailOrUsername({ email, userName })

    if (isUserExist) {
        return res.status(400).json({ message: 'User already exists' })
    }

    const user = await userDao.createUser({ userName, email, password })

    const accessToken = authUtils.generateAccessToken(user._id)
    const refreshToken = authUtils.generateRefreshToken(user._id)

    await sessionDao.createSession({ userId: user._id, refreshToken })

    res.cookie('refreshToken', refreshToken, {
        httpOnly: true,
        secure: config==='production',
        sameSite: 'strict',
        maxAge: 7*24*60*60*1000 // 7 days
    })

    return res.status(201).json({
        message: "User registered succesfully",
        data: {
            id: user._id,
            userName: user.userName,
            email: user.email
        },
        accessToken
    })
} 

// Logs in a user with the provided email and password
export const loginUser = async (req, res) => {
    const {email, password} = req.body

    const user = await userDao.getUserByEmailOrUsername({email})

    if(!user) {
        return res.status(400).json({message: "Invalid email or password"})
    }

    const isPasswordValid = await user.comparePassword(password)

    if(!isPasswordValid) {
        return res.status(400).json({message: "Invalid email or password"})
    }

    const accessToken = authUtils.generateAccessToken(user._id)
    const refreshToken = authUtils.generateRefreshToken(user._id)

    await sessionDao.updateSessionByUserid({})

    res.cookie('refreshToken', refreshToken, {
        httpOnly: true,
        secure: config.NODE_ENV === 'production',
        sameSite: 'strict',
        maxAge: 7 * 24 * 60 * 60 * 1000
    })

    return res.status(200).json({
        message: 'User logged in successfully',
        data: {
            user: {
                id: user._id,
                username: user.userName,
                email: user.email
            },
            accessToken
        }
    })

}

// Logs out a user by clearing the refresh token cookie and deleting the session
export const logoutUser = async (req, res) => {

    const refreshToken = req.cookies.refreshToken

    if(!refreshToken) {
        return res.status(400).json({message: 'Refresh token not found'})
    }

    try {
        const decoded = authUtils.verifyRefreshToken
        await sessionDao.deleteSessionByUserId(decoded.userId)

        res.clearCookie('refreshToken', {
            httpOnly: true,
            secure: config.NODE_ENV === 'production',
            sameSite: 'strict'
        })

    } catch (error) {
        return res.status(400).json({message: 'Invalid or expired refresh token'})
    }


}

// Refreshes the access token and refresh token using the Provided refresh token
export const refreshTokenController = async (req, res) => {
    const refreshToken = req.cookie.refreshToken

    if(!refreshToken) {
        return res.status(400).json({message: 'Refresh token not found'})
    }

    try {
        const decoded  = authUtils.verifyRefreshToken(refreshToken)

        const session = await sessionDao.getSessionByuserId(decoded.userId)

        if(!session) {
            return res.status(400).json({message: 'Session not found'})
        }

        const isRefreshTokenValid = session.
        compareRefreshToken(refreshToken)

        if(!refreshToken) {
            return res.status(400).json({message: 'Invalid refresh token'})
        }

        const newAccessToken = authUtils.generateAccessToken(decoded.userId)
        const newRefreshToken = authUtils.generateRefreshToken(decoded.userId)

        await sessionDao.updateSessionByUserid(decoded.userId, {refreshToken: newRefreshToken})

        res.cookie('refreshToken', newRefreshToken, {
            httpOnly: true,
            secure: config.NODE_ENV === 'production',
            sameSite: 'strict',
            maxAge: 7 * 24 * 60 * 60 * 1000
        })
        
        return res.status(200).json({
            message: 'Tokens refreshed successfully',
            data: {
                accessToken: newAccessToken
            }
        })
        
    } catch (error) {
        return res.status(400).json({message: "Invalid or expired refresh token"})
    }
}

// Function for get me 
export const getMe = async (req, res) => {
    const userId = req.user.userId

    const user = userDao.getUserById(userId)

    if(!user) {
        return res.status(404).json({message: 'User not found'})
    }

    return res.status(200).json({
        message: 'User retrieved successfully',
        data: {
            user
        }
    })
}