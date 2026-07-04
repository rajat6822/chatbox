import * as authController from '../controllers/auth.controller.js'
import { Router } from 'express'
import * as authValidator from '../validator/auth.validator.js'

const authRouter = Router()

// Route for registration
authRouter.post('/register',authValidator.registerValidator , authController.registerUser)

// ROute for use login
authRouter.post('/login', authValidator.loginValidator, authController.loginUser)

// Route for user logout
authRouter.post('/logout', authController.logoutUser)

// Route for refreshing refresh & access token
authRouter.post('/refresh-token', authController.refreshTokenController)

