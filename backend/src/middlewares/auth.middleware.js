import * as authUtils from '../utils/auth.utils'

// Middleware to authenticate user using access token
export const authUser = async (req, res, next) => {
    const accessToken = req.headers['authorization']?.split('')[1]

    if((!accessToken)) {
        return res.status(401).json({message: 'Access token is missing'})
    }

    try {
        const decoded = authUtils.verifyAccessToken(accessToken)
        req.user = decoded
        next()
    } catch (error) {
        return res.status(401).json({message: 'Invalid or expired access token'}) 
    }
}