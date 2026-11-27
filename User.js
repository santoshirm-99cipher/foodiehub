const mongoose=require('mongoose');
const userSchema=new mongoose.Schema({name:{type:String,required:true,trim:true,maxlength:80},email:{type:String,required:true,unique:true,lowercase:true,trim:true},password:{type:String,required:true,minlength:8},phone:{type:String,default:''},address:{type:String,default:''},favorites:[{type:mongoose.Schema.Types.ObjectId,ref:'FoodItem'}],role:{type:String,enum:['customer','admin'],default:'customer'}}, {timestamps:true});
module.exports=mongoose.model('User',userSchema);
