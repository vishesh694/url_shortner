require('dotenv').config();
const express = require('express');
const urlRoute = require('./routes/url');
const { connectToDB } = require('./connect');

const URL = require('./models/url');
const app = express();
connectToDB(process.env.MONGO_URL).then(console.log('mongoDB connected'))
app.use(express.json());
const PORT = process.env.PORT || 8001;
app.use('/url', urlRoute);
app.get('/:shortId', async (req, res) => {
    const shortId = req.params.shortId;
    const entry = await URL.findOneAndUpdate(
        {
        shortId
        }, 
        {
        $push : {
            visitHistory : {
                timestamp : Date.now()
            },
        }, 
        }
    )
    res.redirect(entry.redirectUrl)
})

app.listen(PORT, () => console.log(`Server started at PORT ${PORT}`));