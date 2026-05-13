require('dotenv').config();

const jwt = require('jsonwebtoken');
function setUser(user){
    return jwt.sign({
        _id : user._id,
        email : user.email,
        role : user.role,
    }, process.env.JWT_SK);
}

function getUser(token){
    if(!token) return null;
    try {
        return jwt.verify(token, process.env.JWT_SK)
    } catch (error) {
        return null;
    }
}

module.exports = {getUser, setUser}