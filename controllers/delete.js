const Books = require('../models/books')
const Users = require('../models/users')

async function deleteBookWithId(req, res) {
    const { id } = req.params
    if(!id || id.trim() === "") return res.status(400).json({
            "error": "provide a valid id"
        })
    try {
        const deletedBook = await Books.findByIdAndDelete({ _id: id })
        return res.status(200).json(deletedBook)
    } catch (error) {
        return res.status(500).json({ "error": "An error occured"})
    }
}

async function deleteUserWithId(req, res) {
    const { id } = req.params
    if(!id || id.trim() === "") return res.status(400).json({
            "error": "provide a valid id"
        })
    try {
        const deletedUser = await Users.findByIdAndDelete({ _id: id })
        return res.status(200).json(deletedUser)
    } catch (error) {
        return res.status(500).json({ "error": "An error occured"})
    }
}

module.exports = {
    deleteBookWithId,
    deleteUserWithId,
}