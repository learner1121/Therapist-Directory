const {response} = require("../app")
const Therapist = require("../Models/therapists");
const getTherapist = async(req,res)=>{
    try{
        const therapists = await Therapist.find()
        res.status(200).json(therapists)
    }catch(error){
       res.status(500).json({error: err.message})
    }
}
// const addMany = async(req,res)=>{
//     try {
//     const therapists = req.body; // expecting an array of therapist objects
//     if (!Array.isArray(therapists)) {
//       return res.status(400).json({ message: "Please provide an array of therapists" });
//     }

//     const result = await Therapist.insertMany(therapists);
//     res.status(201).json({ message: "Therapists added successfully", data: result });
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ message: "Server error", error: error.message });
//   }
// }
const addOne = async (req,res)=>{
   try {const therapist = new Therapist(req.body);
        await therapist.save();
    res.status(201).json(therapist)}
    catch(error){
    res.status(500).json({error : err.message})
}
}
module.exports = {getTherapist,addOne};