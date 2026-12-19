import express from "express"
import userRouter from "./users.js"
import productRouter from "./products.js"
import orderRouter from "./orders.js"

const mainRouter = express.Router()

mainRouter.use('/user', userRouter)
mainRouter.use('/product', productRouter)
mainRouter.use('/order', orderRouter)
mainRouter.use('/test', (req, res) => res.send('Connected'))


export default mainRouter