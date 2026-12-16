import {Router} from "express"
import { getAllUsers, getUserId, deleteUser, createUser, putUser } from "../controllers/users.js"

const userRouter = Router()

userRouter.get('/all', getAllUsers)
userRouter.get('/:id', getUserId)
userRouter.delete('/:id', deleteUser)
userRouter.post('/', createUser)
userRouter.put('/:id', putUser)
userRouter.get('/', (req, res) => res.send('userRouter'))

export default userRouter