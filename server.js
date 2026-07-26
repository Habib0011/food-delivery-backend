import express from "express"
import cors from "cors"
import { connectDB } from "./config/db.js"
import foodRouter from "./routes/foodRoutes.js"
import userRoute from "./routes/userRoute.js"
import 'dotenv/config.js'
import cartRouter from "./routes/cartRoutes.js"
import orderRouter from "./routes/orderRoute.js"
import adminRoute from "./routes/adminRoute.js";

// app config
const app = express()
const port = process.env.PORT || 4000

// middlewire
app.use(express.json())
app.use(cors())
// db connection
connectDB()

// api endPoint
app.use("/api/food", foodRouter)
app.use("/images", express.static("uploads"));
app.use("/api/user", userRoute)
app.use("/api/cart", cartRouter)
app.use("/api/order", orderRouter)
app.use("/api/admin", adminRoute);



app.get("/", (req, res) => {
    res.send("API Working")
})
app.listen(port, () => {
    console.log(`server started on http://localhost:${port}`)
})