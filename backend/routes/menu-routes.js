const express = require("express")
//router : mini router for navigation
const router = express.Router();

const Menu = require("../models/menu")

//get all menus
router.get("/", (req, res) => {
    console.log("get all menus ");
    Menu.find().populate('chefId').then(menus => {
        console.log('menus : ', menus);
        res.json({ menus: menus })
    })
})

//get menu by id
router.get("/:id", (req, res) => {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
        return res.json({ msg: "Invalid menu id" });
    }
    Menu.findById(req.params.id).then(obj => {
        obj
            ? res.json({ foundMenu: obj })
            : res.json({ msg: "menu not found" });
    });
});

//business logic : delete menu
router.delete("/:id", (req, res) => {
    console.log("Business Logic : delete menu by id");
    Menu.deleteOne({ _id: req.params.id }).then((result) => {
        console.log("result : ", result);
        (result.deletedCount == 0) ? res.json({ msg: `Menu N° ${req.params.id} is not found`, isDeleted: false }) : res.json({ msg: "Menu is Deleted", isDeleted: true })
    });
})

//add menu
router.post("/", (req, res) => {
    console.log("Business Logic : add menu", req.body);
    Chef.findById(req.body.chefId).then((foundChef) => {
        if (!foundChef) {
            return res.json({ msg: "Chef not found" })
        }
        let menu = new Menu(req.body);
        console.log(menu);
        menu.save().then(() => {
            foundChef.menusId.push(menu._id);
            foundChef.save();
            res.json({ msg: "Menu added succesfully" })
        }).catch((err) => {
            res.json({ msg: "err" })
        })

    })
})

//business logic : edit menu
router.put("/", (req, res) => {
    console.log("Business Logic : edit Menu");
    Menu.updateOne({ _id: req.body._id }, req.body).then((result) => {
        console.log("result : ", result);
        (result.MenuedCount == 0) ? res.json({ msg: `Menu N° ${req.body._id} is not found`, isUpdated: false }) : res.json({ msg: "Menu edited succesfully", isUpdated: true })
    });
})

module.exports = router