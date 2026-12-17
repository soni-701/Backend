import { v2 as cloudinary } from "cloudinary";
import dotenv from "dotenv";
import path from "path";
import fs from "fs";

dotenv.config();

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
    debug: true
});

const imagePath = path.resolve("public/temp/nature.jpg");

try {
    const result = await cloudinary.uploader.upload(imagePath, {
        resource_type: "image"
    });

    console.log("SUCCESS:", result.secure_url);

} catch (error) {
    console.log("ERROR:", error.message);
    console.log("STATUS:", error.http_code);

    const response = error.response;

    if (response) {
        console.log("HEADERS:", response.headers);
        console.log("BODY:", response.data);
    } else {
        console.log("Response object:", response);
    }
}