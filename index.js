const express = require('express')
const app = express()
const path = require('path')
const PORT = 4321
const { connectDb } = require("./connection.js")
const bookRouter = require('./routes/books.js')
const userRouter = require('./routes/users.js')

connectDb("mongodb://127.0.0.1:27017/LocalLib")

app.use(express.json())
app.use(express.urlencoded({extended: false}))
app.use(express.static(path.resolve("./views")))

app.set('view engine', 'ejs');
app.set('views', path.resolve("./views"))

app.get("/", (req, res) => {
    return res.render("home")
})
app.use("/books", bookRouter)
app.use("/users", userRouter)

app.listen(PORT, () => {
    console.log(`Server is running on port: ${PORT}`)
})