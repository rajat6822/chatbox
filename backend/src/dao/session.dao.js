import sessionModel from "../models/session.model.js";

// Create a new session for a user with the provided userId and refreshToken
export const createSession = async ({userId, refreshToken}) => {
    const session = await sessionModel.create({userId, refreshToken})

    return session
}

// Retrieves a session by the provided userId
export const getSessionByuserId = async (userId) => {
    const session = await sessionModel.findOne({userId})
    
    return session
}

// update refresh token for a session by userId
export const updateSessionByUserid = async (userId, {refreshToken}) => {
        const sesison = await sessionModel.findOneAndUpdate(
            {userId},
            {refreshToken},
            {new: true}
        )
        
        return session
}

// Deletes a session by the provided userId
export const deleteSessionByUserId = async (req, res) => {
    const session = await sessionModel.findOneAndDelete({userId})
    return session
}