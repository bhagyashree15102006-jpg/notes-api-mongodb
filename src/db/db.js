const mongoose= require("mongoose");

async function connectDB() {

    await mongoose.connect("mongodb+srv://bhagyashree15102006_db_user:mongo%406378@cluster0.wzfe5iq.mongodb.net/halley")
     
    console.log("Connected to DB")

}

module.exports = connectDB