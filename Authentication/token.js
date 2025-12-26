const JWT = require('jsonwebtoken')
const JWT_SECRET = 'my-jwt-secret'

function createToken(user) {
    const payload = {
        _id: user._id,
        name: user.name,
        email: user.email,
        yearJoined: user.yearJoined,
    }
    return JWT.sign(payload, JWT_SECRET)
}

function verifyToken(token) {
    return JWT.verify(token, JWT_SECRET)
}

module.exports = {
    createToken,
    verifyToken,
}