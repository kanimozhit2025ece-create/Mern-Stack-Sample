const express=require('express');

const fileRouter=express.Router();
const {uploadlocal, uploadCloud}=require('../middleware/uploadMiddleware');
const {diskUpload, cloudinaryUpload,awsUpload}=require('../controllers/fileController');

fileRouter.post('/local',uploadlocal.single('file'),diskUpload);
fileRouter.post('/cloud',uploadCloud.single('file'),cloudinaryUpload);
fileRouter.post('/aws',uploadCloud.single('file'),awsUpload);

module.exports=fileRouter;