const mongoose = require('mongoose');
const schema = new mongoose.Schema({user:{type:mongoose.Schema.Types.ObjectId,ref:'User',required:true},food:{type:mongoose.Schema.Types.ObjectId,ref:'FoodItem',required:true},rating:{type:Number,min:1,max:5,required:true},comment:{type:String,maxlength:500,default:''}}, {timestamps:true});
schema.index({user:1,food:1},{unique:true});
module.exports = mongoose.model('Review', schema);
