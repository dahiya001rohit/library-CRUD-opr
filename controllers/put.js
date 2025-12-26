const Books = require('../models/books')

async function updateBookWithId(req, res) {
    const { id } = req.params
    if(!id || id.trim() === "") return res.status(400).json({
            "error": "provide a valid update"
        })

    const { update } = req.body
    if(!update) return res.status(400).json({
            "error": "provide a valid update"
        })

    try {
        await Books.updateOne({ _id: id},
            {
                $set: update
            }
        )
        const updatedbook = await Books.findById({ _id: id})
        return res.status(200).json(updatedbook)
    } catch (error) {
        return res.status(500).json({
            "error": `An error occured ${error}`
        })
    }
}

module.exports = {
    updateBookWithId,
}
