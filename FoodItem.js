const mongoose=require('mongoose');
const schema=new mongoose.Schema({name:{type:String,required:true,trim:true},description:{type:String,default:''},price:{type:Number,required:true,min:0},image:{type:String,default:'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=900&q=80'},category:{type:mongoose.Schema.Types.ObjectId,ref:'Category'},isVeg:{type:Boolean,default:true},available:{type:Boolean,default:true},stock:{type:Number,default:50,min:0},featured:{type:Boolean,default:false}}, {timestamps:true});
module.exports=mongoose.model('FoodItem',schema);
