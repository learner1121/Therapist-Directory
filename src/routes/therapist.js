const express = require('express');
const {getTherapist,addMany} = require("../controllers/therapistControllers");

const router = express.Router();

router.post("/add-multiple",addMany);
router.get("/therapist",getTherapist);
module.exports = router;