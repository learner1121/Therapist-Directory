const express = require("express");
const therapistRoutes = require("./routes/therapist");
const cors = require('cors');
const { therapist } = require("./Models/therapists");
const app = express();

app.use(cors());
// Middlewares
app.use(express.json());

app.use("/therapists",therapistRoutes)
module.exports = app;