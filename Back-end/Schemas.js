const mongoose = require('mongoose');

const UserSechma = new mongoose.Schema({
    name:{type:String,required:true},
    age:{type:Number,required : true},
    email:{type:String,required:true,unique:true},
});


//mongoose model is used to create database model
const student = mongoose.model('student ',UserSechma);

