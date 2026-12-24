import {Router} from "express"
import { getMe, changePassword, getAllUsers, getUserById, deleteUser, createUser, putUser, loginUser } from "../controllers/users.js"
import { auth } from "../middleware/auth.js"

const userRouter = Router()

userRouter.get('/all', getAllUsers)
userRouter.get('/:id', getUserById)
userRouter.delete('/:id', deleteUser)
userRouter.put('/:id', putUser)
userRouter.post('/login', loginUser)
userRouter.post('/', createUser)
userRouter.get('/', auth, getMe)
userRouter.put('/', auth, changePassword)

export default userRouter