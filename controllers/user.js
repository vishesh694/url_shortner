const User = require("../models/users");
const {v4 : uuidv4} = require('uuid');
const { setUser } = require("../service/auth");
async function handlerUserSignUp(req, res){
    const {name, email, password} = req.body;

    const user = await User.create({
        name,
        email,
        password,
    });

    const token = setUser(user);

    res.cookie("token", token);

    return res.redirect('/');
}
async function handlerUserLogin(req, res){
    const {email, password} = req.body;
    const user = await User.findOne({email, password})
    if(!user) return res.render('login', {
        error : 'Invalid User Name or password'
    })
    const token = setUser(user);
    res.cookie('token', token);
    return res.redirect('/');
}


module.exports = {
    handlerUserSignUp,
    handlerUserLogin,
};