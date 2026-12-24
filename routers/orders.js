import { Router } from "express";
import { getAllOrders, getOrderById, createOrder, deleteOrderById, putOrderById, productsOrderById } from "../controllers/orders.js";
import { auth } from "../middleware/auth.js"

const orderRouter = Router()

orderRouter.get('/all', getAllOrders)
orderRouter.get('/:id', getOrderById)
orderRouter.post('/', createOrder)
orderRouter.delete('/:id', deleteOrderById)
orderRouter.put('/:id', putOrderById)
orderRouter.get('/product/:id', productsOrderById)
orderRouter.get('/', (req, res) => res.send('orderRouter'))

export default orderRouter