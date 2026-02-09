const mongoose = require("mongoose");
const menuSchema = mongoose.Schema({
  categorie: String,
  name: String,
  desc: String,
  price: Number,
  chefId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Chef'
  }
});
const Menu = mongoose.model("Menu", menuSchema);
module.exports = Menu;
