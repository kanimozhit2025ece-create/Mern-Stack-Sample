const  mongoose=require('mongoose');

const fileShcema=new mongoose.Schema({
    fileName:String,
    fileUrl:String,
    fileType:String,
    fileSize:Number
})

module.exports=mongoose.model('File',fileShcema)