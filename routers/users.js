import {Router} from "express"
import { getAllUsers, getUserId, deleteUser, createUser, putUser, loginUser } from "../controllers/users.js"

const userRouter = Router()

userRouter.get('/all', getAllUsers)
userRouter.get('/:id', getUserId)
userRouter.delete('/:id', deleteUser)
userRouter.put('/:id', putUser)
userRouter.post('/login', loginUser)
userRouter.post('/', createUser)
userRouter.get('/', (req, res) => res.send('userRouter'))

export default userRouter