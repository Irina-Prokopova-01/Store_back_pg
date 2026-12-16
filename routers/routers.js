import express from "express"
import userRouter from "./users.js"

const mainRouter = express.Router()

mainRouter.use('/user', userRouter)
mainRouter.use('/test', (req, res) => res.send('Connected'))


export default mainRouter