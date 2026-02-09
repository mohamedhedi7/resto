const express = require("express")
//router : mini router for navigation
const router = express.Router();

const User = require("../models/user")

const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")
const secretKey = 'hedi2026';


//get User by id
router.get("/:id", (req, res) => {
    console.log("Business Logic : get user by id");
    User.findById(req.params.id).then((obj) => {
        console.log("obj : ", obj);
        (obj) ? res.json({ foundUser: obj }) : res.json({ msg: "no found User" });
    });
})

//business logic : user signup
// 1 : User signed up succesfully
// 2 : Email already exists
// 3 : Error during signup
router.post("/signup", (req, res) => {
    console.log("Business Logic : user signup");
    User.findOne({ email: req.body.email }).then((foundUser) => {
        if (foundUser) {
            res.json({ msg: "2" })
        }
        else {
            bcrypt.hash(req.body.pwd, 10).then((cryptedPwd) => {
                console.log("here is crypted pwd", cryptedPwd);
                req.body.pwd = cryptedPwd
                let user = new User(req.body);
                user.save().then(() => {
                    res.json({ msg: "1" })
                }).catch((err) => {
                    console.log("Error during signup : ", err);
                    res.json({ msg: "3" })
                })
            })
        }
    });
})
//business logic : user login   
// 1 : User logged in succesfully
// 2 : Incorrect password
// 3 : Email does not exist
router.post("/login", (req, res) => {
    console.log("Business Logic : user login");
    User.findOne({ email: req.body.email }).then((foundUser) => {
        if (!foundUser) {
            return res.json({ msg: "3" })
        }
        bcrypt.compare(req.body.pwd, foundUser.pwd).then((samePwd) => {
            if (!samePwd) {
                return res.json({ msg: "2" })
            }
            let userToSend = {
                _id: foundUser._id,
                firstName: foundUser.firstName,
                lastName: foundUser.lastName,
                email: foundUser.email,
                role: foundUser.role
            }
            let token = jwt.sign({ user: userToSend }, secretKey, { expiresIn: '1d' });
            res.json({ msg: "1", user: token })
        })
    });
})

module.exports = router