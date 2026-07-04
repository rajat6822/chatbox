import userModel from "../models/user.model.js";

// Creates a new user with the provided userName, email, password 
export const createUser = async ({userName, email, password}) => {

    const user = await userModel.create({ userName, email, password })

    return user
}

// Retrieves a user by provided email or userName
export const getUserByEmailOrUsername = async ({email, userName}) => {

    const user = await userModel.findOne({
        $or: [
            {email},
            {userName}
        ]
    })

    return user
}

// Retrieves a user by provided userId
export const getUserById = async (userId) => {
    const user = await userModel.findById(userId)
    return user
}