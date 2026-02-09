const express = require("express")
const cors = require("cors")
const mongoose = require("mongoose")
mongoose.connect('mongodb://127.0.0.1:27017/restoDB');
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")
const session = require("express-session")

const app = express()

app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
const secretKey = 'hedi2026';
app.use(session({
    secret: secretKey,
}));

const userRouter = require("./routes/user-routes")
const menuRouter = require("./routes/menu-routes")
const chefRouter = require("./routes/chef-routes")
const reservationRouter = require("./routes/reservation-routes")
const reclamationRoutes = require('./routes/reclamation-routes');
app.use('/reclamations', reclamationRoutes);
app.use("/users", userRouter)
app.use("/menus", menuRouter)
app.use("/chefs", chefRouter)
app.use("/reservations", reservationRouter)

module.exports = app