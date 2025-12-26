const bcrypt = require("bcrypt")
const Users = require('../../models/users')
const { createToken } = require("./token")

async function handleLogin(req, res){
    const { email, password } = req.body
    if(!email || !password) return res.status(400).json({
        error: "Provide both email and password"
    })
    try {
        const user = await Users.findOne({ email: email})
        if(!user) return res.status(400).json({
            error: "Provide valid email"
        })

        const compair = await bcrypt.compare(password, user.password)
        if(!compair) return res.status(400).json({
            error: "incorrect password"
        })

        const token = createToken(user)
        res.header('Authorization', `Bearer ${token}`)
        return res.status(200).json({ message: "valid user" })
    } catch (error) {
        return res.status(500).json({
            error: "An error occured"
        })
    }
}

module.exports = {
    handleLogin,
}

