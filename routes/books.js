const express = require('express')
const router = express.Router()
const { getAllBooks, getBookWithId } = require('../controllers/get')
const { createBook } = require('../controllers/post')
const { deleteBookWithId } = require('../controllers/delete')
const { updateBookWithId } = require('../controllers/put')


router.route("/")
    .get(getAllBooks)
    .post(createBook)

router.route("/:id")
    .get(getBookWithId)
    .put(updateBookWithId)
    .delete(deleteBookWithId)
module.exports = router

