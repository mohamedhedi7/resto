const mongoose = require("mongoose");
const chefSchema = mongoose.Schema({
  name: String,
  specialty: String,
  experience: String,
  menusId: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Menu'
  }]
});
const Chef = mongoose.model("Chef", chefSchema);
module.exports = Chef;
