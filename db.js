const mongoose = require('mongoose');

// define the mongoDB URL
const mongoURL = 'mongodb://127.0.0.1:27017/Returent';

// set up mongoDB connection

mongoose.connect(mongoURL);


const db = mongoose.connection;

db.on('connected',()=>{
    console.log("Connected to mongoDB server");
});

db.on('error',(error)=>{
    console.log('Internal Server Eroor:',error);
});

db.on('disconnected',()=>{
    console.log("Disconnected from mongoDB server");
});

// Export the database connection

module.exports = db;
