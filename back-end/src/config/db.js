const mongoose = require('mongoose');

const connection = async () => {

    try{
        await mongoose.connect(process.env.MONGO_URI);
        console.log("connection successfully");
    }
    catch(error){
        console.log("error in the connection of DB" , error.message);
    }
}
module.exports = {connection};