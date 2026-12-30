import prisma from "../db.js";
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import "dotenv/config"

export async function getAllUsers(req, res, next) {
    try {
        const users = await prisma.user.findMany({
            select: {
                id: true,
                email: true,
                phoneNumber: true
            }
        })
        res.status(200).send(users);
    } catch(error) {
        console.log(error)
        return res.status(500).send('Error')
    }
    
}

export async function getUserById(req, res, next) {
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
    return res.status(200).send(user)
}

export async function deleteUser(req, res, next) {
    const {id} = req.params
    const user = await prisma.user.delete({where: {
        id: Number(id)
    }})
    return res.status(200).send(user)
}

export async function createUser(req, res, next) {
    try {
        const {email, password, firstName} = req.body
        const passwordHash = await bcrypt.hash(password, 12)
        const user = await prisma.user.create({
            data: {
                email,
                password: passwordHash,
                firstName
            }, 
            select: {
                firstName: true,
                email: true,
                password: true
            }
        })
        return res.status(201).send(user)
    } catch {
        return res.status(400).send({message: 'Ошибка регистрации'})
    }
}

export async function loginUser(req, res, next) {
    try {
        console.log(req.body)
        const {email, password} = req.body
        const user = await prisma.user.findUnique({
            where: {
                email
            },
            select: {
                id: true,
                email: true,
                password: true,
            }
        })
        if(!user || !(await bcrypt.compare(password, user.password))) {
            return res.status(401).send({message:"Не верный логин или пароль"})
        }

        const accessToken = jwt.sign({sub: user.id}, process.env.SECRET_KEY, {expiresIn: "15m"})
        const refreshToken = jwt.sign({sub: user.id}, process.env.SECRET_KEY, {expiresIn: "1h"})

        console.log(accessToken)
        console.log(refreshToken)

        res.cookie("accessToken", accessToken, {
            httpOnly: true,
            secure: false,
            sameSite: "lax",
            maxAge: 5*60*1000,
            path: "/"
        })

        res.cookie("refreshToken", refreshToken, {
            httpOnly: true,
            secure: false,
            sameSite: "lax",
            maxAge: 15*60*1000,
            path: "/"
        })

        return res.send({id: user.id, email: user.email})
    } catch {
        return res.status(401).send({message: 'Ошибка авторизации'})
    }

}

export async function putUser(req, res, next) {
    const {id} = req.params
    const {email, firstName, lastName, phoneNumber, address } = req.body
    const user = await prisma.user.update({
        where: {
            id: Number(id),
        },
        data: {
            email,
            firstName,
            lastName,
            phoneNumber,
            address
        }, 
        select: {
            email: true,
            firstName: true,
            lastName: true,
            phoneNumber: true,
            address: true,
        }
    })
    return res.status(200).send(user)
}

export async function getMe(req, res, next) {
    const {id} = req.user
    const user = await prisma.user.findFirst({
        where: {
            id: Number(id),
        },
        select: {
            email: true,
            firstName: true,
            lastName: true,
            phoneNumber: true,
            address: true,
        }
    })

    return res.status(200).send(user)
}

export async function changePassword(req, res, next) {
    const {id} = req.user
    const { currentPassword, newPassword } = req.body

    if (!currentPassword || !newPassword) {
        return res.status(400).send({message: "Укажите текущий и новый пароль"})
    }

    if (newPassword.length < 6) {
        return res.status(400).send({message: 'Новый пароль слишком короткий'})
    }

    let user = await prisma.user.findUnique({where: {id: Number(id)}})

    const isValid = await bcrypt.compare(currentPassword, user.password)


    if(!isValid) {
        return res.status(401).send({ message: 'Неверный текущий пароль' })
    }

    const passwordHash = await bcrypt.hash(newPassword, 12)

    user = await prisma.user.update({
        where: {
            id: user.id
        },
        data: {
            password: passwordHash
        }
    })

    return res.status(200).send({message: 'Пароль изменен'})
}

