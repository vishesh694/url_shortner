const express = require("express");
const { handlergenerateNewShortUrl, handlergetAnalytics, handlergetUserById } = require("../controllers/url");

const router = express.Router();

router.post('/', handlergenerateNewShortUrl);
router.get('/analytics/:shortId', handlergetAnalytics)
router.get('/:shortId', handlergetUserById)

module.exports = router;