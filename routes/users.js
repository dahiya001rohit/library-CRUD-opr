const express = require('express')
const router = express.Router()
const { getAllUsers, getUserWithId } = require('../controllers/get')
const { createUser } = require('../controllers/post')
const { deleteUserWithId } = require('../controllers/delete')



router.route("/")
    .get(getAllUsers)
    .post(createUser)

router.route("/:id")
    .get(getUserWithId)
    .delete(deleteUserWithId)
module.exports = router