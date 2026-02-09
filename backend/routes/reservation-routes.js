const express = require("express")
//router : mini router for navigation
const router = express.Router();

const Reservation = require("../models/reservation")
const User = require("../models/user")

//get all reservations
router.get("/", (req, res) => {
    console.log("get all reservations ");
    Reservation.find().populate('userId').then(reservations => {
        console.log('reservations : ', reservations);
        res.json({ reservations: reservations })
    })
})

//get reservation by id
router.get("/:id", (req, res) => {
    Reservation.findById(req.params.id).populate('userId').then((obj) => {
        console.log("obj : ", obj);
        (obj) ? res.json({ foundReservation: obj }) : res.json({ msg: "no found reservation" });
    });
});

//business logic : delete reservation
router.delete("/:id", (req, res) => {
    console.log("Business Logic : delete reservation by id");
    Reservation.deleteOne({ _id: req.params.id }).then((result) => {
        console.log("result : ", result);
        (result.deletedCount == 0) ? res.json({ msg: `Reservation N° ${req.params.id} is not found`, isDeleted: false }) : res.json({ msg: "Reservation is Deleted", isDeleted: true })
    });
})

//add reservation
//1 : Reservation added successfully
//2 : Error adding reservation
//3 : User not found
//4 : Too many reservations
router.post("/", (req, res) => {
    console.log("Business Logic : add reservation", req.body);
    User.findById(req.body.userId).then((foundUser) => {
        if (!foundUser) {
            return res.json({ msg: "3" });
        }
        Reservation.find({ dateTime: req.body.dateTime }).then((reservations) => {
            if (reservations.length >= 4) {
                return res.json({ msg: "4" });
            }
            let reservation = new Reservation(req.body);
            console.log(reservation);
            reservation.save().then(() => {
                foundUser.reservationsId.push(reservation._id);
                foundUser.save()
                    .then(() => {
                        res.json({ msg: "1" });
                    })
                    .catch((err) => {
                        res.json({ msg: "2" });
                    });
            }).catch((err) => {
                res.json({ msg: "2" });
            });
        });
    });
});

//business logic : edit reservation
router.put("/", (req, res) => {
    console.log("Business Logic : edit Reservation");
    Reservation.updateOne({ _id: req.body._id }, req.body).then((result) => {
        console.log("result : ", result);
        (result.ReservationedCount == 0) ? res.json({ msg: `Reservation N° ${req.body._id} is not found`, isUpdated: false }) : res.json({ msg: "Reservation edited succesfully", isUpdated: true })
    });
})

module.exports = router