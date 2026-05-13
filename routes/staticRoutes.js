const express = require("express");
const URL = require("../models/url");
const { restrictTo } = require("../middlerware/auth");

const router = express.Router();

router.get('/', restrictTo(["NORMAL", "ADMIN"]) , async (req, res) =>{
    if(!req.user) return res.redirect('/login')
    const url = await URL.find({createdBy : req.user._id});
    return res.render('home', {
        urls : url, 
    })
})

router.get('/admin/url', restrictTo(["ADMIN"]), async (req, res) =>{
    if(!req.user) return res.redirect('/login')
    const url = await URL.find({});
    return res.render('home', {
        urls : url, 
    })
})
router.get('/signup', (req, res) => {
    return res.render('signup')
})
router.get('/login', (req, res) => {
    return res.render('login')
})

module.exports = router;
