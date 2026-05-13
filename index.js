require('dotenv').config();
const express = require('express');
const urlRoute = require('./routes/url');
const { connectToDB } = require('./connect');
const path = require("path");
const URL = require('./models/url');
const staticRoute = require('./routes/staticRoutes')
const userRoutes = require('./routes/user')
const app = express();
const cookieParser = require('cookie-parser');
const { checkForAuthentication, restrictTo } = require('./middlerware/auth');


connectToDB(process.env.MONGO_URL).then(console.log('mongoDB connected'))

app.set("view engine", "ejs");
app.set("views", path.resolve("./views"));

app.use(express.json());
app.use(express.urlencoded({extended: false}))
app.use(cookieParser());
app.use(checkForAuthentication);

const PORT = process.env.PORT || 8001;

app.use('/url', restrictTo(["NORMAL", "ADMIN"]), urlRoute);
app.use('/user', userRoutes);
app.use('/',  staticRoute)


app.listen(PORT, () => console.log(`Server started at PORT ${PORT}`));