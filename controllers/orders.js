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

   res.status(200).send(order)
}

export async function getOrderId(req, res, next) {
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

    res.status(200).send(order)
    
}
export async function deleteOrderId(req, res, next) {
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
    res.status(200).send(product)
}

export async function putOrderId(req, res, next) {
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
    res.status(200).send(productId)
    
}

export async function createOrder(req, res, next) {
    const {userId, total, address, phone, product, quantity} = req.body
    const order = await prisma.order.create({
        data: {
            userId,
            total,
            address,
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

    res.status(201).send(order)
    
}