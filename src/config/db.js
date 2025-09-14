const mongoose = require('mongoose');

const connectedDB = async ()=>{
    try{
        await mongoose.connect(process.env.MONGO_URI );
        console.log("Database connected");
    }catch(e){
        console.log("Database didn't connect!!!",e);
        process.exit(1);
    }
}
module.exports = connectedDB;