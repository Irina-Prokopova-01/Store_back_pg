import prisma from "../db.js";

export async function getAllProducts(req, res, next) {
    const products = await prisma.product.findMany({
        select: {
            id: true,
            name: true,
            price: true,
            img: true,
            categories: true, 
            rating: true,
        }
    })
    return res.status(200).send(products)
}

export async function getProductById(req, res, next) {
    const {id} = req.params
    const product = await prisma.product.findFirst({
        where: {
            id: Number(id)
        },
        select: {
            id: true,
            name: true,
            price: true,
            img: true,
            categories: true,
            rating: true,
        }
})
    return res.status(200).send(product)
}

export async function deleteProduct(req, res, next) {
    const {id} = req.params
    const product = await prisma.product.delete({where: {
        id: Number(id)
    }})
    res.status(200).send(product)
}

export async function createProduct(req, res, next) {
    const {name, price, img, categories,rating} = req.body

    const product = await prisma.product.create({
        data: {
            name,
            price,
            img,
            categories,
            rating,
        }, 
        select: {
            name: true,
            price: true,
            img: true,
            categories: true,
            rating: true,
        }
    })
    return res.status(201).send(product)
}

export async function putProduct(req, res, next) {
    const {id} = req.params
    const {name, price, img, categories, rating} = req.body
    const product = await prisma.product.update({
        where: {
            id: Number(id),
        },
         data: {
            name,
            price,
            img,
            categories,
            rating,
        }, 
        select: {
            name: true,
            price: true,
            img: true,
            categories: true,
            rating: true,
        }
    })
    return res.status(200).send(product)
}

