import jwt from "jsonwebtoken"

export function auth(req, res, next) {
    // const token = req.headers.authorization это если мы работаем через localstorage
    const token = req.cookies?.accessToken
    if(!token) return res.status(401).json({message: 'Unauthorized'})
    try {
        const payload = jwt.verify(token, process.env.SECRET_KEY)
        req.user = {id: payload.sub}

        next()
    } catch (e) {
        return res.status(401).json({ message: 'Invalid token'})
    }
}
