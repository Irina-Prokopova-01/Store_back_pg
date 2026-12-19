import prisma from "../db.js";
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import "dotenv/config"

export async function getAllUsers(req, res, next) {
    const users = await prisma.user.findMany({
        select: {
            id: true,
            email: true,
            phoneNumber: true
        }
    })
    res.status(200).send(users);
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
    res.status(201).send(user)
}

export async function loginUser(req, res, next) {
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
        res.status(401).send("Не верный логин или пароль")
    }

    const accessToken = jwt.sign({sub: user.id}, process.env.SECRET_KEY, {expiresIn: "15m"})
    const refreshToken = jwt.sign({sub: user.id}, process.env.SECRET_KEY, {expiresIn: "1h"})

    res.cookie("accessToken", accessToken, {
        httpOnly: true,
        secure: false,
        sameSite: "lax",
        maxAge: 15*60*1000,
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

