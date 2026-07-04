import express from 'express'
import morgan from 'morgan'
import cookieParser from 'cookie-parser'
import indexRoute from './routes/index.route.js'

const app = express()

// --------middleware-------
app.use(morgan('dev'))
app.use(express.json())
app.use(cookieParser())

// -------use routes-------
app.use('/api', indexRoute)
export default app