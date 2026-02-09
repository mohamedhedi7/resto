const mongoose = require("mongoose");
const userSchema = mongoose.Schema({
    firstName: String,
    lastName: String,
    email: String,
    pwd: String,
    role: String,
    reservationsId: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Reservation'
    }],
    reclamationsId: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Reclamation'
    }]
});
const User = mongoose.model("User", userSchema);
module.exports = User;