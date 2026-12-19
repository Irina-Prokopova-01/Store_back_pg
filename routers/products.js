import { Router } from "express";
import { getAllProducts, createProduct, deleteProduct, putProduct, getProductId } from "../controllers/products.js";

const productRouter = Router()

productRouter.get('/all', getAllProducts)
productRouter.get('/:id', getProductId)
productRouter.delete('/:id', deleteProduct)
productRouter.post('/', createProduct)
productRouter.put('/:id', putProduct)
productRouter.get('/', (req, res) => res.send('productRouter'))

export default productRouter
