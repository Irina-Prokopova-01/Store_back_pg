import express from "express"
import CORS from "cors"
import helmet from "helmet"
import mainRouter from "./routers/routers.js"
import cookieParser from "cookie-parser"

const app = express()

const PORT = 2000

app.use(helmet())
app.use(express.json())
app.use(cookieParser())
app.use(CORS())
app.use('/', mainRouter)


app.listen(PORT, () => {
    console.log(`Link: http://localhost:${PORT}`)
})