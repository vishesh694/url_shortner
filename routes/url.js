const express = require("express");
const { handlergenerateNewShortUrl, handlergetAnalytics } = require("../controllers/url");

const router = express.Router();

router.post('/', handlergenerateNewShortUrl);
router.get('/analytics/:shortId', handlergetAnalytics)

module.exports = router;