const Books = require('../models/books')
const Users = require('../models/users')

async function getAllBooks(req, res) {
    try {
        const books = await Books.find()
        return res.status(200).json(books)
    } catch (error) {
        console.log(`An error occured while getting books`)
    }
}

async function getBookWithId(req, res) {
    const { id } = req.params
    if(!id || id.trim() === "") return res.status(400).json({
        "error": "id is required"
    })

    try {
        const book = await Books.findById({_id: id})
        return res.status(200).send(book)
    } catch (error) {
        return res.status(400).json({
            "error": "provide a valid id"
        })
    }
}

async function getAllUsers(req, res) {
    try {
        const users = await Users.find()
        return res.status(200).json(users)
    } catch (error) {
        console.log(`An error occured while getting users`)
    }
}

async function getUserWithId(req, res) {
    const { id } = req.params
    if(!id || id.trim() === "") return res.status(400).json({
        "error": "id is required"
    })

    try {
        const user = await Users.findById({_id: id})
        return res.status(200).send(user)
    } catch (error) {
        return res.status(400).json({
            "error": "provide a valid id"
        })
    }
}

module.exports = {
    getAllBooks,
    getBookWithId,
    getAllUsers,
    getUserWithId,
}