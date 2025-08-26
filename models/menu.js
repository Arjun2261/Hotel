const mongoose = require('mongoose');

const menuSchema = new mongoose.Schema({
    Item_name :{
        type: String,
        require:true
    },
    price:{
        type:Number,
        require:true
    },
    test:{
        type : String,
        enum : ['spaicy','sweet','sour'],
        require:true
    }
});

const menu = mongoose.model('menu', menuSchema);
module.exports = menu;