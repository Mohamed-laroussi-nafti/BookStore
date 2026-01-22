const mongoose = require("mongoose")
const connectedDB = async()=> {
    await mongoose.connect(process.env.MONGO_URI).then (()=>console.log(" MongoDB connected successuflly"))
}


module.exports = connectedDB;