const { createToken } = require('../Authentication/token')
const Books = require('../models/books')
const bcrypt = require('bcrypt')
const Users = require('../models/users')

async function createBook(req, res) {
    console.log(req.body)
    const { title, author, genre, publishedYear } = req.body
    if( !title
        || !author
        || !genre
        || !publishedYear
    ) return res.status(400).json({
        "error": "provide every required field"
    })
    try {
        const newBook = await Books.create({
            title,
            author,
            genre,
            publishedYear
        })
        return res.status(201).json(newBook)
    } catch (error) {
        return res.status(500).json({
            "error": `An error occured ${error}`
        })
    }
}

async function createUser(req, res) {
    console.log(req.body)
    const { name, email, password, yearJoined } = req.body
    if( !name
        || !email
        || !password
        || !yearJoined
    ) return res.status(400).json({
        "error": "provide every required field"
    })
    const hashPassword = await bcrypt.hash(password, 10)
    try {
        const newUser = await Users.create({
            name, 
            email, 
            password: hashPassword, 
            yearJoined
        })
        const token = createToken(newUser)
        console.log(token)
        res.header('Authorization', `Bearer ${token}`)
        return res.status(201).json(newUser).redirect('/home')
    } catch (error) {
        return res.status(500).json({
            "error": `An error occured ${error}`
        })
    }
}

module.exports = {
    createBook,
    createUser,
}