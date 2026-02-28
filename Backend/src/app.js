const express=require("express")
const cookieParser=require("cookie-parser")

const app=express()


app.use(express.json())
app.use(cookieParser())

// require routes..

const router=require("./routes/auth.route")

// prefix

app.use("/api/auth",router)


module.exports=app