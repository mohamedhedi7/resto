const express = require("express")
//router : mini router for navigation
const router = express.Router();

const Chef = require("../models/chef")

//get all chefs
router.get("/", (req, res) => {
    console.log("get all chefs ");
    Chef.find().populate('menusId').then(chefs => {
        console.log('chefs : ', chefs);
        res.json({ chefs: chefs })
    })
})

//get chef by id
router.get("/:id", (req, res) => {
    console.log("Business Logic : get chefs by id");
    Chef.findById(req.params.id).then((obj) => {
        console.log("obj : ", obj);
        (obj) ? res.json({ foundChef: obj }) : res.json({ msg: "no found Chef" });
    });

})

//business logic : delete chef
router.delete("/:id", (req, res) => {
    console.log("Business Logic : delete chef by id");
    Chef.deleteOne({ _id: req.params.id }).then((result) => {
        console.log("result : ", result);
        (result.deletedCount == 0) ? res.json({ msg: `Chef N° ${req.params.id} is not found`, isDeleted: false }) : res.json({ msg: "Chef is Deleted", isDeleted: true })
    });

})

//add chef
router.post("/", (req, res) => {
    const newChef = req.body;
    let chef = new Chef(newChef);
    chef.save().then(() => {
        res.json({ msg: "Chef added successfully" });
    }).catch((err) => {
        res.json({ msg: "Error adding chef" });
    })
})

//business logic : edit chef
router.put("/", (req, res) => {
    console.log("Business Logic : edit Chef");
    Chef.updateOne({ _id: req.body._id }, req.body).then((result) => {
        console.log("result : ", result);
        (result.ChefedCount == 0) ? res.json({ msg: `Chef N° ${req.body._id} is not found`, isUpdated: false }) : res.json({ msg: "Chef edited succesfully", isUpdated: true })
    });
})

module.exports = router