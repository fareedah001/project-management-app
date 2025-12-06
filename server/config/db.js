const mongoose = require('mongoose');


const connectDB = async  () => {
      console.log("Mongo URI: ", process.env.MONGO_URI);

const conn = await mongoose.connect(process.env.MONGO_URI);


console.log(`MongoDB connected: ${conn.connection.host}`.cyan.underline.bold);

};
module.exports = connectDB;