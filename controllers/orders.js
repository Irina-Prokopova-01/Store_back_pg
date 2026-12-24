import { response } from "express";
import prisma from "../db.js";

export async function getAllOrders(req, res, next) {
   const order = await prisma.order.findMany({
    select: {
        id: true,
        userId: true,
        status: true,
        total: true,
        address: true,
        phone: true, 
        product: true,
        quantity: true,
    }
   })

   return res.status(200).send(order)
}

export async function getOrderById(req, res, next) {
    const {id} = req.params
    const order = await prisma.order.findFirst({
        where: {
            id: Number(id)
        },
        select: {
            userId: true,
            status: true,
            total: true,
            address: true,
            phone: true, 
            product: true,
            quantity: true,
        } 
    })

    return res.status(200).send(order)
    
}
export async function deleteOrderById(req, res, next) {
    const {id} = req.params
    const product = await prisma.order.delete({
        where: {
        id: Number(id)
        },
        select: {
            userId: true,
            status: true,
            total: true,
            address: true,
            phone: true, 
            product: true,
            quantity: true,
        } 
    })
    return res.status(200).send(product)
}

export async function putOrderById(req, res, next) {
    const {id} = req.params
    const {userId, total, address, phone, product, quantity} = req.body
    const productId = await prisma.order.update({
        where: {
            id: Number(id)
        },
        data: {
            userId,
            total,
            address,
            phone, 
            product,
            quantity,
        },
        select: {
            userId: true,
            total: true,
            address: true,
            phone: true, 
            product: true,
            quantity: true,
        }

    })
    return res.status(200).send(productId)
    
}

export async function createOrder(req, res, next) {
    const {userId, total, address, phone, product, quantity} = req.body
    const foundId = await prisma.product.findMany({
        where: {
            name: {in: product},
        },
        select: {
            id: true,
            price: true,
        }
    })

    const productIds = foundId.map((p) => String(p.id))

    const items = foundId.map((p) => Number(p.price))

    const totalPrice = items.reduce((sum, i) => (sum + i), 0)

    const userAutorisedId = req.user.id

    const order = await prisma.order.create({
        data: {
            userId: userAutorisedId,
            total: totalPrice,
            phone,
            address,
            product: productIds,
            quantity,
        },
        select: {
            userId: true,
            total: true,
            address: true,
            phone: true, 
            product: true,
            quantity: true,
        }
    })

    return res.status(201).send(order)
    
}

export async function productsOrderById(req, res, next) {
    const {id} = req.params

    const order = await prisma.order.findFirst({
        where: {
            id: Number(id)
        },
        select: {
            id: true,
            userId: true,
            total: true,
            address: true,
            phone: true, 
            product: true,
            quantity: true,
        }
    })

    if (!order) {
        return res.status(404).json({ message: 'Order not found' })
    }


    const productIds = order.product.map(Number)

    const products = await prisma.product.findMany({
        where: {
            id: {in: productIds}
        }, 
        select: {
            id: true,
            name: true,
            price: true,
            img: true,
            categories: true,
            rating: true,
        },
    })
    console.log(products)

    
    return res.status(200).send({
        ...order,
        product: products
    })
}