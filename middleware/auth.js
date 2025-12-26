const { verifyToken } = require("../Authentication/token")

function authUser(req, res, next) {
    const token = req.headers.authorization?.split(" ")[1]
    if(!token) return res.status(401).json({ error: "No token" })
    try{
        const user = verifyToken(token)
        req.user = user
        next()
    } catch(error){
        return res.status(401).json({ error: "Invalid token" }).redirect("/login")
    }
}

module.exports = {
    authUser,
}