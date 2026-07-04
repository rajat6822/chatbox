import { body } from "express-validator"
import { validateRequest } from "../utils/validation.utils.js"


export const registerValidator = [
    body('userName')
        .trim()
        .notEmpty().withMessage('User name is required')
        .isLength({ min: 3 }).withMessage('User name must be at least 3 characters long'),
    body('email')
        .trim()
        .normalizeEmail()
        .notEmpty().withMessage('Email is required')
        .isEmail().withMessage('Invalid email format'),
    body('password')
        .notEmpty().withMessage('password is required')
        .isLength({ min: 6 }).withMessage('Password must be at least 6 characters long'),
        validateRequest
]

export const loginValidator = [
    body('email')
        .trim()
        .normalizeEmail()
        .notEmpty().withMessage('Email is required')
        .isEmail().withMessage('Invalid email format'),
    body('password')
        .notEmpty().withMessage('password is required')
        .isLength({ min: 6 }).withMessage('Password must be at least 6 characters long'),
        validateRequest
]