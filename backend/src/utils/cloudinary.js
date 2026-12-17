import {v2 as cloudinary} from "cloudinary";
import dotenv from 'dotenv';

import fs, { existsSync } from "fs";

dotenv.config();

cloudinary.config({
    cloud_name:process.env.CLOUDINARY_CLOUD_NAME,
    api_key:process.env.CLOUDINARY_API_KEY,
    api_secret:process.env.CLOUDINARY_API_SECRET
});


const uploadOnCloudinary= async (localFilePath) =>{
    try {
        if(!localFilePath) return null
        //upload the file on cloudinary
       const response = await cloudinary.uploader.upload(localFilePath, {
            resource_type:"auto",
        })
        //file has been upload successfully
        console.log("file has been uploaded on cloudinary successfully",response.url);
        fs.unlinkSync(localFilePath);
        return response;

    }
    catch(error){
        console.log("CLOUDINARY ERROR:", error);
         console.log("MESSAGE:", error.message);
        console.log("HTTP CODE:", error.http_code);
         console.log("DETAILS:", error.error);
        if(fs.existsSync(localFilePath)) {
            fs.unlinkSync(localFilePath);

        }  //remove the locally saved temporary file as the upload operation got failed
        return null;
    }
}




// cloudinary.uploader
// .upload("dog.mp4", {
//   resource_type: "video", 
//   public_id: "my_dog",
//   overwrite: true, 
//   notification_url: "https://mysite.example.com/notify_endpoint"})
// .then(result=>console.log(result));

export {uploadOnCloudinary}