const mongoose = require("mongoose");
const ReservationSchema = mongoose.Schema({
    dateTime: Number,
    nbPersonne: Number,
    desc: String,
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    }
});
const Reservation = mongoose.model("Reservation", ReservationSchema);
module.exports = Reservation;