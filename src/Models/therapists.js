const mongoose = require('mongoose');
const therapistSchema = new mongoose.Schema(
    {
  name: String,
  specialization: String,
  availability: Boolean,
  about: String,
  languages: [String]
    }
);
module.exports = mongoose.model("Therapists",therapistSchema);