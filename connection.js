const mongoose = require('mongoose')

async function connectDb(url) {
    try {
        await mongoose.connect(url)
        console.log(`Mongo Connected`)
    } catch (error) {
        console.log(`An error occured`)
    }     
}

module.exports = {
    connectDb
}