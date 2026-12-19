import { Router } from "express";
import { getAllOrders, getOrderId, createOrder, deleteOrderId, putOrderId } from "../controllers/orders.js";

const orderRouter = Router()

orderRouter.get('/all', getAllOrders)
orderRouter.get('/:id', getOrderId)
orderRouter.post('/', createOrder)
orderRouter.delete('/:id', deleteOrderId)
orderRouter.put('/:id', putOrderId)
orderRouter.get('/', (req, res) => res.send('orderRouter'))

export default orderRouter