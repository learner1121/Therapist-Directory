const express = require('express');
const {getTherapist,addOne} = require("../controllers/therapistControllers");

const router = express.Router();

router.post("/addOne",addOne);
router.get("/",getTherapist);
module.exports = router;