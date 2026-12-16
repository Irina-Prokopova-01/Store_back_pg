import prisma from "../db.js";

export async function getAllUsers(req, res, next) {
    const users = await prisma.user.findMany({
        select: {
            id: true,
            email: true,
            phoneNumber: true
        }
    })
    res.status(200).json(users);
}

export async function getUserId(req, res, next) {
    const {id} = req.params
    const user = await prisma.user.findFirst({
        where: {
            id: Number(id)
        },
        select: {
            id: true,
            email: true,
            phoneNumber: true
        }
})
    res.status(200).send(user)
}

export async function deleteUser(req, res, next) {
    const {id} = req.params
    const user = await prisma.user.delete({where: {
        id: Number(id)
    }})
    res.status(200).send(user)
}

export async function createUser(req, res, next) {
    const {email, password, firstName} = req.body

    const user = await prisma.user.create({
        data: {
            email,
            password,
            firstName
        }, 
        select: {
            firstName: true,
            email: true
        }
    })
    res.status(201).send(user)
}

export async function putUser(req, res, next) {
    const {id} = req.params
    const {email, password, firstName, lastName, phoneNumber, address } = req.body
    const user = await prisma.user.update({
        where: {
            id: Number(id),
        },
        data: {
            email,
            password,
            firstName,
            lastName,
            phoneNumber,
            address
        }, 
        select: {
            email: true,
            password: true,
            firstName: true,
            lastName: true,
            phoneNumber: true,
            address: true,
        }
    })
    res.status(200).send(user)
}