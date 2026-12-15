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
    res.send('user on Id')
}

export async function deleteUser(req, res, next) {
    res.send('delete user to id')
}

export async function createUser(req, res, next) {
    const {email, password, firstname} = req.body

    const user = await prisma.user.create({
        data: {
            
        }, 
        select: {

        }
    })
    res.send('create user')
}

export async function putUser(req, res, next) {
    res.send('change user')
}