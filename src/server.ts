import express from "express"
import { config } from "./config/config"
import problemRouter from "./routes/problemRouter"

const app = express()

app.use("/problems",problemRouter)

app.listen(config.port,() => {
    console.log(`Listening on port ${config.port}`)
})